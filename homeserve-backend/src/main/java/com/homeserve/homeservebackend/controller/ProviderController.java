package com.homeserve.homeservebackend.controller;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/provider")
public class ProviderController {

    @GetMapping("/test")
    public Map<String, String> providerTest(
            Authentication authentication) {

        return Map.of(
                "message", "Provider API working",
                "email", authentication.getName(),
                "role", "PROVIDER"
        );
    }
}