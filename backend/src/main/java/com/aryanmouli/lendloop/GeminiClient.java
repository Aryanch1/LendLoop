package com.aryanmouli.lendloop;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

/**
 * Calls Google Gemini (gemini-3.5-flash-lite) through the OpenAI-compatible
 * endpoint, asking for one neighbour message as strict JSON. The API key
 * comes from the GEMINI_API_KEY environment variable only — it never
 * appears in code, the repo, or the app. When no key is set, or the call
 * fails, the caller falls back to the rule-based demo writer instead of
 * failing the request. General guidance only.
 */
@Service
public class GeminiClient implements AiMessage {

  private static final String SYSTEM_PROMPT =
      "You are a kind neighbour message writer for a lending board. Reply with ONLY a JSON object, "
          + "no markdown fences, no extra text, with exactly these fields: message (string), tips "
          + "(array of short plain strings). Write a borrow request, thank you or return reminder "
          + "according to the kind given, using ONLY the details given: the item, its owner first "
          + "name, any personal note and the sender name. Be warm and brief. Remind the reader to "
          + "meet in a public place and agree the return day. Never invent addresses or prices.";

  private final String apiKey;
  private final String model;
  private final String baseUrl;
  private final HttpClient http;
  private final ObjectMapper mapper;

  @Autowired
  public GeminiClient(
      @Value("${lendloop.gemini.api-key:}") String apiKey,
      @Value("${lendloop.gemini.model:gemini-3.5-flash-lite}") String model,
      @Value("${lendloop.gemini.base-url:https://generativelanguage.googleapis.com/v1beta/openai/}")
          String baseUrl) {
    this(apiKey, model, baseUrl, HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build(),
        new ObjectMapper());
  }

  GeminiClient(String apiKey, String model, String baseUrl, HttpClient http, ObjectMapper mapper) {
    this.apiKey = apiKey == null ? "" : apiKey.trim();
    this.model = model;
    this.baseUrl = baseUrl.endsWith("/") ? baseUrl : baseUrl + "/";
    this.http = http;
    this.mapper = mapper;
  }

  public boolean isConfigured() {
    return !apiKey.isBlank();
  }

  @Override
  public MessageDtos.MessageResponse message(MessageDtos.MessageRequest req) throws Exception {
    if (!isConfigured()) {
      throw new IllegalStateException("GEMINI_API_KEY is not set");
    }
    String userText = "Kind: " + req.kind() + "\n"
        + "Item: " + (req.itemName() == null ? "" : req.itemName()) + "\n"
        + "Owner first name: " + (req.ownerName() == null ? "" : req.ownerName()) + "\n"
        + "Personal note: " + (req.note() == null ? "" : req.note()) + "\n"
        + "Sender name: " + (req.name() == null ? "" : req.name()) + "\n";
    String body = mapper.writeValueAsString(new ChatRequest(
        model,
        List.of(new ChatMessage("system", SYSTEM_PROMPT), new ChatMessage("user", userText)),
        0.3));
    HttpRequest request = HttpRequest.newBuilder()
        .uri(URI.create(baseUrl + "chat/completions"))
        .header("Content-Type", "application/json")
        .header("Authorization", "Bearer " + apiKey)
        .timeout(Duration.ofSeconds(30))
        .POST(HttpRequest.BodyPublishers.ofString(body))
        .build();
    HttpResponse<String> response = http.send(request, HttpResponse.BodyHandlers.ofString());
    if (response.statusCode() < 200 || response.statusCode() >= 300) {
      throw new IllegalStateException("Gemini returned HTTP " + response.statusCode());
    }
    JsonNode root = mapper.readTree(response.body());
    JsonNode content = root.path("choices").path(0).path("message").path("content");
    if (!content.isTextual()) {
      throw new IllegalStateException("Gemini returned no text content");
    }
    String json = content.asText().trim();
    if (json.startsWith("```")) {
      json = json.replaceFirst("(?s)^```(?:json)?\\s*", "").replaceFirst("(?s)\\s*```$", "");
    }
    JsonNode data = mapper.readTree(json);
    String message = data.path("message").asText("");
    if (message.isBlank()) {
      throw new IllegalStateException("Gemini returned an empty message");
    }
    return new MessageDtos.MessageResponse(message, texts(data.path("tips")), "live");
  }

  private static List<String> texts(JsonNode node) {
    List<String> out = new ArrayList<>();
    if (node.isArray()) {
      node.forEach(n -> { if (n.isTextual()) out.add(n.asText()); });
    }
    return out;
  }

  private record ChatRequest(String model, List<ChatMessage> messages, double temperature) {}

  private record ChatMessage(String role, String content) {}
}
