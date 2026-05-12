package com.example.service.db.vote;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.Instant;
import java.util.UUID;

@Table("votes")
public record Vote(
        @Id UUID voteId,
        UUID pollId,
        UUID optionId,
        UUID userId,
        Instant votedAt
) {}
