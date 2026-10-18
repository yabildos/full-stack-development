package com.packt.cardatabase;

import java.util.Map;

import org.springdoc.core.customizers.OpenApiCustomizer;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.media.Schema;

@Configuration
public class OpenApiConfig {
    @Bean
    public OpenAPI carDatabaseOpenAPI() {
        return new OpenAPI().info(new Info()
                .title("Car REST API")
                .description("My car stock")
                .version("1.0"))
                .components(new Components().addSecuritySchemes("bearerAuth",
                        new SecurityScheme()
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")))
                .addSecurityItem(new SecurityRequirement().addList("bearerAuth"));
    }

    @Bean
    public OpenApiCustomizer carRequestExamples() {
        return openApi -> {
            Schema<?> carRequest = openApi.getComponents()
                    .getSchemas().get("CarRequestBody");
            carRequest.getProperties().remove("id");
            carRequest.getProperties().remove("owner");

            openApi.getPaths().get("/api/cars").getPost()
                    .getRequestBody().getContent().get("application/json")
                    .setExample(Map.of(
                            "brand", "Toyota",
                            "model", "Corolla",
                            "color", "silver",
                            "registrationNumber", "BBA-3122",
                            "modelYear", 2023,
                            "price", 38000));

            openApi.getPaths().get("/api/cars/{id}").getPatch()
                    .getRequestBody().getContent().get("application/json")
                    .setExample(Map.of("color", "white"));
        };
    }
}
