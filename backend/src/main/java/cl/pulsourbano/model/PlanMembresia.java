package cl.pulsourbano.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "planes_membresia")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Plan de suscripción mensual o trimestral del gimnasio")
public class PlanMembresia {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID único del plan", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotBlank(message = "El nombre del plan es obligatorio")
    @Schema(description = "Nombre del plan", example = "Plan Full Energía")
    private String nombre;

    @NotNull(message = "El precio mensual es obligatorio")
    @Min(value = 1000, message = "El precio debe ser mayor o igual a 1000")
    @Schema(description = "Valor mensual en pesos chilenos", example = "39990.0")
    private Double precioMensual;

    @NotNull(message = "El límite semanal de clases es obligatorio")
    @Min(value = 1, message = "Debe incluir al menos 1 clase por semana")
    @Schema(description = "Cantidad máxima de clases grupales por semana", example = "5")
    private Integer clasesSemanalesMax;
}