package com.vetcare.api.repository;

import com.vetcare.api.model.Animal;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnimalRepository
        extends JpaRepository<Animal, Long> {
}