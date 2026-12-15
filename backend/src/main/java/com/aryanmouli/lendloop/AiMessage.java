package com.aryanmouli.lendloop;

/** Drafts one neighbour message (borrow request, thank you or return reminder). */
public interface AiMessage {
  MessageDtos.MessageResponse message(MessageDtos.MessageRequest request) throws Exception;
}
