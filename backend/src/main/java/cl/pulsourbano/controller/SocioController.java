package cl.pulsourbano.controller;

import cl.pulsourbano.model.Socio;
import cl.pulsourbano.service.SocioService;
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
@RequestMapping("/api/v1/socios")
@RequiredArgsConstructor
@Tag(name = "3. Socios", description = "Registro de miembros y control de estado de membresía (ACTIVO / SUSPENDIDO)")
public class SocioController {

    private final SocioService socioService;

    @Operation(summary = "Listar todos los socios")
    @GetMapping
    public ResponseEntity<List<Socio>> listarSocios() {
        return ResponseEntity.ok(socioService.listarSocios());
    }

    @Operation(summary = "Obtener socio por ID")
    @GetMapping("/{id}")
    public ResponseEntity<Socio> obtenerSocio(
            @Parameter(description = "ID del socio", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(socioService.obtenerSocio(id));
    }

    @Operation(summary = "Inscribir un nuevo socio")
    @PostMapping
    public ResponseEntity<Socio> crearSocio(@Valid @RequestBody Socio socio) {
        return ResponseEntity.status(HttpStatus.CREATED).body(socioService.guardarSocio(socio));
    }

    @Operation(summary = "Actualizar datos de un socio")
    @PutMapping("/{id}")
    public ResponseEntity<Socio> actualizarSocio(
            @Parameter(description = "ID del socio", example = "1") @PathVariable Long id,
            @Valid @RequestBody Socio socio) {
        return ResponseEntity.ok(socioService.actualizarSocio(id, socio));
    }

    @Operation(summary = "Cambiar estado de membresía", description = "Permite activar o suspender un socio (ACTIVO / SUSPENDIDO).")
    @PatchMapping("/{id}/estado")
    public ResponseEntity<Socio> cambiarEstado(
            @Parameter(description = "ID del socio", example = "1") @PathVariable Long id,
            @Parameter(description = "Nuevo estado: ACTIVO o SUSPENDIDO", example = "SUSPENDIDO") @RequestParam String valor) {
        return ResponseEntity.ok(socioService.cambiarEstadoMembresia(id, valor));
    }

    @Operation(summary = "Eliminar un socio")
    @ApiResponse(responseCode = "204", description = "Socio eliminado")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarSocio(
            @Parameter(description = "ID del socio", example = "1") @PathVariable Long id) {
        socioService.eliminarSocio(id);
        return ResponseEntity.noContent().build();
    }
}