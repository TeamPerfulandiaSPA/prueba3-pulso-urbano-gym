package cl.pulsourbano.model;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "socios")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
@Schema(description = "Miembro inscrito en Pulso Urbano Gym")
public class Socio {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Schema(description = "ID único del socio", example = "1", accessMode = Schema.AccessMode.READ_ONLY)
    private Long id;

    @NotBlank(message = "El nombre completo es obligatorio")
    @Schema(description = "Nombre completo del socio", example = "Camila Valdés")
    private String nombreCompleto;

    @NotBlank(message = "El RUT es obligatorio")
    @Schema(description = "RUT del socio", example = "18.456.789-2")
    private String rut;

    @NotBlank(message = "El correo electrónico es obligatorio")
    @Email(message = "Debe ingresar un formato de correo válido")
    @Schema(description = "Correo electrónico", example = "camila.valdes@email.cl")
    private String email;

    @Schema(description = "Estado de la membresía: ACTIVO o SUSPENDIDO", example = "ACTIVO")
    private String estadoMembresia;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "plan_id", nullable = false)
    @NotNull(message = "Debe asignar un plan de membresía")
    @Schema(description = "Plan contratado por el socio")
    private PlanMembresia plan;
}
