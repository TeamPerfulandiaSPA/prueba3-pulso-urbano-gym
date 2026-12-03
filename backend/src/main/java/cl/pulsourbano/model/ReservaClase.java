package cl.pulsourbano.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "reservas_clase")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Inscripción de un socio activo a una clase grupal")
public class ReservaClase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID único de la reserva", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @Schema(description = "Fecha en que se emite la reserva", example = "2026-12-03", accessMode = Schema.AccessMode.READ_ONLY)
    private LocalDate fechaReserva;

    @Schema(description = "Estado de la reserva: CONFIRMADA o CANCELADA", example = "CONFIRMADA", accessMode = Schema.AccessMode.READ_ONLY)
    private String estado;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "socio_id", nullable = false)
    @NotNull(message = "Debe seleccionar un socio")
    @Schema(description = "Socio que reserva el cupo")
    private Socio socio;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "clase_id", nullable = false)
    @NotNull(message = "Debe seleccionar una clase grupal")
    @Schema(description = "Clase grupal reservada")
    private ClaseGrupal claseGrupal;
}