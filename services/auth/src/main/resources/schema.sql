DROP TABLE IF EXISTS authorities CASCADE;
DROP TABLE IF EXISTS user_providers CASCADE;
DROP TABLE IF EXISTS one_time_tokens CASCADE;
DROP TABLE IF EXISTS user_passwords CASCADE;
DROP TABLE IF EXISTS oauth2_authorized_client CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Core identity table (no auth details here)
CREATE TABLE users
(
    id                 UUID PRIMARY KEY         DEFAULT gen_random_uuid(),
    username           VARCHAR(50)  NOT NULL UNIQUE, -- used as the principal name throughout
    email              VARCHAR(255) NOT NULL UNIQUE,
    name               VARCHAR(255),
    avatar_url         VARCHAR(500),
    enabled            BOOLEAN      NOT NULL    DEFAULT TRUE,
    created_at         TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at         TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    username_confirmed BOOLEAN                  DEFAULT FALSE
);

-- Roles (Spring Security requires this linked to username)
CREATE TABLE authorities
(
    user_id   UUID        NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    authority VARCHAR(50) NOT NULL,
    CONSTRAINT authorities_pkey PRIMARY KEY (user_id, authority)
);

-- Username/password login (only for users who registered with a password)
CREATE TABLE user_passwords
(
    user_id  UUID         NOT NULL PRIMARY KEY REFERENCES users (id) ON DELETE CASCADE,
    password VARCHAR(500) NOT NULL -- bcrypt encoded
);

-- OAuth2 provider links (Google, GitHub, etc.)
CREATE TABLE user_providers
(
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id     UUID         NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    provider    VARCHAR(50)  NOT NULL,
    provider_id VARCHAR(255) NOT NULL,
    CONSTRAINT uq_provider_provider_id UNIQUE (provider, provider_id)
);

CREATE INDEX idx_user_providers_user_id ON user_providers (user_id);

-- One-time token login
CREATE TABLE one_time_tokens
(
    token_value VARCHAR(255)             NOT NULL PRIMARY KEY,
    user_id     UUID                     NOT NULL REFERENCES users (id) ON DELETE CASCADE,
    expires_at  TIMESTAMP WITH TIME ZONE NOT NULL,
    used        BOOLEAN                  NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMP WITH TIME ZONE          DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_one_time_tokens_user_id ON one_time_tokens (user_id);

-- OAuth2 access/refresh token storage
CREATE TABLE oauth2_authorized_client
(
    client_registration_id  VARCHAR(100)                                       NOT NULL,
    principal_name          VARCHAR(200)                                       NOT NULL,
    access_token_type       VARCHAR(100)                                       NOT NULL,
    access_token_value      BYTEA                                              NOT NULL,
    access_token_issued_at  TIMESTAMP WITH TIME ZONE                           NOT NULL,
    access_token_expires_at TIMESTAMP WITH TIME ZONE                           NOT NULL,
    access_token_scopes     VARCHAR(1000)            DEFAULT NULL,
    refresh_token_value     BYTEA                    DEFAULT NULL,
    refresh_token_issued_at TIMESTAMP WITH TIME ZONE DEFAULT NULL,
    created_at              TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP NOT NULL,
    PRIMARY KEY (client_registration_id, principal_name)
);
