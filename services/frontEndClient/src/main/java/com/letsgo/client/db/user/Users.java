package com.letsgo.client.db.user;

import org.springframework.data.annotation.Id;
import org.springframework.data.relational.core.mapping.MappedCollection;
import org.springframework.data.relational.core.mapping.Table;

import java.time.Instant;
import java.util.UUID;

@Table("users")
public record Users(@Id UUID id,
                    String username,
                    String email,
                    String name,
                    String avatarUrl,
                    boolean enabled,
                    Instant createdAt,
                    Instant updatedAt,
                    @MappedCollection(idColumn = "user_id")
                    UsersProvider userProvider
                    //relationships

) {
    // overloaded Constructor
    public Users(
            UUID id,
            String username,
            String email,
            String name,
            String avatarUrl,
            boolean enabled,
            UsersProvider provider
    ) {
        this(id, username, email, name, avatarUrl, enabled, null, null, provider);
    }
}

