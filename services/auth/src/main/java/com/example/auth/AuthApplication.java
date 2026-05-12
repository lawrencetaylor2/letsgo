package com.example.auth;

import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.event.EventListener;
import org.springframework.core.annotation.Order;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jdbc.repository.config.EnableJdbcAuditing;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceClientConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;
import org.springframework.data.relational.core.mapping.Table;
import org.springframework.data.repository.CrudRepository;
import org.springframework.security.authentication.event.AuthenticationSuccessEvent;
import org.springframework.security.authentication.ott.OneTimeToken;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.oauth2.server.authorization.OAuth2AuthorizationServerConfigurer;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.oauth2.core.AuthorizationGrantType;
import org.springframework.security.oauth2.core.ClientAuthenticationMethod;
import org.springframework.security.oauth2.core.oidc.OidcScopes;
import org.springframework.security.oauth2.core.oidc.endpoint.OidcParameterNames;
import org.springframework.security.oauth2.server.authorization.OAuth2TokenType;
import org.springframework.security.oauth2.server.authorization.client.InMemoryRegisteredClientRepository;
import org.springframework.security.oauth2.server.authorization.client.RegisteredClient;
import org.springframework.security.oauth2.server.authorization.client.RegisteredClientRepository;
import org.springframework.security.oauth2.server.authorization.settings.AuthorizationServerSettings;
import org.springframework.security.oauth2.server.authorization.settings.ClientSettings;
import org.springframework.security.oauth2.server.authorization.token.JwtEncodingContext;
import org.springframework.security.oauth2.server.authorization.token.OAuth2TokenCustomizer;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.ott.OneTimeTokenGenerationSuccessHandler;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.Optional;
import java.util.UUID;

@SpringBootApplication
@EnableJdbcAuditing
public class AuthApplication {

    static void main(String[] args) {
        SpringApplication.run(AuthApplication.class, args);
    }

    @Bean
    public AuthorizationServerSettings authorizationServerSettings() {
        return AuthorizationServerSettings.builder()
                .issuer("http://localhost:9090")
                .build();
    }

