package com.letsgo.client;


import com.letsgo.client.ClientApplication.ClientAppProperties;
import com.letsgo.client.db.user.UserRepository;
import com.letsgo.client.db.user.Users;
import com.letsgo.client.db.user.UsersProvider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.GatewayFilterSpec;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.oauth2.client.CommonOAuth2Provider;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.oauth2.client.ReactiveOAuth2AuthorizedClientService;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcReactiveOAuth2UserService;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserRequest;
import org.springframework.security.oauth2.client.oidc.web.server.logout.OidcClientInitiatedServerLogoutSuccessHandler;
import org.springframework.security.oauth2.client.registration.ClientRegistration;
import org.springframework.security.oauth2.client.registration.InMemoryReactiveClientRegistrationRepository;
import org.springframework.security.oauth2.client.registration.ReactiveClientRegistrationRepository;
import org.springframework.security.oauth2.client.userinfo.DefaultReactiveOAuth2UserService;
import org.springframework.security.oauth2.client.userinfo.OAuth2UserRequest;
import org.springframework.security.oauth2.client.userinfo.ReactiveOAuth2UserService;
import org.springframework.security.oauth2.client.web.server.AuthenticatedPrincipalServerOAuth2AuthorizedClientRepository;
import org.springframework.security.oauth2.client.web.server.ServerOAuth2AuthorizedClientRepository;
import org.springframework.security.oauth2.core.AuthorizationGrantType;
import org.springframework.security.oauth2.core.ClientAuthenticationMethod;
import org.springframework.security.oauth2.core.oidc.user.OidcUser;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.security.web.server.WebFilterExchange;
import org.springframework.security.web.server.authentication.*;
import org.springframework.security.web.server.authentication.logout.ServerLogoutSuccessHandler;
import org.springframework.security.web.server.csrf.CookieServerCsrfTokenRepository;
import org.springframework.security.web.server.csrf.CsrfToken;
import org.springframework.security.web.server.csrf.CsrfWebFilter;
import org.springframework.security.web.server.csrf.XorServerCsrfTokenRequestAttributeHandler;
import org.springframework.security.web.server.util.matcher.AndServerWebExchangeMatcher;
import org.springframework.security.web.server.util.matcher.PathPatternParserServerWebExchangeMatcher;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.WebFilter;
import org.springframework.web.server.WebFilterChain;
import reactor.core.publisher.Mono;
import reactor.core.scheduler.Schedulers;

import javax.sql.DataSource;
import java.net.URI;
import java.util.UUID;


@EnableConfigurationProperties(ClientAppProperties.class)
@SpringBootApplication
@EnableWebFluxSecurity
public class ClientApplication {
    private static final Logger log = LoggerFactory.getLogger(ClientApplication.class);

    public static void main(String[] args) {
        SpringApplication.run(ClientApplication.class, args);
    }

    @ConfigurationProperties()
    public record ClientAppProperties(

            String oauthGoogleClient,
            String oauthGoogleSecret,
            String oauthSpringClient,
            String oauthSpringSecret,
            String upstashRedisHost,
            String upstashRedisPassword,
            int upstashRedisPort

    ) {
    }

    /*
        @Bean
        public List<ClientRegistration> clientRegistrations(ClientAppProperties appProperties) {

            ClientRegistration registration = ClientRegistration
                    .withRegistrationId("spring")
                    .clientId(appProperties.oauthSpringClient)
                    .clientSecret("spring")
                    .clientAuthenticationMethod(ClientAuthenticationMethod.CLIENT_SECRET_BASIC)
                    .authorizationGrantType(AuthorizationGrantType.AUTHORIZATION_CODE)
                    .redirectUri("http://localhost:8081//login/oauth2/code/spring")
                    .scope("openid", "profile", "email")
                    // Authorization endpoint — browser-facing, must be localhost
                    .authorizationUri("http://localhost:8081/oauth2/authorize")
                    // All back-channel calls use 127.0.0.1 directly
                    .tokenUri("http://127.0.0.1:9090/oauth2/token")
                    .jwkSetUri("http://127.0.0.1:9090/oauth2/jwks")
                    .userInfoUri("http://127.0.0.1:9090/userinfo")
                    .userNameAttributeName("sub")
                    // This must match what the auth server stamps in tokens
                    .issuerUri("http://localhost:9090")
                    .build();

            ClientRegistration google = CommonOAuth2Provider.GOOGLE
                    .getBuilder("google")
                    .clientId(appProperties.oauthGoogleClient)
                    .clientSecret(appProperties.oauthGoogleSecret)
                    .scope("openid", "profile", "email")
                    .build();

            return List.of(registration, google);
        }
    */
    @Bean
    public ServerOAuth2AuthorizedClientRepository authorizedClientRepository(
            ReactiveOAuth2AuthorizedClientService authorizedClientService) {
        return new AuthenticatedPrincipalServerOAuth2AuthorizedClientRepository(authorizedClientService);
    }


