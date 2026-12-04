package com.eventos.api.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.eventos.api.model.Evento;
import com.eventos.api.repository.EventoRepository;
import com.eventos.api.repository.ParticipanteRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class EventoService {

    private final EventoRepository eventoRepository;
    private final ParticipanteRepository participanteRepository;

    public List<Evento> listar() {
        return eventoRepository.findAll();
    }

    public Evento buscarPorId(Long id) {
        return eventoRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Evento não encontrado"));
    }

    public Evento criar(Evento evento) {
        evento.setId(null);
        return eventoRepository.save(evento);
    }

    public Evento atualizar(Long id, Evento dados) {
        Evento existente = buscarPorId(id);
        existente.setNome(dados.getNome());
        existente.setDescricao(dados.getDescricao());
        existente.setData(dados.getData());
        existente.setLocal(dados.getLocal());
        return eventoRepository.save(existente);
    }

    public void deletar(Long id) {
        Evento evento = buscarPorId(id);
        if (participanteRepository.existsByEventoId(id)) {
            throw new ResponseStatusException(
                    HttpStatus.CONFLICT, "Não é possível excluir um evento que possui participantes");
        }
        eventoRepository.delete(evento);
    }
}