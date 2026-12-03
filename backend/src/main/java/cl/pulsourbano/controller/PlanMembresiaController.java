package cl.pulsourbano.controller;

import cl.pulsourbano.model.PlanMembresia;
import cl.pulsourbano.service.PlanMembresiaService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/planes")
@RequiredArgsConstructor
@Tag(name = "2. Planes de Membresía", description = "Catálogo de tarifas y límites semanales de clases")
public class PlanMembresiaController {

    private final PlanMembresiaService planService;

    @Operation(summary = "Listar todos los planes de membresía")
    @GetMapping
    public ResponseEntity<List<PlanMembresia>> listarPlanes() {
        return ResponseEntity.ok(planService.listarPlanes());
    }

    @Operation(summary = "Obtener plan por ID")
    @GetMapping("/{id}")
    public ResponseEntity<PlanMembresia> obtenerPlan(
            @Parameter(description = "ID del plan", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(planService.obtenerPlan(id));
    }

    @Operation(summary = "Crear un nuevo plan de membresía")
    @PostMapping
    public ResponseEntity<PlanMembresia> crearPlan(@Valid @RequestBody PlanMembresia plan) {
        return ResponseEntity.status(HttpStatus.CREATED).body(planService.guardarPlan(plan));
    }

    @Operation(summary = "Actualizar un plan de membresía")
    @PutMapping("/{id}")
    public ResponseEntity<PlanMembresia> actualizarPlan(
            @Parameter(description = "ID del plan", example = "1") @PathVariable Long id,
            @Valid @RequestBody PlanMembresia plan) {
        return ResponseEntity.ok(planService.actualizarPlan(id, plan));
    }

    @Operation(summary = "Eliminar un plan de membresía")
    @ApiResponse(responseCode = "204", description = "Plan eliminado")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarPlan(
            @Parameter(description = "ID del plan", example = "1") @PathVariable Long id) {
        planService.eliminarPlan(id);
        return ResponseEntity.noContent().build();
    }
}