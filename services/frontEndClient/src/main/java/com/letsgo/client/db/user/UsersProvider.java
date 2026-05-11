package com.letsgo.client.db.user;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.Table;

import java.util.UUID;

// Sub-entity (part of the User aggregate)
@Table("user_providers")
public record UsersProvider(
        @Id UUID id,
        UUID userId,
        String provider, // Matches column 'provider_name'
        String providerId    // Matches column 'provider_id'
) {
    public UsersProvider(UUID userId,
                         String provider,
                         String providerId) {
        this(UUID.randomUUID(), userId, provider, providerId);
    }
}
