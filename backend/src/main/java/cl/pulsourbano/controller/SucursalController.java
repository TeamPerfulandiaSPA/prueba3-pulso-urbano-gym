package cl.pulsourbano.controller;

import cl.pulsourbano.model.Sucursal;
import cl.pulsourbano.service.SucursalService;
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
@RequestMapping("/api/v1/sucursales")
@RequiredArgsConstructor
@Tag(name = "1. Sucursales", description = "Gestión de sedes físicas del gimnasio")
public class SucursalController {

    private final SucursalService sucursalService;

    @Operation(summary = "Listar todas las sedes")
    @GetMapping
    public ResponseEntity<List<Sucursal>> listarSucursales() {
        return ResponseEntity.ok(sucursalService.listarSucursales());
    }

    @Operation(summary = "Obtener sede por ID")
    @GetMapping("/{id}")
    public ResponseEntity<Sucursal> obtenerSucursal(
            @Parameter(description = "ID de la sede", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(sucursalService.obtenerSucursal(id));
    }

    @Operation(summary = "Crear una nueva sede")
    @PostMapping
    public ResponseEntity<Sucursal> crearSucursal(@Valid @RequestBody Sucursal sucursal) {
        return ResponseEntity.status(HttpStatus.CREATED).body(sucursalService.guardarSucursal(sucursal));
    }

    @Operation(summary = "Actualizar una sede")
    @PutMapping("/{id}")
    public ResponseEntity<Sucursal> actualizarSucursal(
            @Parameter(description = "ID de la sede", example = "1") @PathVariable Long id,
            @Valid @RequestBody Sucursal sucursal) {
        return ResponseEntity.ok(sucursalService.actualizarSucursal(id, sucursal));
    }

    @Operation(summary = "Eliminar una sede")
    @ApiResponse(responseCode = "204", description = "Sede eliminada")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarSucursal(
            @Parameter(description = "ID de la sede", example = "1") @PathVariable Long id) {
        sucursalService.eliminarSucursal(id);
        return ResponseEntity.noContent().build();
    }
}