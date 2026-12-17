package com.homeserve.homeservebackend.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/customer")
public class CustomerController {

    @GetMapping("/test")
    public Map<String, String> customerTest(
            Authentication authentication) {

        return Map.of(
                "message", "Customer API working",
                "email", authentication.getName(),
                "role", "CUSTOMER"
        );
    }
}