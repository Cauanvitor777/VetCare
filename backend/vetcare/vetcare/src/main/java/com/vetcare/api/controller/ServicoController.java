package com.vetcare.api.controller;

import com.vetcare.api.model.Animal;
import com.vetcare.api.model.Servico;
import com.vetcare.api.repository.AnimalRepository;
import com.vetcare.api.repository.ServicoRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/servicos")
@CrossOrigin(origins = "*")
public class ServicoController {

    private final ServicoRepository servicos;
    private final AnimalRepository animais;

    public ServicoController(
            ServicoRepository servicos,
            AnimalRepository animais) {
        this.servicos = servicos;
        this.animais = animais;
    }

    @GetMapping
    public List<Servico> listar() {
        return servicos.findAll();
    }

    @GetMapping("/animal/{id}")
    public List<Servico> historico(@PathVariable Long id) {

        if (!animais.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Animal não encontrado.");
        }

        return servicos.findByAnimalIdOrderByDataServicoDesc(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Servico cadastrar(@Valid @RequestBody ServicoRequest request) {

        Animal animal = animais.findById(request.animalId())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Animal não encontrado."));

        Servico servico = new Servico();

        servico.setAnimal(animal);
        servico.setTipo(request.tipo());
        servico.setDescricao(request.descricao());
        servico.setDataServico(request.dataServico());
        servico.setVeterinario(request.veterinario());
        servico.setValor(request.valor());

        return servicos.save(servico);
    }

    public record ServicoRequest(
            @NotNull Long animalId,
            @NotBlank String tipo,
            @NotBlank String descricao,
            @NotNull @PastOrPresent LocalDate dataServico,
            String veterinario,
            @DecimalMin("0.00") BigDecimal valor
    ) {}
}