    @Bean
    public RegisteredClientRepository registeredClientRepository() {
        RegisteredClient oidcClient = RegisteredClient
                .withId(UUID.randomUUID().toString())
                .clientId("spring")
                .clientSecret("{noop}spring")
                .clientAuthenticationMethod(ClientAuthenticationMethod.CLIENT_SECRET_BASIC)
                .authorizationGrantType(AuthorizationGrantType.AUTHORIZATION_CODE)
                .authorizationGrantType(AuthorizationGrantType.REFRESH_TOKEN)
                .redirectUri("http://localhost:8081/login/oauth2/code/spring")
                .scope(OidcScopes.OPENID)
                .scope(OidcScopes.PROFILE)
                .scope(OidcScopes.EMAIL)
                .clientSettings(ClientSettings.builder()
                        .requireProofKey(true)   // require-proof-key: true (PKCE)
                        .build())
                .build();


        return new InMemoryRegisteredClientRepository(oidcClient);
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    @Bean
    public JdbcUserDetailsManager jdbcUserDetailsManager(DataSource dataSource) {
        var manager = new JdbcUserDetailsManager(dataSource);

        manager.setUsersByUsernameQuery(
                "select users.username, p.password, users.enabled " +
                        "from users  JOIN user_passwords p on users.id = p.user_id WHERE users.username = ? ");

        manager.setAuthoritiesByUsernameQuery(
                "select u.username, a.authority from users u " +
                        "JOIN authorities a ON u.id = a.user_id WHERE u.username = ? ");
        manager.setChangePasswordSql(
                "UPDATE user_passwords SET password = ? " +
                        "WHERE user_id = (SELECT id FROM users WHERE username = ?) ");
        manager.setEnableUpdatePassword(true);
        return manager;
    }

    // ─── Authorization Server Filter Chain (Order 1) ─────────────────────────

    @Bean
    @Order(1)
    public SecurityFilterChain ottFilterChain(HttpSecurity http) throws Exception {
        http
                .securityMatcher("/magic-link/**", "/login/**", "/ott/**")
                .authorizeHttpRequests(auth -> auth
                        .anyRequest().permitAll()
                )
                .csrf(csrf -> csrf
                        .ignoringRequestMatchers("/magic-link/generate", "/magic-link/verify")
                )
                .oneTimeTokenLogin(ott -> ott
                        .showDefaultSubmitPage(false)
                        .tokenGeneratingUrl("/magic-link/generate")
                        .loginProcessingUrl("/magic-link/verify")
                        .tokenGenerationSuccessHandler(magicLinkSuccessHandler())
                        .defaultSuccessUrl("http://localhost:8081/oauth2/authorization/spring", true)
                        .loginPage("http://localhost:8081/signIn")
                        .failureUrl("http://localhost:8081/signIn?error=invalid_token")
                );
        // NO oauth2ResourceServer here
        return http.build();
    }

    @Bean
    @Order(2)
    public SecurityFilterChain authorizationServerFilterChain(HttpSecurity http) throws Exception {
        OAuth2AuthorizationServerConfigurer authorizationServerConfigurer =
                new OAuth2AuthorizationServerConfigurer();

        http
                .with(authorizationServerConfigurer, as -> as.oidc(Customizer.withDefaults()))
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/oauth2/**", "/connect/**", "/.well-known/**").permitAll()
                        .anyRequest().authenticated()
                )
                .csrf(csrf -> csrf
                        .ignoringRequestMatchers("/oauth2/**")
                )

                //passkeys
                .webAuthn(wa -> wa
                        .rpId("localhost") //localhost for local development  this needs to be set to the domain
                        .rpName("Bootiful Auth Server") // HttpSession is used to store options between request, should persist in database
                        .allowedOrigins("http://localhost:9090")
                )
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(Customizer.withDefaults())
                );

        return http.build();
    }

    @Bean
    public OAuth2TokenCustomizer<JwtEncodingContext> tokenCustomizer(UserRepository userRepository) {
        return context -> {
            // Only add claims to the ID token
            if (OidcParameterNames.ID_TOKEN.equals(context.getTokenType().getValue())) {
                String username = context.getPrincipal().getName();

                userRepository.findByUsername(username).ifPresent(user -> {
                    context.getClaims()
                            .claim("email", user.email())
                            .claim("name", user.name());
                });
            }
            // set the subject to be the user id field
            if (OAuth2TokenType.ACCESS_TOKEN.equals(context.getTokenType())) {
                String username = context.getPrincipal().getName();

                userRepository.findByUsername(username).ifPresent(user -> {
                    context.getClaims()
                            .subject(String.valueOf(user.id()))
                            .claim("username", user.username())
                            .claim("email", user.email())
                            .claim("name", user.name());// make sure this field exists on your User

                });
            }
        };
    }

    @Bean
    public OneTimeTokenGenerationSuccessHandler magicLinkSuccessHandler() {
        return new MagicLinkHandler();
    }

    @EventListener
    void authenticationSuccess(AuthenticationSuccessEvent event) {
        System.out.println("Authentication success: " + event.getAuthentication());
    }

    @Bean
    LettuceConnectionFactory redisConnectionFactory(
            @Value("${spring.data.redis.host}") String host,
            @Value("${spring.data.redis.port}") int port,
            @Value("${spring.data.redis.password}") String password) {

        RedisStandaloneConfiguration config = new RedisStandaloneConfiguration();
        config.setHostName(host);
        config.setPort(port);
        config.setPassword(password);

        LettuceClientConfiguration clientConfig = LettuceClientConfiguration.builder()
                .useSsl()                          // enforces TLS
                .and()
                .commandTimeout(Duration.ofSeconds(3))
                .build();

        return new LettuceConnectionFactory(config, clientConfig);
    }
}

@Table("users")
record UserEntity(
        @Id UUID id,
        String username,
        String email,
        String name,
        String avatarUrl,
        boolean enabled,
        @CreatedDate
        OffsetDateTime createdAt,
        @LastModifiedDate
        OffsetDateTime updatedAt,
        boolean usernameConfirmed

) {
}


interface UserRepository extends CrudRepository<UserEntity, UUID> {
    Optional<UserEntity> findByUsername(String username);

    Optional<UserEntity> findByEmail(String email);
}

// ─── Magic Link Handler ───────────────────────────────────────────────────────

@Component
class MagicLinkHandler implements OneTimeTokenGenerationSuccessHandler {

    @Override
    public void handle(jakarta.servlet.http.HttpServletRequest request,
                       HttpServletResponse response,
                       OneTimeToken token) throws java.io.IOException {

        var magicLink = "http://localhost:8081/verifyToken?token="
                + token.getTokenValue();

        // TODO: replace with email/SMS service
        System.out.println("Magic link: " + magicLink);

        response.setContentType("application/json");
        response.setCharacterEncoding("UTF-8");
        response.setStatus(HttpServletResponse.SC_OK);
        response.getWriter().write("""
                {
                    "status": "success",
                    "message": "Magic link sent"
                }
                """);
        response.getWriter().flush();
    }
}
