package com.homeserve.homeservebackend.controller;

import com.homeserve.homeservebackend.entity.ProviderProfile;
import com.homeserve.homeservebackend.entity.User;
import com.homeserve.homeservebackend.service.ProviderProfileService;
import com.homeserve.homeservebackend.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/provider/profile")
@CrossOrigin(origins = "*")
public class ProviderProfileController {

    private final ProviderProfileService providerProfileService;
    private final UserService userService;

    public ProviderProfileController(
            ProviderProfileService providerProfileService,
            UserService userService) {

        this.providerProfileService = providerProfileService;
        this.userService = userService;
    }

    // CREATE / UPDATE PROVIDER PROFILE
    @PostMapping
    public ResponseEntity<ProviderProfile> saveProfile(
            @RequestBody ProviderProfile profile,
            Authentication authentication) {

        String email = authentication.getName();

        User user = userService.findByEmail(email);

        if (!"PROVIDER".equals(user.getRole())) {
            return ResponseEntity.status(403).build();
        }

        ProviderProfile savedProfile =
                providerProfileService.saveProfile(
                        user.getId(),
                        profile
                );

        return ResponseEntity.ok(savedProfile);
    }

    // GET PROVIDER PROFILE
    @GetMapping
    public ResponseEntity<ProviderProfile> getProfile(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userService.findByEmail(email);

        if (!"PROVIDER".equals(user.getRole())) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(
                providerProfileService.getProfile(
                        user.getId()
                )
        );
    }
}