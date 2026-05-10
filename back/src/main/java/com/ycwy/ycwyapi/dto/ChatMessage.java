package com.ycwy.ycwyapi.dto;

import lombok.*;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ChatMessage {

    private String content;

    // uniquement backend
    private String sender;
    private String roleType;
    private String timestamp;
}