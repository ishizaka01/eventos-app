package com.eventos.api.service;

import com.eventos.api.dto.AuthResponse;
import com.eventos.api.dto.LoginRequest;
import com.eventos.api.dto.RegisterRequest;
import com.eventos.api.model.Usuario;
import com.eventos.api.repository.UsuarioRepository;
import com.eventos.api.security.JwtService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthResponse registrar(RegisterRequest request) {
        String email = normalizar(request.email());

        if (usuarioRepository.existsByEmail(email)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Já existe um usuário com este e-mail");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(request.nome().trim());
        usuario.setEmail(email);
        usuario.setSenha(passwordEncoder.encode(request.senha()));
        usuarioRepository.save(usuario);

        return montarResposta(usuario);
    }

    public AuthResponse login(LoginRequest request) {
        Usuario usuario = usuarioRepository.findByEmail(normalizar(request.email()))
                .filter(u -> passwordEncoder.matches(request.senha(), u.getSenha()))
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED, "E-mail ou senha inválidos"));

        return montarResposta(usuario);
    }

    private String normalizar(String email) {
        return email.trim().toLowerCase();
    }

    private AuthResponse montarResposta(Usuario usuario) {
        return new AuthResponse(jwtService.gerarToken(usuario.getEmail()), usuario.getNome(), usuario.getEmail());
    }
}