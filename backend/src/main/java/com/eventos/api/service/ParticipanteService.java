package com.eventos.api.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.eventos.api.model.Evento;
import com.eventos.api.model.Participante;
import com.eventos.api.repository.EventoRepository;
import com.eventos.api.repository.ParticipanteRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ParticipanteService {

    private final ParticipanteRepository participanteRepository;
    private final EventoRepository eventoRepository;

    public List<Participante> listar(Long eventoId) {
        if (eventoId != null) {
            return participanteRepository.findByEventoId(eventoId);
        }
        return participanteRepository.findAll();
    }

    public Participante buscarPorId(Long id) {
        return participanteRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Participante não encontrado"));
    }

    public Participante criar(Participante participante) {
        participante.setId(null);
        participante.setEvento(buscarEvento(participante));
        return participanteRepository.save(participante);
    }

    public Participante atualizar(Long id, Participante dados) {
        Participante existente = buscarPorId(id);
        existente.setNome(dados.getNome());
        existente.setEmail(dados.getEmail());
        existente.setEvento(buscarEvento(dados));
        return participanteRepository.save(existente);
    }

    public void deletar(Long id) {
        participanteRepository.delete(buscarPorId(id));
    }

    private Evento buscarEvento(Participante participante) {
        if (participante.getEvento() == null || participante.getEvento().getId() == null) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Informe um evento válido para o participante");
        }

        Long eventoId = participante.getEvento().getId();
        return eventoRepository.findById(eventoId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.BAD_REQUEST, "Evento informado não existe"));
    }
}