package com.homeserve.homeservebackend.controller;

import com.homeserve.homeservebackend.entity.ServiceEntity;
import com.homeserve.homeservebackend.service.ServiceService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/services")
@CrossOrigin(origins = "*")
public class ServiceController {

    private final ServiceService serviceService;

    public ServiceController(ServiceService serviceService) {
        this.serviceService = serviceService;
    }

    // Get all services
    @GetMapping
    public ResponseEntity<List<ServiceEntity>> getAllServices() {

        return ResponseEntity.ok(
                serviceService.getAllServices()
        );
    }

    // Get available services
    @GetMapping("/available")
    public ResponseEntity<List<ServiceEntity>>
    getAvailableServices() {

        return ResponseEntity.ok(
                serviceService.getAvailableServices()
        );
    }

    // Get service by ID
    @GetMapping("/{id}")
    public ResponseEntity<ServiceEntity> getById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                serviceService.getById(id)
        );
    }

    // Get by category
    @GetMapping("/category/{category}")
    public ResponseEntity<List<ServiceEntity>>
    getByCategory(
            @PathVariable String category) {

        return ResponseEntity.ok(
                serviceService.getByCategory(category)
        );
    }

    // Create service
    @PostMapping
    public ResponseEntity<ServiceEntity> createService(
            @RequestBody ServiceEntity service) {

        return ResponseEntity.ok(
                serviceService.createService(service)
        );
    }

    // Delete service
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteService(
            @PathVariable Long id) {

        serviceService.deleteService(id);

        return ResponseEntity.ok(
                "Service deleted successfully"
        );
    }
}