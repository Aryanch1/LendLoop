import Constants from 'expo-constants';

export type ItemCategory = 'Tools' | 'Home' | 'Kitchen' | 'Games' | 'Outdoors';
export interface Item {
  id: string; name: string; category: ItemCategory; owner: string; distance: string;
  available: boolean; note: string; loanDays: string; isDemo: boolean;
}
export const CATEGORIES: ItemCategory[] = ['Tools', 'Home', 'Kitchen', 'Games', 'Outdoors'];
export type HistoryKind = 'item' | 'loan' | 'message';
export interface HistoryEntry {
  id: string; at: number; title: string; kind: HistoryKind;
  refId: string | null; detail: string | null; items: string[] | null;
}
export type MessageKind = 'borrow' | 'thanks' | 'reminder';
export interface MessageResult { message: string; tips: string[]; source: 'live' | 'demo'; }

export const DISCLAIMER = 'LendLoop shows demo neighbour listings so you can see how the board works. Always meet in a public place for a handover, agree the return day before you borrow, and check an item together before and after the loan. LendLoop gives general guidance only and is not a marketplace, insurer or lender.';
export const DEMO_NOTE = 'All items on this board are demo listings, labelled DEMO. Owners are shown by first name only, with a rough distance and no real addresses.';
export const MESSAGE_KINDS: { id: MessageKind; label: string }[] = [
  { id: 'borrow', label: 'Kind borrow request' },
  { id: 'thanks', label: 'Thank you' },
  { id: 'reminder', label: 'Return reminder' },
];
export function timeLabel(at: number): string {
  const d = new Date(at); const h24 = d.getHours(); const h = h24 % 12 === 0 ? 12 : h24 % 12;
  const m = String(d.getMinutes()).padStart(2, '0');
  return h + ':' + m + ' ' + (h24 >= 12 ? 'PM' : 'AM');
}
export function dateLabel(at: number): string {
  return new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
export const appVersionLabel: string = Constants.expoConfig?.version ?? '1.0.0';
