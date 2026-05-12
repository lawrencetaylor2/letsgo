package com.example.service.db.member;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.time.Instant;
import java.util.UUID;

@Table("trip_members")
public record TripMember(
        @Id UUID memberId,
        UUID tripId,
        UUID userId,
        String role,
        String rsvpStatus,
        Instant joinedAt
) {}
