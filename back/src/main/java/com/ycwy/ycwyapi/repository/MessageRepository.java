package com.ycwy.ycwyapi.repository;

import com.ycwy.ycwyapi.entity.MessageEntity;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MessageRepository extends JpaRepository<MessageEntity, Long> {
}