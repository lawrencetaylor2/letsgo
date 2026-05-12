package com.example.service;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.actuate.info.Info;
import org.springframework.boot.actuate.info.InfoContributor;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.server.context.WebServerInitializedEvent;
import org.springframework.context.annotation.Bean;
import org.springframework.context.event.EventListener;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import java.util.HashMap;
import java.util.Map;
import java.util.concurrent.atomic.AtomicInteger;

@Controller
@ResponseBody
@SpringBootApplication

public class ServiceApplication {
    private final AtomicInteger port = new AtomicInteger(0);

    public static void main(String[] args) {
        SpringApplication.run(ServiceApplication.class, args);
    }


    /*

   When tokens are stored in Redis (i.e., they're opaque tokens, not self-contained JWTs),
   the Resource Server can't validate them locally.
   It must call the Authorization Server's introspection endpoint to check validity.
     */
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/public/**").permitAll()
                        .anyRequest().authenticated()
                )
                .oauth2ResourceServer(oauth2 -> oauth2
                        .jwt(Customizer.withDefaults()) // replaces .opaqueToken()
                );
        return http.build();
    }

    /*
        @Bean
        public OpaqueTokenIntrospector cachingIntrospector(OpaqueTokenIntrospector delegate) {
            return new CachingOpaqueTokenIntrospector(delegate); // wrap with Spring Cache
        }
    */
    /*
        @Bean
        JwtAuthenticationConverter jwtAuthenticationConverter() {
            var authoritiesConverter = new JwtGrantedAuthoritiesConverter();
            authoritiesConverter.setAuthorityPrefix("ROLE_");
            authoritiesConverter.setAuthoritiesClaimName("roles");
            var converter = new JwtAuthenticationConverter();
            converter.setJwtGrantedAuthoritiesConverter(authoritiesConverter);
            return converter;
        }
    */
    @GetMapping("/hello")
    Map<String, String> hello() {
        return Map.of("messages", "hello from port " + port.get());
    }

    @GetMapping("/me")
    public Map<String, Object> me(@AuthenticationPrincipal Jwt jwt) {
        Map<String, Object> result = new HashMap<>();

        result.put("subject", jwt.getSubject());
        result.put("email", jwt.getClaimAsString("email"));
        result.put("username", jwt.getClaimAsString("name"));
        return result;

    }

    @GetMapping("/me-debug")
    Map<String, Object> meDebug(HttpServletRequest request) {

        return Map.of("authHeader",
                String.valueOf(request.getHeader("Authorization")));
    }

    @EventListener
    public void onStartUp(WebServerInitializedEvent event) {
        this.port.set(event.getWebServer().getPort());
    }

    @Component
    public class RuntimeInfoContributor implements InfoContributor {
        @Override
        public void contribute(Info.Builder builder) {
            builder.withDetail("currentTime", System.currentTimeMillis());
            builder.withDetail("port", port.get());
        }
    }
}
