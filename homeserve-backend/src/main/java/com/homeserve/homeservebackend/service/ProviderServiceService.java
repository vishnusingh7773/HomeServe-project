package com.homeserve.homeservebackend.service;

import com.homeserve.homeservebackend.entity.ProviderService;
import com.homeserve.homeservebackend.repository.ProviderServiceRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProviderServiceService {

    private final ProviderServiceRepository repository;

    public ProviderServiceService(
            ProviderServiceRepository repository) {

        this.repository = repository;
    }

    // Add service
    public ProviderService addService(
            Long providerId,
            ProviderService service) {

        service.setProviderId(providerId);
        service.setActive(true);

        return repository.save(service);
    }

    // Get provider's services
    public List<ProviderService> getProviderServices(
            Long providerId) {

        return repository.findByProviderId(providerId);
    }

    // Get all active services
    public List<ProviderService> getAllActiveServices() {

        return repository.findByActiveTrue();
    }

    // Get service by ID
    public ProviderService getService(Long id) {

        return repository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Service not found"
                        ));
    }

    // Update service
    public ProviderService updateService(
            Long providerId,
            Long serviceId,
            ProviderService updatedService) {

        ProviderService service =
                repository.findById(serviceId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service not found"
                                ));

        if (!service.getProviderId().equals(providerId)) {
            throw new RuntimeException(
                    "You cannot modify another provider's service"
            );
        }

        service.setServiceName(
                updatedService.getServiceName()
        );

        service.setCategory(
                updatedService.getCategory()
        );

        service.setDescription(
                updatedService.getDescription()
        );

        service.setPrice(
                updatedService.getPrice()
        );

        service.setActive(
                updatedService.isActive()
        );

        return repository.save(service);
    }

    // Delete service
    public void deleteService(
            Long providerId,
            Long serviceId) {

        ProviderService service =
                repository.findById(serviceId)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Service not found"
                                ));

        if (!service.getProviderId().equals(providerId)) {
            throw new RuntimeException(
                    "You cannot delete another provider's service"
            );
        }

        repository.delete(service);
    }
}