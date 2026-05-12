package com.example.service.db.poll;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.Instant;
import java.util.UUID;

@Table("polls")
public record Poll(
        @Id UUID pollId,
        UUID tripId,
        String question,
        UUID createdBy,
        Instant createdAt,
        Instant updatedAt
) {}
