package com.letsgo.client;


import com.letsgo.client.ClientApplication.ClientAppProperties;
import io.lettuce.core.ClientOptions;
import io.lettuce.core.protocol.ProtocolVersion;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisPassword;
import org.springframework.data.redis.connection.RedisStandaloneConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceClientConfiguration;
import org.springframework.data.redis.connection.lettuce.LettuceConnectionFactory;

import java.time.Duration;

@EnableConfigurationProperties(ClientAppProperties.class)
@Configuration
public class RedisConfig {

    @Bean
    public LettuceConnectionFactory redisConnectionFactory(ClientAppProperties appProperties) {

        ClientOptions clientOptions = ClientOptions.builder()
                .protocolVersion(ProtocolVersion.RESP2) // Upstash doesn't support RESP3/HELLO
                .pingBeforeActivateConnection(true)
                .autoReconnect(true)
                .build();


        LettuceClientConfiguration clientConfig = LettuceClientConfiguration.builder()
                .clientOptions(clientOptions)
                .useSsl()
                .disablePeerVerification()
                .and()
                .commandTimeout(Duration.ofSeconds(5))
                .build();

        // Use the static factory method that accepts a RedisURI
        RedisStandaloneConfiguration standaloneConfig =
                new RedisStandaloneConfiguration(appProperties.upstashRedisHost(), appProperties.upstashRedisPort());
        standaloneConfig.setUsername("default");
        standaloneConfig.setPassword(RedisPassword.of(appProperties.upstashRedisPassword()));

        return new LettuceConnectionFactory(standaloneConfig, clientConfig);
    }


}
