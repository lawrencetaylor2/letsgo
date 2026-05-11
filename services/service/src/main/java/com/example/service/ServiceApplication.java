package com.example.service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.actuate.info.Info;
import org.springframework.boot.actuate.info.InfoContributor;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.web.server.context.WebServerInitializedEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ResponseBody;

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

    @GetMapping("/hello")
    Map<String, String> hello() {
        return Map.of("messages", "hello from port " + port.get());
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
