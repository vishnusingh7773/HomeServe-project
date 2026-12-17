package com.homeserve.homeservebackend.repository;

import com.homeserve.homeservebackend.entity.ServiceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ServiceRepository
        extends JpaRepository<ServiceEntity, Long> {

    List<ServiceEntity> findByCategory(String category);

    List<ServiceEntity> findByAvailableTrue();
}