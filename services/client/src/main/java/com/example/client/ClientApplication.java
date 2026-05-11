package com.example.client;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.function.RouterFunction;
import org.springframework.web.servlet.function.ServerResponse;


import static org.springframework.cloud.gateway.server.mvc.filter.LoadBalancerFilterFunctions.lb;
import static org.springframework.cloud.gateway.server.mvc.handler.HandlerFunctions.http;
import static org.springframework.web.servlet.function.RouterFunctions.route;

@SpringBootApplication
public class ClientApplication {
    /*
        @Bean(name="restClientBuilder")
        @LoadBalanced
        RestClient.Builder restClientBuilder() {
            System.out.println("Using LoadBalanced RestClient");
            return RestClient.builder();
        }

        // For load balance to work in spring 4.x we need to specify the primary restclient builder
       @Bean
       @Primary
        RestClient.Builder directRestClientBuilder() {
            return RestClient.builder();
        }*/
    //Spring Cloud Gateway, This is the best place to do Oauth to restrict access to the apis.  This eliminates the need for CORS
    @Bean
    RouterFunction<ServerResponse> myRoutes() {
        //use beforeFilterFunction to rewrite the path to / before sending the request to the service so /api/hello actually becomes /hello
        return route()
                .before(BeforeFilterFunctions.rewritePath("/api", "/"))

                .GET("/api/**", http())
                .filter(lb("service"))

                .build();
    }

    static void main(String[] args) {
        SpringApplication.run(ClientApplication.class, args);
    }

}

/*
@Controller
@ResponseBody
class LoadBalancedController {
    private final RestClient restClient;

    public LoadBalancedController( @LoadBalanced RestClient.Builder restClient) {

        this.restClient = restClient.baseUrl("http://service").build();

    }

    @GetMapping("/hello")
    String hello() {
        return this.restClient
                .get()
                .uri("/hello").retrieve().body(String.class);

    }
}

*/
