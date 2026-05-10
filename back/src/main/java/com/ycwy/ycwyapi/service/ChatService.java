package com.ycwy.ycwyapi.service;

import com.ycwy.ycwyapi.dto.ChatMessage;
import com.ycwy.ycwyapi.entity.MessageEntity;
import com.ycwy.ycwyapi.entity.UserEntity;
import com.ycwy.ycwyapi.repository.MessageRepository;
import com.ycwy.ycwyapi.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class ChatService {

    private final UserRepository userRepository;
    private final MessageRepository messageRepository;
    private final SimpMessagingTemplate messagingTemplate;

    @Transactional
    public void sendToSupport(
            ChatMessage message,
            Map<String, Object> sessionAttributes
    ) {

        String senderEmail = extractAuthenticatedUser(sessionAttributes);

        UserEntity sender = getUser(senderEmail);

        enrichMessage(message, sender);

        saveMessage(sender,null,  message);

        messagingTemplate.convertAndSend(
                "/topic/support",
                message
        );
    }

    @Transactional
    public void sendPrivateMessage(
            ChatMessage message,
            String targetEmail,
            Map<String, Object> sessionAttributes
    ) {

        String senderEmail = extractAuthenticatedUser(sessionAttributes);

        targetEmail = URLDecoder.decode(
                targetEmail,
                StandardCharsets.UTF_8
        );

        UserEntity sender = getUser(senderEmail);

        UserEntity receiver = getUser(targetEmail);

        enrichMessage(message, sender);

        saveMessage(sender, receiver, message);

        messagingTemplate.convertAndSend(
                "/topic/user/" + targetEmail,
                message
        );
    }
    /*
    @Transactional

    public void sendPrivateMessage(
            ChatMessage message,
            String targetEmail,
            Map<String, Object> sessionAttributes
    ) {

        String senderEmail = extractAuthenticatedUser(sessionAttributes);

        targetEmail = URLDecoder.decode(
                targetEmail,
                StandardCharsets.UTF_8
        );

        UserEntity sender = getUser(senderEmail);

        enrichMessage(message, sender);

        saveMessage(sender, message);

        messagingTemplate.convertAndSend(
                "/topic/user/" + targetEmail,
                message
        );
    }*/

    /**
     * SESSION AUTH
     */
    private String extractAuthenticatedUser(
            Map<String, Object> sessionAttributes
    ) {

        String sender = (String) sessionAttributes.get("user");

        if (sender == null) {
            throw new RuntimeException("User not authenticated");
        }

        return sender;
    }

    /**
     * USER LOOKUP
     */
    private UserEntity getUser(String email) {

        return userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );
    }

    /**
     * DTO ENRICHMENT
     */
    private void enrichMessage(
            ChatMessage message,
            UserEntity sender
    ) {

        String roleType = sender.getRoles()
                .stream()
                .findFirst()
                .map(role -> role.getName())
                .orElse("ROLE_USER");

        message.setSender(sender.getEmail());
        message.setRoleType(roleType);
        message.setTimestamp(LocalDateTime.now().toString());
    }

    /**
     * MESSAGE PERSISTENCE
     */
    private void saveMessage(
            UserEntity sender,
            UserEntity receiver,
            ChatMessage message
    ) {

        MessageEntity entity = new MessageEntity();

        entity.setSenderUserId(sender.getId());

        if (receiver != null) {
            entity.setReceiverUserId(receiver.getId());
        }

        entity.setContent(message.getContent());
        entity.setCreatedAt(LocalDateTime.now());
        entity.setIsRead(false);

        messageRepository.save(entity);
    }
}

