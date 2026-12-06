import { MessageCircle, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link } from 'react-router';
import { ApiError } from '../../api/client';
import { sendChat, type ChatTurn } from '../../api/chat';
import { useAuth } from '../../context/AuthContext';

type Portal = 'customer' | 'vendor' | 'agent' | 'admin' | 'government';

const SUGGESTIONS: Record<Portal, string[]> = {
  customer: ['How do I send money to someone?', 'What is escrow and how does it protect me?', 'Ndingatenga sei mbeu yechibage?', 'What is a DAC?'],
  vendor: ['How do I add a product?', 'How does revenue split work?', 'How do I create a pay-by-link?', 'Ndingawedzera sei mutengo?'],
  agent: ['How is my commission calculated?', 'How do I onboard a vendor?', 'Where do I see my territory?'],
  admin: ['How do I approve a vendor?', 'Where do I monitor transactions?', 'How do I review a dispute?'],
  government: ['What reports can I download?', 'Where do I see compliance alerts?'],
};

const WELCOME =
  'Mhoro! Hello! I am ZivaAI. Ask me how anything on Usizo Nexus works, in English, Shona or Ndebele. I cannot see your balances or orders, but I can show you where to find them.';

const PATH = /(\/(?:customer|vendor|agent|admin|government)(?:\/[a-z0-9-]+)?)/g;

/** Turns page paths in the assistant's text (like /customer/wallet) into links. */
function withLinks(text: string, onNavigate: () => void): ReactNode[] {
  return text.split(PATH).map((part, i) =>
    i % 2 === 1 ? (
      <Link key={i} to={part} onClick={onNavigate} className="font-semibold underline underline-offset-2 hover:opacity-80">
        {part}
      </Link>
    ) : (
      <span key={i}>{part}</span>
    ),
  );
}

function friendlyError(e: unknown): string {
  const status = e instanceof ApiError ? e.status : 0;
  if (status === 401) return 'Your session has expired. Please sign in again.';
  if (status === 403) return 'ZivaAI is not included in your current plan.';
  if (status === 429) return 'You have reached this month’s ZivaAI limit.';
  if (status === 503 || status === 502) return 'ZivaAI is unavailable right now. Everything else still works; please try again in a moment.';
  return 'Something went wrong sending that. Please try again.';
}

export default function ChatWidget({ portal }: { portal: Portal }) {
  const { user } = useAuth();
  const storageKey = `ziva.chat.${user?.login ?? 'guest'}`;
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatTurn[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Per-user history kept for this browser session only.
  useEffect(() => {
    try {
      setMessages(JSON.parse(sessionStorage.getItem(storageKey) ?? '[]'));
    } catch {
      setMessages([]);
    }
  }, [storageKey]);

  useEffect(() => {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(messages.slice(-40)));
    } catch {
      /* storage unavailable: history simply is not kept */
    }
  }, [messages, storageKey]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending, error, open]);

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const ask = useCallback(
    async (history: ChatTurn[]) => {
      setSending(true);
      setError(null);
      try {
        const reply = await sendChat(history.slice(-12), portal);
        setMessages((m) => [...m, { role: 'assistant', content: reply || 'Sorry, I did not catch that. Could you rephrase?' }]);
      } catch (e) {
        setError(friendlyError(e));
      } finally {
        setSending(false);
      }
    },
    [portal],
  );

  const submit = (text: string) => {
    const content = text.trim();
    if (!content || sending) return;
    const next: ChatTurn[] = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    void ask(next);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    submit(input);
  };

  const retry = () => {
    if (messages.length && messages[messages.length - 1].role === 'user') void ask(messages);
  };

  const clear = () => {
    setMessages([]);
    setError(null);
  };

  return (
    <>
      {open && (
        <section
          role="dialog"
          aria-label="ZivaAI chat"
          className="fixed bottom-24 right-4 z-50 flex h-[min(560px,calc(100vh-8rem))] w-[min(380px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_70px_-20px_rgba(14,42,46,0.45)] sm:right-6"
        >
          <header className="flex items-center gap-3 bg-brand-deep px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-semibold leading-tight">ZivaAI</p>
              <p className="text-xs text-white/70">Your Usizo Nexus assistant</p>
            </div>
            <button type="button" onClick={clear} aria-label="Start a new chat" title="New chat" className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
              <RotateCcw className="h-4 w-4" />
            </button>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="rounded-full p-2 text-white/80 transition-colors hover:bg-white/10 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-muted px-3.5 py-2.5 text-sm leading-relaxed text-foreground">{WELCOME}</div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS[portal].map((s) => (
                  <button key={s} type="button" onClick={() => submit(s)} className="rounded-full border border-primary/25 bg-primary/5 px-3 py-1.5 text-left text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-white">
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user' ? 'rounded-br-md bg-brand-deep text-white' : 'rounded-bl-md bg-muted text-foreground'
                  }`}
                >
                  {m.role === 'assistant' ? withLinks(m.content, () => setOpen(false)) : m.content}
                </div>
              </div>
            ))}

            {sending && (
              <div className="flex justify-start" aria-label="ZivaAI is typing">
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-muted px-4 py-3">
                  {[0, 150, 300].map((d) => (
                    <span key={d} style={{ animationDelay: `${d}ms` }} className="h-2 w-2 animate-bounce rounded-full bg-primary/60 motion-reduce:animate-none" />
                  ))}
                </div>
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/5 px-3.5 py-2.5 text-sm text-destructive">
                {error}
                {messages.length > 0 && messages[messages.length - 1].role === 'user' && (
                  <button type="button" onClick={retry} className="ml-2 font-semibold underline underline-offset-2">
                    Try again
                  </button>
                )}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={onSubmit} className="border-t border-border bg-card p-3">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={1000}
                placeholder="Type your question…"
                aria-label="Message ZivaAI"
                disabled={sending}
                className="h-11 min-w-0 flex-1 rounded-full border border-border bg-background px-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 disabled:opacity-60"
              />
              <button type="submit" disabled={sending || !input.trim()} aria-label="Send message" className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-brand-deep text-white transition-opacity hover:opacity-90 disabled:opacity-40">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-2 text-center text-[11px] text-muted-foreground">AI-generated. Never share passwords, PINs or OTP codes.</p>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close ZivaAI chat' : 'Open ZivaAI chat'}
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-brand-deep text-white shadow-[0_14px_36px_-10px_rgba(14,42,46,0.6)] transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/40 sm:right-6"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </>
  );
}