package com.example.service.db.flight;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Column;
import org.springframework.data.relational.core.mapping.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Table("flights")
public record Flight(
        @Id UUID flightId,
        UUID tripId,
        String airline,
        String originCode,
        String destinationCode,
        BigDecimal pricePerPerson,
        String duration,
        int stops,
        @Column("is_best_value") boolean bestValue,
        Instant createdAt
) {}
