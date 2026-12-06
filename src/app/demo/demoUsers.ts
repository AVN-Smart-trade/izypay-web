import type { AdminUserDTO } from '../api/types';

/**
 * Demo accounts. Signing in as one of these never contacts a server: the session is local to the browser tab and the
 * pages are served by the in-browser demo data (see demoApi.ts). Real accounts still sign in against the backend.
 */
export interface DemoUser extends AdminUserDTO {
  id: number;
  login: string;
  password: string;
  label: string;
  blurb: string;
  authorities: string[];
}

const avatar = (n: number) => `https://i.pravatar.cc/200?img=${n}`;

/** The five accounts offered on the login page, one per portal. */
export const DEMO_USERS: DemoUser[] = [
  { id: 101, login: 'customer', password: 'Usizo@2026', firstName: 'Tendai', lastName: 'Moyo', email: 'customer@usizo.demo', phoneNumber: '+263 77 123 4567', imageUrl: avatar(3), activated: true, authorities: ['ROLE_USER'], label: 'Customer', blurb: 'Shop, pay and send money' },
  { id: 102, login: 'vendor', password: 'Usizo@2026', firstName: 'Tawanda', lastName: 'Chikore', email: 'vendor@usizo.demo', phoneNumber: '+263 77 456 7890', imageUrl: avatar(12), activated: true, authorities: ['ROLE_USER', 'ROLE_VENDOR', 'ROLE_MERCHANT'], label: 'Vendor', blurb: 'Run a shop and its stock' },
  { id: 106, login: 'agent', password: 'Usizo@2026', firstName: 'Blessing', lastName: 'Ncube', email: 'agent@usizo.demo', phoneNumber: '+263 77 890 1234', imageUrl: avatar(15), activated: true, authorities: ['ROLE_USER', 'ROLE_AGENT'], label: 'Agent', blurb: 'Onboard vendors, earn commission' },
  { id: 1, login: 'admin', password: 'admin', firstName: 'Platform', lastName: 'Admin', email: 'admin@usizo.demo', phoneNumber: '+263 77 000 0001', imageUrl: avatar(68), activated: true, authorities: ['ROLE_USER', 'ROLE_ADMIN'], label: 'Admin', blurb: 'Users, approvals, monitoring' },
  { id: 108, login: 'government', password: 'Usizo@2026', firstName: 'Chipo', lastName: 'Marufu', email: 'government@usizo.demo', phoneNumber: '+263 77 012 3456', imageUrl: avatar(32), activated: true, authorities: ['ROLE_USER', 'ROLE_GOV'], label: 'Econet', blurb: 'Activity, alerts and reports' },
];

/** Extra people that only appear in the admin's user list. */
export const EXTRA_DEMO_USERS: AdminUserDTO[] = [
  { id: 103, login: 'vendor2', firstName: 'Rumbidzai', lastName: 'Mapfumo', email: 'vendor2@usizo.demo', phoneNumber: '+263 71 567 8901', imageUrl: avatar(45), activated: true, authorities: ['ROLE_USER', 'ROLE_VENDOR', 'ROLE_MERCHANT'] },
  { id: 104, login: 'vendor3', firstName: 'Tinashe', lastName: 'Mukwashi', email: 'vendor3@usizo.demo', phoneNumber: '+263 78 678 9012', imageUrl: avatar(33), activated: true, authorities: ['ROLE_USER', 'ROLE_VENDOR', 'ROLE_MERCHANT'] },
  { id: 105, login: 'vendor4', firstName: 'Nokutenda', lastName: 'Zhou', email: 'vendor4@usizo.demo', phoneNumber: '+263 77 789 0123', imageUrl: avatar(47), activated: true, authorities: ['ROLE_USER', 'ROLE_VENDOR', 'ROLE_MERCHANT'] },
  { id: 107, login: 'agent2', firstName: 'Tatenda', lastName: 'Sibanda', email: 'agent2@usizo.demo', phoneNumber: '+263 71 901 2345', imageUrl: avatar(52), activated: true, authorities: ['ROLE_USER', 'ROLE_AGENT'] },
  { id: 109, login: 'customer2', firstName: 'Nyasha', lastName: 'Dube', email: 'customer2@usizo.demo', phoneNumber: '+263 71 234 5678', imageUrl: avatar(5), activated: true, authorities: ['ROLE_USER'] },
  { id: 110, login: 'customer3', firstName: 'Chipo', lastName: 'Ndlovu', email: 'customer3@usizo.demo', phoneNumber: '+263 78 345 6789', imageUrl: avatar(9), activated: true, authorities: ['ROLE_USER'] },
  { id: 111, login: 'customer4', firstName: 'Farai', lastName: 'Gumbo', email: 'customer4@usizo.demo', phoneNumber: '+263 77 555 0111', imageUrl: avatar(14), activated: false, authorities: ['ROLE_USER'] },
  { id: 2, login: 'user', firstName: 'Demo', lastName: 'User', email: 'user@usizo.demo', phoneNumber: '+263 77 000 0002', imageUrl: avatar(11), activated: true, authorities: ['ROLE_USER'] },
];

export function findDemoUser(login: string, password: string): DemoUser | undefined {
  const l = login.trim().toLowerCase();
  return DEMO_USERS.find((u) => u.login === l && u.password === password);
}

export function demoUserByLogin(login: string | null): DemoUser | undefined {
  return login ? DEMO_USERS.find((u) => u.login === login) : undefined;
}

/** The account as the rest of the app sees it (no password). */
export function toAccount(u: DemoUser): AdminUserDTO {
  const { password: _password, label: _label, blurb: _blurb, ...account } = u;
  return account;
}