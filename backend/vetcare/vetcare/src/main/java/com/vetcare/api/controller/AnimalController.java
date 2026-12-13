package com.vetcare.api.controller;

import com.vetcare.api.model.Animal;
import com.vetcare.api.repository.AnimalRepository;
import com.vetcare.api.repository.ServicoRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/animais")
@CrossOrigin(origins = "*")
public class AnimalController {

    private final AnimalRepository animais;
    private final ServicoRepository servicos;

    public AnimalController(
            AnimalRepository animais,
            ServicoRepository servicos) {
        this.animais = animais;
        this.servicos = servicos;
    }

    @GetMapping
    public List<Animal> listar() {
        return animais.findAll();
    }

    @GetMapping("/{id}")
    public Animal buscar(@PathVariable Long id) {
        return animais.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Animal não encontrado."));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Animal cadastrar(@Valid @RequestBody Animal animal) {
        return animais.save(animal);
    }

    @PutMapping("/{id}")
    public Animal atualizar(
            @PathVariable Long id,
            @Valid @RequestBody Animal dados) {

        Animal animal = buscar(id);

        animal.setNome(dados.getNome());
        animal.setEspecie(dados.getEspecie());
        animal.setRaca(dados.getRaca());
        animal.setDataNascimento(dados.getDataNascimento());
        animal.setNomeTutor(dados.getNomeTutor());
        animal.setTelefoneTutor(dados.getTelefoneTutor());

        return animais.save(animal);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void excluir(@PathVariable Long id) {
        Animal animal = buscar(id);

        servicos.deleteAll(
                servicos.findByAnimalIdOrderByDataServicoDesc(id)
        );

        animais.delete(animal);
    }
}