import type { MessageKind, MessageResult } from './types';
/**
 * LendLoop on-device demo message writer. Mirrors the Java backend
 * (backend/, POST /api/message) so the app works fully offline.
 * Drafts are honest, rule based and labelled DEMO: a kind borrow
 * request, a thank you, or a return reminder, shaped by the item,
 * its owner and a short personal note.
 */
export interface MessageInput {
  kind: MessageKind;
  itemName?: string;
  ownerName?: string;
  note?: string;
  name?: string;
}
function clean(v: string | undefined, fallback: string): string {
  const t = (v ?? '').trim();
  return t.length > 0 ? t : fallback;
}
export function buildDemoMessage(input: MessageInput): MessageResult {
  const item = clean(input.itemName, 'the item on the board');
  const owner = clean(input.ownerName, 'there');
  const note = clean(input.note, '');
  const name = clean(input.name, '');
  const sign = name ? '\n\nWith thanks,\n' + name : '';
  let message: string;
  let tips: string[];
  if (input.kind === 'thanks') {
    message = 'Hello ' + owner + ',\n\nThank you for lending me the ' + item + '. It did exactly the job I needed, and I really appreciate you trusting a neighbour with it. It is clean and ready to come back whenever suits you.' + (note ? '\n\n' + note : '') + sign;
    tips = ['Send it soon, while the loan is fresh in mind.', 'Name the job the item helped with, owners love hearing it.', 'Return the item clean and in the condition you received it.'];
  } else if (input.kind === 'reminder') {
    message = 'Hello,\n\nA friendly note about the ' + item + ': the day we agreed for its return is coming up. If you still need it a little longer, just say the word and we can agree a new day together. If you are done, we can arrange a handover in a public place that suits us both.' + (note ? '\n\n' + note : '') + sign;
    tips = ['Keep it friendly, most late returns are simple forgetfulness.', 'Name the agreed return day so there is no confusion.', 'Suggest a public meeting place and a couple of times.'];
  } else {
    message = 'Hello ' + owner + ',\n\nI saw your ' + item + ' on LendLoop and I would love to borrow it if it is free. I would look after it carefully, use it only for the job I have in mind, and bring it back clean on the day we agree. Happy to meet in a public place for the handover, whatever suits you best.' + (note ? '\n\n' + note : '') + sign;
    tips = ['Say what you need the item for, owners lend more readily to a clear plan.', 'Agree the return day before the handover, not after.', 'Meet in a public place for the first handover.'];
  }
  return { message, tips, source: 'demo' };
}
