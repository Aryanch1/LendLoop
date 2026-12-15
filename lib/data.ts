import type { Item } from './types';
/** Seeded demo items, clearly labelled DEMO in the app. Fictional owners by first name only: no real people or addresses. */
export function seedItems(): Item[] {
  return [
    { id: 'demo-i1', name: 'Cordless drill and bit set', category: 'Tools', owner: 'Priya', distance: '0.3 miles', available: true, note: 'Charged and ready, with a case of common bits. Great for shelves and flat pack furniture.', loanDays: 'Up to 3 days', isDemo: true },
    { id: 'demo-i2', name: 'Six foot step ladder', category: 'Tools', owner: 'Marcus', distance: '0.5 miles', available: true, note: 'Sturdy aluminium ladder. Folds flat and fits in most cars with the seats down.', loanDays: 'Up to 2 days', isDemo: true },
    { id: 'demo-i3', name: 'Eight folding chairs', category: 'Home', owner: 'Sofia', distance: '0.6 miles', available: true, note: 'A full set for a dinner party or garden gathering. Wipe clean, stack neatly.', loanDays: 'Up to 4 days', isDemo: true },
    { id: 'demo-i4', name: 'Stand mixer', category: 'Kitchen', owner: 'Tom', distance: '0.8 miles', available: false, note: 'Heavy duty mixer with whisk, hook and paddle. Out on loan right now, back soon.', loanDays: 'Up to 2 days', isDemo: true },
    { id: 'demo-i5', name: 'Catan board game', category: 'Games', owner: 'Aisha', distance: '0.9 miles', available: true, note: 'Complete set, all pieces counted. A friendly game night favourite for three or four players.', loanDays: 'Up to 5 days', isDemo: true },
    { id: 'demo-i6', name: 'Pressure washer', category: 'Outdoors', owner: 'Leo', distance: '1.2 miles', available: true, note: 'For patios, paths and fences. Needs an outdoor tap and a power socket.', loanDays: 'Up to 2 days', isDemo: true },
    { id: 'demo-i7', name: 'Large stock pot', category: 'Kitchen', owner: 'Grace', distance: '1.4 miles', available: true, note: 'Big enough for soup for a crowd, jam making or a family curry night.', loanDays: 'Up to 3 days', isDemo: true },
    { id: 'demo-i8', name: 'Two person tent', category: 'Outdoors', owner: 'Noah', distance: '1.7 miles', available: false, note: 'Dry, aired and packed with pegs and a groundsheet. Out on a weekend trip right now.', loanDays: 'Up to 5 days', isDemo: true },
  ];
}
