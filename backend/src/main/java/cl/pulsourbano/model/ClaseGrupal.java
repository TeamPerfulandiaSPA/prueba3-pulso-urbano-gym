package cl.pulsourbano.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "clases_grupales")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Clase grupal agendada en una sede con control de cupos")
public class ClaseGrupal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID único de la clase", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotBlank(message = "La disciplina es obligatoria")
    @Schema(description = "Disciplina deportiva (Spinning, CrossFit, Yoga, Funcional)", example = "Spinning")
    private String disciplina;

    @NotBlank(message = "El nombre del instructor es obligatorio")
    @Schema(description = "Coach o profesor a cargo", example = "Matías Rojas")
    private String instructor;

    @NotBlank(message = "El horario es obligatorio")
    @Schema(description = "Día y bloque horario de la sesión", example = "Lunes 19:00 hrs")
    private String horario;

    @NotNull(message = "Los cupos disponibles son obligatorios")
    @Min(value = 0, message = "Los cupos no pueden ser negativos")
    @Schema(description = "Cupos libres actuales para reservar", example = "15")
    private Integer cuposDisponibles;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "sucursal_id", nullable = false)
    @NotNull(message = "Debe indicar la sucursal donde se dicta la clase")
    @Schema(description = "Sede donde se realiza la clase")
    private Sucursal sucursal;
}