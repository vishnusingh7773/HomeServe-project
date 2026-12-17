package com.homeserve.homeservebackend.repository;

import com.homeserve.homeservebackend.entity.ProviderService;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProviderServiceRepository
        extends JpaRepository<ProviderService, Long> {

    List<ProviderService> findByProviderId(Long providerId);

    List<ProviderService> findByActiveTrue();
}