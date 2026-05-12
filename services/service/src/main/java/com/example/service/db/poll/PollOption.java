package com.example.service.db.poll;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.util.UUID;

@Table("poll_options")
public record PollOption(
        @Id UUID optionId,
        UUID pollId,
        String label,
        String color,
        int displayOrder
) {}
