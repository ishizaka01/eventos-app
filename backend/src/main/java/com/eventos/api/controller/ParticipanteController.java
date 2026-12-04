package com.eventos.api.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import com.eventos.api.model.Participante;
import com.eventos.api.service.ParticipanteService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/participantes")
@RequiredArgsConstructor
@Tag(name = "Participantes", description = "CRUD de participantes de eventos (requer token JWT)")
@SecurityRequirement(name = "bearerAuth")
public class ParticipanteController {

    private final ParticipanteService service;

    @GetMapping
    @Operation(summary = "Listar participantes",
            description = "Se eventoId for informado, lista apenas os participantes daquele evento.")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Lista de participantes"),
            @ApiResponse(responseCode = "401", description = "Não autenticado", content = @Content)
    })
    public List<Participante> listar(
            @Parameter(description = "Id do evento para filtrar") @RequestParam(required = false) Long eventoId) {
        return service.listar(eventoId);
    }

    @GetMapping("/{id}")
    @Operation(summary = "Buscar participante por id")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Participante encontrado"),
            @ApiResponse(responseCode = "401", description = "Não autenticado", content = @Content),
            @ApiResponse(responseCode = "404", description = "Participante não encontrado", content = @Content)
    })
    public Participante buscar(@PathVariable Long id) {
        return service.buscarPorId(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Cadastrar participante",
            description = "O participante deve referenciar um evento existente: {\"evento\": {\"id\": 1}}.")
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Participante criado"),
            @ApiResponse(responseCode = "400", description = "Dados inválidos ou evento inexistente", content = @Content),
            @ApiResponse(responseCode = "401", description = "Não autenticado", content = @Content)
    })
    public Participante criar(@Valid @RequestBody Participante participante) {
        return service.criar(participante);
    }

    @PutMapping("/{id}")
    @Operation(summary = "Atualizar participante")
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Participante atualizado"),
            @ApiResponse(responseCode = "400", description = "Dados inválidos ou evento inexistente", content = @Content),
            @ApiResponse(responseCode = "401", description = "Não autenticado", content = @Content),
            @ApiResponse(responseCode = "404", description = "Participante não encontrado", content = @Content)
    })
    public Participante atualizar(@PathVariable Long id, @Valid @RequestBody Participante participante) {
        return service.atualizar(id, participante);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Excluir participante")
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Participante excluído"),
            @ApiResponse(responseCode = "401", description = "Não autenticado", content = @Content),
            @ApiResponse(responseCode = "404", description = "Participante não encontrado", content = @Content)
    })
    public void deletar(@PathVariable Long id) {
        service.deletar(id);
    }
}
