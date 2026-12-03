package cl.pulsourbano.controller;

import cl.pulsourbano.model.ClaseGrupal;
import cl.pulsourbano.service.ClaseGrupalService;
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
@RequestMapping("/api/v1/clases")
@RequiredArgsConstructor
@Tag(name = "4. Clases Grupales", description = "Cartelera de clases, instructores, horarios y cupos disponibles")
public class ClaseGrupalController {

    private final ClaseGrupalService claseService;

    @Operation(summary = "Listar todas las clases grupales")
    @GetMapping
    public ResponseEntity<List<ClaseGrupal>> listarClases() {
        return ResponseEntity.ok(claseService.listarClases());
    }

    @Operation(summary = "Listar clases con cupos disponibles")
    @GetMapping("/disponibles")
    public ResponseEntity<List<ClaseGrupal>> listarClasesConCupo() {
        return ResponseEntity.ok(claseService.listarClasesConCupo());
    }

    @Operation(summary = "Filtrar clases por sucursal")
    @GetMapping("/sucursal/{sucursalId}")
    public ResponseEntity<List<ClaseGrupal>> listarClasesPorSucursal(
            @Parameter(description = "ID de la sucursal", example = "1") @PathVariable Long sucursalId) {
        return ResponseEntity.ok(claseService.listarClasesPorSucursal(sucursalId));
    }

    @Operation(summary = "Obtener clase grupal por ID")
    @GetMapping("/{id}")
    public ResponseEntity<ClaseGrupal> obtenerClase(
            @Parameter(description = "ID de la clase", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(claseService.obtenerClase(id));
    }

    @Operation(summary = "Programar una nueva clase grupal")
    @PostMapping
    public ResponseEntity<ClaseGrupal> crearClase(@Valid @RequestBody ClaseGrupal clase) {
        return ResponseEntity.status(HttpStatus.CREATED).body(claseService.guardarClase(clase));
    }

    @Operation(summary = "Actualizar una clase grupal")
    @PutMapping("/{id}")
    public ResponseEntity<ClaseGrupal> actualizarClase(
            @Parameter(description = "ID de la clase", example = "1") @PathVariable Long id,
            @Valid @RequestBody ClaseGrupal clase) {
        return ResponseEntity.ok(claseService.actualizarClase(id, clase));
    }

    @Operation(summary = "Eliminar una clase grupal")
    @ApiResponse(responseCode = "204", description = "Clase eliminada")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarClase(
            @Parameter(description = "ID de la clase", example = "1") @PathVariable Long id) {
        claseService.eliminarClase(id);
        return ResponseEntity.noContent().build();
    }
}