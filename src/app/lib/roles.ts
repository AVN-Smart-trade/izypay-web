/** Portal home for a set of authorities. Order matters: the most privileged role wins. */
export function portalFor(authorities: string[] | undefined | null): string {
  const a = authorities ?? [];
  if (a.includes('ROLE_ADMIN')) return '/admin';
  if (a.includes('ROLE_VENDOR') || a.includes('ROLE_MERCHANT')) return '/vendor';
  if (a.includes('ROLE_AGENT')) return '/agent';
  if (a.includes('ROLE_GOV')) return '/government';
  return '/customer';
}

export function isAdmin(authorities: string[] | undefined | null): boolean {
  return (authorities ?? []).includes('ROLE_ADMIN');
}