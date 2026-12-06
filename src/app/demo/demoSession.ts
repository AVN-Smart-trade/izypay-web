const KEY = 'izypay.demo.user';

/** Demo sessions live in sessionStorage, so closing the tab ends them. */
export function startDemo(login: string): void {
  sessionStorage.setItem(KEY, login);
}

export function stopDemo(): void {
  sessionStorage.removeItem(KEY);
}

export function demoLogin(): string | null {
  try {
    return sessionStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function isDemo(): boolean {
  return demoLogin() !== null;
}