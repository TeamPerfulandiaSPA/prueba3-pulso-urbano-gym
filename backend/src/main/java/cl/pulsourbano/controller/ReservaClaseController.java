package cl.pulsourbano.controller;

import cl.pulsourbano.model.ReservaClase;
import cl.pulsourbano.service.ReservaClaseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/reservas")
@RequiredArgsConstructor
@Tag(name = "5. Reservas de Clases", description = "Inscripción y cancelación de cupos en clases grupales")
public class ReservaClaseController {

    private final ReservaClaseService reservaService;

    @Operation(summary = "Listar todas las reservas de clases")
    @GetMapping
    public ResponseEntity<List<ReservaClase>> listarReservas() {
        return ResponseEntity.ok(reservaService.listarReservas());
    }

    @Operation(summary = "Listar reservas de un socio específico")
    @GetMapping("/socio/{socioId}")
    public ResponseEntity<List<ReservaClase>> listarReservasPorSocio(
            @Parameter(description = "ID del socio", example = "1") @PathVariable Long socioId) {
        return ResponseEntity.ok(reservaService.listarReservasPorSocio(socioId));
    }

    @Operation(
            summary = "Reservar cupo en una clase grupal",
            description = "Valida que el socio esté ACTIVO, que existan cupos disponibles y que no tenga una reserva previa en la misma clase. Descuenta 1 cupo automáticamente."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Reserva confirmada y cupo descontado"),
            @ApiResponse(responseCode = "400", description = "Socio suspendido, clase sin cupos o reserva duplicada")
    })
    @PostMapping
    public ResponseEntity<ReservaClase> reservarCupo(@Valid @RequestBody ReservaClase reserva) {
        return ResponseEntity.status(HttpStatus.CREATED).body(reservaService.reservarCupo(reserva));
    }

    @Operation(
            summary = "Cancelar reserva de clase",
            description = "Cambia el estado de la reserva a CANCELADA y devuelve automáticamente 1 cupo a la clase grupal."
    )
    @PatchMapping("/{id}/cancelar")
    public ResponseEntity<ReservaClase> cancelarReserva(
            @Parameter(description = "ID de la reserva", example = "1") @PathVariable Long id) {
        return ResponseEntity.ok(reservaService.cancelarReserva(id));
    }
}