    @Bean
    ReactiveClientRegistrationRepository clientRegistrationRepository(ClientAppProperties appProperties) {

        ClientRegistration registration = ClientRegistration
                .withRegistrationId("spring")
                .clientId(appProperties.oauthSpringClient)
                .clientSecret("spring")
                .clientAuthenticationMethod(ClientAuthenticationMethod.CLIENT_SECRET_BASIC)
                .authorizationGrantType(AuthorizationGrantType.AUTHORIZATION_CODE)
                .redirectUri("http://localhost:8081//login/oauth2/code/spring")
                .scope("openid", "profile", "email")
                // Authorization endpoint — browser-facing, must be localhost
                .authorizationUri("http://localhost:8081/oauth2/authorize")
                // All back-channel calls use 127.0.0.1 directly
                .tokenUri("http://127.0.0.1:9090/oauth2/token")
                .jwkSetUri("http://127.0.0.1:9090/oauth2/jwks")
                .userInfoUri("http://127.0.0.1:9090/userinfo")
                .userNameAttributeName("sub")
                // This must match what the auth server stamps in tokens
                .issuerUri("http://localhost:9090")
                .build();

        ClientRegistration google = CommonOAuth2Provider.GOOGLE
                .getBuilder("google")
                .clientId(appProperties.oauthGoogleClient)
                .clientSecret(appProperties.oauthGoogleSecret)
                .scope("openid", "profile", "email")
                .build();

        return new InMemoryReactiveClientRegistrationRepository(registration, google);
    }

    @Bean
    public JdbcUserDetailsManager jdbcUserDetailsManager(DataSource dataSource) {
        var manager = new JdbcUserDetailsManager(dataSource);

        manager.setUsersByUsernameQuery("""
                select username, password, enabled\s
                from users u JOIN user_passwords p on u.id = p.user_id where u.username = ?
                """);

        manager.setAuthoritiesByUsernameQuery("""
                select u.username, a.authority from users u\s
                JOIN authorities a ON u.id = a.user_id where u.username = ?
                """);

        return manager;
    }

    // ─── Main Gateway Filter Chain ────────────────────────────────────────────

    @Bean
    @Order(1)
    SecurityWebFilterChain gatewayFilterChain(
            ServerHttpSecurity http,
            ReactiveClientRegistrationRepository clientRegistrationRepository,
            ServerOAuth2AuthorizedClientRepository authorizedClientRepository) {

        return http
                .exceptionHandling(ex -> ex
                        .authenticationEntryPoint(
                                new RedirectServerAuthenticationEntryPoint("/signIn"))
                )
                .formLogin(ServerHttpSecurity.FormLoginSpec::disable)
                .authorizeExchange(authorize -> authorize
                        .pathMatchers(
                                "/_next/**",
                                "/__nextjs_original-stack-frames",
                                "/__nextjs_source-map",
                                "__nextjs_font/**",
                                "/assets/**",
                                "/favicon.ico",
                                "/login/**",
                                "/login",
                                "/logout",
                                "/signIn",
                                "/magic-link/**",
                                "/auth/**",
                                "/.well-known/**",
                                "/oauth2/**"
                        ).permitAll()
                        .pathMatchers("/api/**", "/secure/**").authenticated()
                        .anyExchange().permitAll()
                )
                .oauth2Login(oauth2 -> oauth2

                                .authenticationSuccessHandler(successHandler())
                                .authenticationFailureHandler(failureHandler())

                        // .authorizedClientService() //store user information
                )

                .oauth2Client(oauth2 -> oauth2.authorizedClientRepository(authorizedClientRepository))
                .csrf(csrf -> csrf
                        .csrfTokenRepository(CookieServerCsrfTokenRepository.withHttpOnlyFalse())
                        .csrfTokenRequestHandler(new XorServerCsrfTokenRequestAttributeHandler())
                        .requireCsrfProtectionMatcher(
                                new AndServerWebExchangeMatcher(
                                        CsrfWebFilter.DEFAULT_CSRF_MATCHER,

                                        new PathPatternParserServerWebExchangeMatcher("/auth/**"),
                                        new PathPatternParserServerWebExchangeMatcher("/oauth2/**")


                                )
                        )
                )
                .logout(logout -> logout
                        .logoutUrl("/logout")
                        .logoutSuccessHandler(
                                oidcLogoutSuccessHandler(clientRegistrationRepository))
                )
                .build();
    }

