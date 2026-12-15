package com.aryanmouli.lendloop;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.http.HttpClient;
import java.time.Duration;
import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

class MessageControllerTest {

  private static MessageController controller() {
    GeminiClient gemini = new GeminiClient("", "gemini-3.5-flash-lite",
        "https://generativelanguage.googleapis.com/v1beta/openai/",
        HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(5)).build(),
        new ObjectMapper());
    return new MessageController(gemini, new MessageWriter());
  }

  @Test
  void healthReturnsOk() {
    Map<String, String> health = controller().health();
    assertEquals("ok", health.get("status"));
    assertEquals("lendloop", health.get("app"));
  }

  @Test
  void messageWithoutKeyReturnsDemoDraft() {
    ResponseEntity<MessageDtos.MessageResponse> r = controller().message(
        new MessageDtos.MessageRequest("borrow", "Cordless drill and bit set", "Priya", "", ""));
    assertEquals(HttpStatus.OK, r.getStatusCode());
    assertEquals("demo", r.getBody().source());
    assertTrue(r.getBody().message().contains("Priya"));
  }

  @Test
  void emptyInputIs400() {
    ResponseEntity<MessageDtos.MessageResponse> r = controller().message(
        new MessageDtos.MessageRequest("", "", "", "", ""));
    assertEquals(HttpStatus.BAD_REQUEST, r.getStatusCode());
  }

  @Test
  void nullRequestIs400() {
    ResponseEntity<MessageDtos.MessageResponse> r = controller().message(null);
    assertEquals(HttpStatus.BAD_REQUEST, r.getStatusCode());
  }

  @Test
  void unknownKindIs400() {
    ResponseEntity<MessageDtos.MessageResponse> r = controller().message(
        new MessageDtos.MessageRequest("complaint", "Drill", "Priya", "", ""));
    assertEquals(HttpStatus.BAD_REQUEST, r.getStatusCode());
  }

  @Test
  void itemOnlyInputStillAnswers() {
    ResponseEntity<MessageDtos.MessageResponse> r = controller().message(
        new MessageDtos.MessageRequest("", "Step ladder", "Marcus", "", ""));
    assertEquals(HttpStatus.OK, r.getStatusCode());
    assertTrue(r.getBody().message().contains("Step ladder"));
  }
}
