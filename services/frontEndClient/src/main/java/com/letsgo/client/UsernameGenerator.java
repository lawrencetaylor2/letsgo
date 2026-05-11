package com.letsgo.client;


import com.letsgo.client.db.user.UserRepository;
import org.apache.commons.lang.RandomStringUtils;
import org.springframework.stereotype.Component;

import java.util.UUID;

@Component
public class UsernameGenerator {

    private static final int MAX_ATTEMPTS = 5;
    private static final int SUFFIX_LENGTH = 4;

    private final UserRepository userRepository;

    public UsernameGenerator(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    /**
     * Generates a unique username from a given name or falls back to the
     * local part of the email address.
     */
    public String generateUniqueUsername(String givenName, String email) {
        String base = deriveBase(givenName, email);

        // Try the bare base first

        if (!userRepository.existsByUsername(base)) {
            return base;
        }

        // Append random suffixes until we find a free slot
        for (int i = 0; i < MAX_ATTEMPTS; i++) {
            String candidate = base + "_" + randomSuffix();
            if (!userRepository.existsByUsername(candidate)) {
                return candidate;
            }
        }

        // Last resort: base + full UUID segment (collision essentially impossible)
        return base + "_" + UUID.randomUUID().toString().replace("-", "").substring(0, 8);
    }

    private String deriveBase(String givenName, String email) {
        String raw = (givenName != null && !givenName.isBlank())
                ? givenName
                : localPartOf(email);

        return sanitize(raw);
    }

    private String localPartOf(String email) {
        int at = email.indexOf('@');
        return at > 0 ? email.substring(0, at) : email;
    }

    /**
     * Lowercase, replace anything that isn't alphanumeric or underscore,
     * collapse consecutive underscores, and trim to 40 chars to leave
     * room for the suffix within the VARCHAR(50) column.
     */
    private String sanitize(String input) {
        return input.toLowerCase()
                .replaceAll("[^a-z0-9]", "_")
                .replaceAll("_+", "_")
                .replaceAll("^_|_$", "")
                .substring(0, Math.min(input.length(), 40));
    }

    private String randomSuffix() {
        return RandomStringUtils.randomAlphanumeric(SUFFIX_LENGTH).toLowerCase();
    }
}