    // ✅ Spring Security auto-detects this bean for standard OAuth2 providers
    @Bean
    ReactiveOAuth2UserService<OAuth2UserRequest, OAuth2User>
    oauth2UserService(UserRepository userRepository, UsernameGenerator userNameGenerator) {
        DefaultReactiveOAuth2UserService delegate = new DefaultReactiveOAuth2UserService();
        return userRequest -> delegate.loadUser(userRequest)
                .flatMap(oAuth2User -> {
                    String email = oAuth2User.getAttribute("email");
                    String givenName = oAuth2User.getAttribute("name");
                    String providerName = userRequest.getClientRegistration().getRegistrationId();
                    String providerID = oAuth2User.getName();
                    if (email == null || email.isBlank()) {
                        log.warn("OAuth2 login with no email for provider: {}",
                                userRequest.getClientRegistration().getRegistrationId());
                        return Mono.just(oAuth2User);
                    }
                    // Save or update user in DB (assuming reactive repository)
                    return Mono.fromCallable(() -> userRepository.findByEmail(email))
                            .subscribeOn(Schedulers.boundedElastic())
                            .flatMap(optionalUser -> optionalUser
                                    .map(Mono::just)                                   // user exists → wrap in Mono
                                    .orElseGet(() -> {
                                        var userUUID = UUID.randomUUID();
                                        var username = userNameGenerator.generateUniqueUsername(givenName, email);
                                        var provider = new UsersProvider(userUUID, providerName, providerID);
                                        var newUser = new Users(userUUID, username, email, givenName, null, true, provider);
                                        return Mono.fromCallable(() -> userRepository.save(newUser))
                                                .subscribeOn(Schedulers.boundedElastic());
                                    }))
                            .thenReturn(oAuth2User); // return the OAuth2User to Spring Security
                });
    }

    // ✅ For OIDC providers like Google
    @Bean
    ReactiveOAuth2UserService<OidcUserRequest, OidcUser> oidcUserService(UserRepository userRepository, UsernameGenerator userNameGenerator) {
        OidcReactiveOAuth2UserService delegate = new OidcReactiveOAuth2UserService();
        return userRequest -> delegate.loadUser(userRequest)
                .flatMap(oidcUser -> {
                    String email = oidcUser.getEmail();
                    String name = oidcUser.getFullName();
                    String avatarUrl = oidcUser.getPicture();
                    String providerID = userRequest.getClientRegistration().getRegistrationId();
                    String providerName = userRequest.getClientRegistration().getClientId();

                    if (email == null || email.isBlank()) {
                        // Log a warning — this should never happen in a normal OIDC flow
                        log.warn("OIDC login with no email for provider: {}",
                                userRequest.getClientRegistration().getRegistrationId());
                        return Mono.just(oidcUser); // pass through without DB upsert
                    }
                    // Save or update user in DB (assuming reactive repository)
                    return Mono.fromCallable(() -> userRepository.findByEmail(email))
                            .subscribeOn(Schedulers.boundedElastic())
                            .flatMap(optionalUser -> optionalUser
                                    .map(Mono::just)                                   // user exists → wrap in Mono
                                    .orElseGet(() -> {
                                        var userUUID = UUID.randomUUID();

                                        var username = userNameGenerator.generateUniqueUsername(name, email);
                                        var provider = new UsersProvider(userUUID,
                                                providerName, providerID);
                                        var newUser = new Users(userUUID, username, email, name, avatarUrl, true, provider);
                                        return Mono.fromCallable(() -> userRepository.save(newUser))
                                                .subscribeOn(Schedulers.boundedElastic());
                                    }))
                            .thenReturn(oidcUser); // return the OAuth2User to Spring Security
                });
    }

