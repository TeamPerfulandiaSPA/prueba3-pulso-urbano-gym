package cl.pulsourbano.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Entity
@Table(name = "sucursales")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Sede física del gimnasio Pulso Urbano")
public class Sucursal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID único de la sucursal", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotBlank(message = "El nombre de la sede es obligatorio")
    @Schema(description = "Nombre comercial de la sede", example = "Pulso Urbano Providencia")
    private String nombre;

    @NotBlank(message = "La comuna es obligatoria")
    @Schema(description = "Comuna donde se ubica", example = "Providencia")
    private String comuna;

    @NotBlank(message = "La dirección es obligatoria")
    @Schema(description = "Dirección física de la sede", example = "Av. Nueva Providencia 2150")
    private String direccion;
}