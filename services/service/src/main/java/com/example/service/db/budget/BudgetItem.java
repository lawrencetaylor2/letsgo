package com.example.service.db.budget;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

@Table("budget_items")
public record BudgetItem(
        @Id UUID itemId,
        UUID tripId,
        String label,
        String icon,
        BigDecimal budgetAmount,
        BigDecimal spentAmount,
        int displayOrder,
        Instant createdAt,
        Instant updatedAt
) {}
