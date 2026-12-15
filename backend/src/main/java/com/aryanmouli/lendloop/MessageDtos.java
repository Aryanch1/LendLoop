package com.aryanmouli.lendloop;

import java.util.List;

/** Request/response shapes for the LendLoop message service. */
public final class MessageDtos {
  private MessageDtos() {}

  public record MessageRequest(String kind, String itemName, String ownerName, String note, String name) {}

  public record MessageResponse(String message, List<String> tips, String source) {}
}
