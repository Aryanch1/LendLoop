package com.aryanmouli.lendloop;

import java.util.Map;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * Message endpoints. POST /api/message answers with a live Gemini draft
 * when GEMINI_API_KEY is set, and with the honest rule-based demo draft
 * otherwise — the app always says which mode answered. Empty input (no
 * kind and no item name) or an unknown kind is a 400.
 */
@RestController
public class MessageController {

  private final GeminiClient gemini;
  private final MessageWriter writer;

  public MessageController(GeminiClient gemini, MessageWriter writer) {
    this.gemini = gemini;
    this.writer = writer;
  }

  @GetMapping("/health")
  public Map<String, String> health() {
    return Map.of("status", "ok", "app", "lendloop");
  }

  @GetMapping("/api/health")
  public Map<String, String> apiHealth() {
    return health();
  }

  @PostMapping(value = "/api/message", consumes = MediaType.APPLICATION_JSON_VALUE)
  public ResponseEntity<MessageDtos.MessageResponse> message(@RequestBody(required = false) MessageDtos.MessageRequest request) {
    if (request == null
        || ((request.kind() == null || request.kind().isBlank())
            && (request.itemName() == null || request.itemName().isBlank()))) {
      return ResponseEntity.badRequest().build();
    }
    if (request.kind() != null && !request.kind().isBlank() && !MessageWriter.isKnownKind(request.kind())) {
      return ResponseEntity.badRequest().build();
    }
    if (gemini.isConfigured()) {
      try {
        return ResponseEntity.ok(gemini.message(request));
      } catch (Exception e) {
        // Live failed — fall through to the demo draft, never fail the request.
      }
    }
    return ResponseEntity.ok(writer.message(request));
  }
}
