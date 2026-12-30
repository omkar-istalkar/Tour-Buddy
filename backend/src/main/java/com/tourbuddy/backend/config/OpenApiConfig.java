package com.tourbuddy.backend.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.security.SecurityScheme;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI tourBuddyOpenAPI() {

        return new OpenAPI()
                .info(new Info()
                        .title("TourBuddy REST API")
                        .description(
                            "Tours and Travel Management System"
                            + " - Backend API Documentation"
                        )
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("TourBuddy Development Team")
                        )
                )
                .components(new Components()
                        .addSecuritySchemes(
                                "bearerAuth",
                                new SecurityScheme()
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")
                        )
                );
    }
}