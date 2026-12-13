package com.vetcare.api.controller;

import com.vetcare.api.repository.AnimalRepository;
import com.vetcare.api.repository.ServicoRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

    private final AnimalRepository animais;
    private final ServicoRepository servicos;

    public DashboardController(
            AnimalRepository animais,
            ServicoRepository servicos) {
        this.animais = animais;
        this.servicos = servicos;
    }

    @GetMapping
    public Map<String, Long> resumo() {
        return Map.of(
                "totalAnimais", animais.count(),
                "totalServicos", servicos.count()
        );
    }
}