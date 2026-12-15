package com.aryanmouli.lendloop;

import java.util.List;
import java.util.Set;
import org.springframework.stereotype.Service;

/**
 * Rule-based neighbour message writer: a kind borrow request, a thank
 * you, or a return reminder, shaped by the item, its owner and a short
 * personal note. Used as the honest demo fallback when no Gemini key
 * is set (source "demo"), and as the safety net when the live call
 * fails. Mirrors the on-device demo writer in the app
 * (lib/demoMessage.ts). General guidance only: meet in a public place
 * and agree the return day before you borrow.
 */
@Service
public class MessageWriter implements AiMessage {

  public static final Set<String> KINDS = Set.of("borrow", "thanks", "reminder");

  public static boolean isKnownKind(String kind) {
    return kind != null && KINDS.contains(kind.trim().toLowerCase(java.util.Locale.ROOT));
  }

  static String clean(String value, String fallback) {
    String t = value == null ? "" : value.trim();
    return t.isEmpty() ? fallback : t;
  }

  static String normaliseKind(String kind) {
    String k = kind == null ? "" : kind.trim().toLowerCase(java.util.Locale.ROOT);
    return KINDS.contains(k) ? k : "borrow";
  }

  @Override
  public MessageDtos.MessageResponse message(MessageDtos.MessageRequest req) {
    String kind = normaliseKind(req.kind());
    String item = clean(req.itemName(), "the item on the board");
    String owner = clean(req.ownerName(), "there");
    String note = clean(req.note(), "");
    String name = clean(req.name(), "");
    String sign = name.isEmpty() ? "" : "\n\nWith thanks,\n" + name;
    String notePart = note.isEmpty() ? "" : "\n\n" + note;
    String message;
    List<String> tips;
    switch (kind) {
      case "thanks" -> {
        message = "Hello " + owner + ",\n\nThank you for lending me the " + item
            + ". It did exactly the job I needed, and I really appreciate you trusting a neighbour with it. "
            + "It is clean and ready to come back whenever suits you." + notePart + sign;
        tips = List.of(
            "Send it soon, while the loan is fresh in mind.",
            "Name the job the item helped with, owners love hearing it.",
            "Return the item clean and in the condition you received it.");
      }
      case "reminder" -> {
        message = "Hello,\n\nA friendly note about the " + item
            + ": the day we agreed for its return is coming up. If you still need it a little longer, "
            + "just say the word and we can agree a new day together. If you are done, we can arrange "
            + "a handover in a public place that suits us both." + notePart + sign;
        tips = List.of(
            "Keep it friendly, most late returns are simple forgetfulness.",
            "Name the agreed return day so there is no confusion.",
            "Suggest a public meeting place and a couple of times.");
      }
      default -> {
        message = "Hello " + owner + ",\n\nI saw your " + item
            + " on LendLoop and I would love to borrow it if it is free. I would look after it carefully, "
            + "use it only for the job I have in mind, and bring it back clean on the day we agree. "
            + "Happy to meet in a public place for the handover, whatever suits you best." + notePart + sign;
        tips = List.of(
            "Say what you need the item for, owners lend more readily to a clear plan.",
            "Agree the return day before the handover, not after.",
            "Meet in a public place for the first handover.");
      }
    }
    return new MessageDtos.MessageResponse(message, tips, "demo");
  }
}
