package com.eventos.api.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

/**
 * Configuração da documentação Swagger/OpenAPI.
 * UI: /swagger-ui.html | JSON: /v3/api-docs
 * O esquema "bearerAuth" habilita o botão Authorize para informar o token JWT.
 */
@Configuration
@OpenAPIDefinition(info = @Info(
        title = "API do Gerenciador de Eventos",
        version = "1.0.0",
        description = "API REST para cadastro de eventos e participantes, com autenticação JWT."))
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",
        bearerFormat = "JWT",
        description = "Informe o token retornado por /auth/login ou /auth/register.")
public class OpenApiConfig {
}
