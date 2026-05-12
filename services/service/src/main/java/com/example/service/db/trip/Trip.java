package com.example.service.db.trip;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Table("trips")
public record Trip(
        @Id UUID tripId,
        String name,
        String country,
        int days,
        BigDecimal pricePerPerson,
        BigDecimal rating,
        Integer reviewCount,
        String color,
        String description,
        String tags,
        String highlights,
        Instant createdAt,
        Instant updatedAt
) {}
