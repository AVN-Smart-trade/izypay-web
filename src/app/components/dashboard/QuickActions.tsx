import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface QuickAction {
  label: string;
  icon: ReactNode;
  to: string;
  /** Kept for callers that still pass it; the tiles use the brand palette. */
  color?: string;
}

/** A row of pill shortcuts, each led by a dark circular icon badge. */
export default function QuickActions({ actions, title = 'Quick actions' }: { actions: QuickAction[]; title?: string }) {
  return (
    <section className="dash-card">
      <h3 className="font-display font-semibold text-xl">{title}</h3>
      <div className="mt-5 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3">
        {actions.map((a) => (
          <Link
            key={a.label}
            to={a.to}
            className="group flex items-center gap-3 p-1.5 pr-4 rounded-full bg-gray-50 hover:bg-brand-tint transition-colors"
          >
            <span className="w-11 h-11 rounded-full bg-brand-deep text-white flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-105">
              {a.icon}
            </span>
            <span className="text-sm font-semibold leading-tight truncate">{a.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
