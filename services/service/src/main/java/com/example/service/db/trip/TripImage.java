package com.example.service.db.trip;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.util.UUID;

@Table("trip_images")
public record TripImage(
        @Id UUID imageId,
        UUID tripId,
        String url,
        int displayOrder
) {}