    @Bean
    ServerAuthenticationSuccessHandler successHandler() {
        var handler = new RedirectServerAuthenticationSuccessHandler();
        handler.setLocation(URI.create("http://localhost:8081"));
        return handler;
    }

    @Bean
    ServerAuthenticationFailureHandler failureHandler() {
        var handler = new RedirectServerAuthenticationFailureHandler("http://localhost:8081/signIn?error=oauth_failed");

        return handler;
    }

    @Bean
    ServerLogoutSuccessHandler oidcLogoutSuccessHandler(
            ReactiveClientRegistrationRepository clientRegistrationRepository) {
        var handler = new OidcClientInitiatedServerLogoutSuccessHandler(
                clientRegistrationRepository);
        handler.setPostLogoutRedirectUri("http://localhost:8081");
        return handler;
    }

    // ─── Routes ───────────────────────────────────────────────────────────────

    @Bean
    RouteLocator gateway(RouteLocatorBuilder builder) {
        return builder.routes()
                // 1. WebSocket / HMR — must be WebFlux gateway for this to work
                .route("nextjs-hmr", r -> r
                        .path("/_next/webpack-hmr")
                        .uri("ws://localhost:8020")
                )
                // 2. Static assets — no token relay, public
                .route("nextjs-static", r -> r
                        .path("/_next/**", "/__next**", "/assets/**", "/public/**", "/favicon.ico", "/*.png")
                        .filters(GatewayFilterSpec::preserveHostHeader)
                        .uri("http://localhost:8020")
                )
                // 3. API routes — token relay to downstream services
                .route("api-route", r -> r
                        .path("/api/**")
                        .filters(f -> f
                                .tokenRelay()
                                .rewritePath("/api/(?<segment>.*)", "/${segment}"))
                        .uri("lb://service")
                )
                // 4. Magic link — proxy to auth server (loopback, never exposed)
                .route("auth-magic-links", r -> r
                        .path("/magic-link/**")
                        .filters(f -> f.preserveHostHeader()
                        )

                        .uri("http://127.0.0.1:9090")
                )
                .route("auth-oauth2-authorize", r -> r
                        .path("/oauth2/authorize")
                        .filters(f -> f.preserveHostHeader()
                        )
                        //Oauth2 issuer is on localhost:9090 unable to change it
                        .uri("http://localhost:9090")
                )

                // 5. Catch-all Next.js app
                .route("nextjs-app", r -> r
                        .path("/**")
                        .filters(f -> f.tokenRelay())
                        .uri("http://localhost:8020")
                )
                .build();
    }

}

// ─── CSRF Cookie Filter ───────────────────────────────────────────────────────

@Component
class CsrfCookieWebFilter implements WebFilter {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
        Mono<CsrfToken> csrfToken = exchange.getAttribute(CsrfToken.class.getName());
        if (csrfToken != null) {
            return csrfToken.doOnSuccess(token -> {
            }).then(chain.filter(exchange));
        }
        return chain.filter(exchange);
    }
}

@Component
@Order(Ordered.HIGHEST_PRECEDENCE)
class RedirectUriLoggingFilter implements WebFilter {

    private static final Logger log = LoggerFactory.getLogger(RedirectUriLoggingFilter.class);

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, WebFilterChain chain) {
        String path = exchange.getRequest().getPath().value();

        if (path.contains("/oauth2/authorize")) {
            String redirectUri = exchange.getRequest().getQueryParams().getFirst("redirect_uri");
            String clientId = exchange.getRequest().getQueryParams().getFirst("client_id");

            log.info("OAuth2 authorize — redirect_uri: [{}], client_id: [{}]", redirectUri, clientId);
        }

        return chain.filter(exchange);
    }
}

@Component
class OAuth2FailureLogger implements ServerAuthenticationFailureHandler {
    private static final Logger log = LoggerFactory.getLogger(OAuth2FailureLogger.class);

    @Override
    public Mono<Void> onAuthenticationFailure(WebFilterExchange exchange, AuthenticationException ex) {
        log.error("OAuth2 authentication failed: {}", ex.getMessage(), ex);
        return exchange.getChain().filter(exchange.getExchange()); // or redirect to error page
    }
}


