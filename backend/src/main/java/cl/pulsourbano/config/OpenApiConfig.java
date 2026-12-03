package cl.pulsourbano.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Pulso Urbano Gym - API REST")
                        .version("1.0.0")
                        .description("API RESTful para la gestión de sedes, planes de membresía, socios y reservas de clases grupales.")
                        .contact(new Contact().name("Equipo Backend Pulso Urbano")))
                .servers(List.of(
                        new Server().url("http://localhost:8083").description("Servidor Local Pulso Urbano Gym")
                ));
    }
}