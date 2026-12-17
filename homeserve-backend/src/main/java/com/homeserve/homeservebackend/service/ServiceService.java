package com.homeserve.homeservebackend.service;

import com.homeserve.homeservebackend.entity.ServiceEntity;
import com.homeserve.homeservebackend.repository.ServiceRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ServiceService {

    private final ServiceRepository serviceRepository;

    public ServiceService(ServiceRepository serviceRepository) {
        this.serviceRepository = serviceRepository;
    }

    // Get all services
    public List<ServiceEntity> getAllServices() {
        return serviceRepository.findAll();
    }

    // Get available services
    public List<ServiceEntity> getAvailableServices() {
        return serviceRepository.findByAvailableTrue();
    }

    // Get services by category
    public List<ServiceEntity> getByCategory(
            String category) {

        return serviceRepository.findByCategory(category);
    }

    // Get service by ID
    public ServiceEntity getById(Long id) {

        return serviceRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Service not found"
                        ));
    }

    // Create service
    public ServiceEntity createService(
            ServiceEntity service) {

        return serviceRepository.save(service);
    }

    // Delete service
    public void deleteService(Long id) {

        serviceRepository.deleteById(id);
    }
}