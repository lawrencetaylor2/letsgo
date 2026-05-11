package com.example.authService;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.context.event.EventListener;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.security.authentication.event.AuthenticationSuccessEvent;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configurers.oauth2.server.authorization.OAuth2AuthorizationServerConfigurer;
import org.springframework.security.crypto.factory.PasswordEncoderFactories;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.provisioning.JdbcUserDetailsManager;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

import javax.sql.DataSource;
import java.security.Principal;
import java.util.Map;

@SpringBootApplication
public class AuthServiceApplication {
    @Value("${spring.application.name:AuthApplication}")
    private String applicationName;

    public static void main(String[] args) {
        SpringApplication.run(AuthServiceApplication.class, args);
    }

    // Enable Magiclinks
    // Enable Passkeys
    // Once you are login goto http://localhost:8080/webauthn/register to register your passkey
    @Bean
    SecurityFilterChain authorizeServerSecurityFilterChain(HttpSecurity httpSecurity) throws Exception {

        return httpSecurity.formLogin(Customizer.withDefaults()) // Enable default form
                .authorizeHttpRequests(am -> am.anyRequest().authenticated()) // enable default authorization for all requests
                .webAuthn(wa -> wa.rpId("localhost").rpName("Bootiful Auth Server").allowedOrigins("http://localhost:9090"))

                .oneTimeTokenLogin(ott -> ott.tokenGenerationSuccessHandler((_, response, oneTimeToken) -> {
                    // Magic Link
                    // Send a SMS or Email for the magic link
                    var value = oneTimeToken.getTokenValue();
                    System.out.println("go to http://localhost:9090/login/ott?token=" + value);
                    //do actual passkey implementation
                    response.setHeader(HttpHeaders.CONTENT_TYPE, MediaType.TEXT_PLAIN_VALUE);
                    response.getWriter().print("you've got console mail!");


                }))
                .with(new OAuth2AuthorizationServerConfigurer(), as -> as.oidc(Customizer.withDefaults())

                ).build();


    }

    @Bean
    PasswordEncoder passwordEncoder() {
        return PasswordEncoderFactories.createDelegatingPasswordEncoder();
    }

    @Bean
    public JdbcUserDetailsManager jdbcUserDetailsManager(DataSource dataSource) {
        var manager = new JdbcUserDetailsManager(dataSource);
        manager.setEnableUpdatePassword(true);

        return manager;
    }

    @EventListener
    void authenticationSuccess(AuthenticationSuccessEvent event) {
        System.out.println("Authentication success: " + event.getAuthentication());
    }
}


@Controller
@ResponseBody
class HelloController {
    @GetMapping("/")
    public Map<String, String> hello(Principal principal) {
        return Map.of("name", principal.getName());
    }
}
