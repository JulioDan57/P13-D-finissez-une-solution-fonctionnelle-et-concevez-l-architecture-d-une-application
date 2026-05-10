package com.ycwy.ycwyapi.controller;

import com.ycwy.ycwyapi.dto.ChatMessage;
import com.ycwy.ycwyapi.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.handler.annotation.DestinationVariable;
import org.springframework.messaging.handler.annotation.Header;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.stereotype.Controller;

import java.util.Map;

@Controller
@RequiredArgsConstructor
public class ChatController {

    private final ChatService chatService;

    @MessageMapping("/chat.support")
    public void sendToSupport(
            ChatMessage message,
            @Header("simpSessionAttributes") Map<String, Object> sessionAttributes
    ) {

        chatService.sendToSupport(
                message,
                sessionAttributes
        );
    }

    @MessageMapping("/chat.private/{email}")
    public void sendPrivateMessage(
            ChatMessage message,
            @DestinationVariable String email,
            @Header("simpSessionAttributes") Map<String, Object> sessionAttributes
    ) {

        chatService.sendPrivateMessage(
                message,
                email,
                sessionAttributes
        );
    }
}

