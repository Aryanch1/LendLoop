package com.aryanmouli.lendloop;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class MessageWriterTest {
  private final MessageWriter writer = new MessageWriter();

  private static MessageDtos.MessageRequest req(String kind, String item, String owner, String note, String name) {
    return new MessageDtos.MessageRequest(kind, item, owner, note, name);
  }

  @Test
  void borrowRequestGreetsOwnerAndNamesItem() {
    MessageDtos.MessageResponse r = writer.message(req("borrow", "Cordless drill and bit set", "Priya", "", ""));
    assertEquals("demo", r.source());
    assertTrue(r.message().startsWith("Hello Priya,"));
    assertTrue(r.message().contains("Cordless drill and bit set"));
    assertTrue(r.message().contains("public place"));
  }

  @Test
  void borrowRequestTipsMentionReturnDay() {
    MessageDtos.MessageResponse r = writer.message(req("borrow", "Step ladder", "Marcus", "", ""));
    assertTrue(r.tips().stream().anyMatch(s -> s.contains("return day")));
    assertEquals(3, r.tips().size());
  }

  @Test
  void thankYouThanksOwnerAndOffersReturn() {
    MessageDtos.MessageResponse r = writer.message(req("thanks", "Stand mixer", "Tom", "", ""));
    assertTrue(r.message().contains("Thank you for lending me the Stand mixer"));
    assertTrue(r.tips().stream().anyMatch(s -> s.contains("clean")));
  }

  @Test
  void reminderMentionsAgreedReturnDay() {
    MessageDtos.MessageResponse r = writer.message(req("reminder", "Two person tent", "", "", ""));
    assertTrue(r.message().contains("day we agreed for its return"));
    assertTrue(r.message().contains("public place"));
  }

  @Test
  void noteIsIncludedVerbatim() {
    MessageDtos.MessageResponse r = writer.message(req("borrow", "Catan board game", "Aisha", "Game night is Friday.", ""));
    assertTrue(r.message().contains("Game night is Friday."));
  }

  @Test
  void nameSignsTheMessage() {
    MessageDtos.MessageResponse r = writer.message(req("thanks", "Large stock pot", "Grace", "", "Sam"));
    assertTrue(r.message().endsWith("With thanks,\nSam"));
  }

  @Test
  void blankItemFallsBackToBoardWording() {
    MessageDtos.MessageResponse r = writer.message(req("borrow", "  ", "", "", ""));
    assertTrue(r.message().contains("the item on the board"));
    assertTrue(r.message().startsWith("Hello there,"));
  }

  @Test
  void unknownKindFallsBackToBorrow() {
    MessageDtos.MessageResponse r = writer.message(req("complaint", "Drill", "Priya", "", ""));
    assertTrue(r.message().contains("would love to borrow it"));
  }

  @Test
  void kindIsCaseInsensitive() {
    assertTrue(MessageWriter.isKnownKind("THANKS"));
    assertEquals("thanks", MessageWriter.normaliseKind(" Thanks "));
    assertFalse(MessageWriter.isKnownKind("complaint"));
  }

  @Test
  void cleanTrimsAndFallsBack() {
    assertEquals("Drill", MessageWriter.clean("  Drill ", "fallback"));
    assertEquals("fallback", MessageWriter.clean("   ", "fallback"));
    assertEquals("fallback", MessageWriter.clean(null, "fallback"));
  }
}
