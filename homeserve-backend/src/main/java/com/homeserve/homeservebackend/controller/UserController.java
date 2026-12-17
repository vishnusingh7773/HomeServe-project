package com.homeserve.homeservebackend.controller;

import com.homeserve.homeservebackend.dto.LoginRequest;
import com.homeserve.homeservebackend.dto.LoginResponse;
import com.homeserve.homeservebackend.dto.RegisterRequest;
import com.homeserve.homeservebackend.dto.UserResponse;
import com.homeserve.homeservebackend.entity.User;
import com.homeserve.homeservebackend.service.AuthService;
import com.homeserve.homeservebackend.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    private final UserService userService;
    private final AuthService authService;

    public UserController(
            UserService userService,
            AuthService authService) {

        this.userService = userService;
        this.authService = authService;
    }

    // ============================
    // REGISTER USER
    // ============================
    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        User user = new User();

        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setPassword(request.getPassword());

        String role = request.getRole();

        if (role == null || role.isBlank()) {
            role = "CUSTOMER";
        }

        user.setRole(role);

        // Save service category for providers
        if ("PROVIDER".equalsIgnoreCase(role)) {
            user.setServiceCategory(request.getServiceCategory());
        }

        User savedUser = userService.register(user);

        UserResponse response = new UserResponse(
                savedUser.getId(),
                savedUser.getName(),
                savedUser.getEmail(),
                savedUser.getPhone(),
                savedUser.getRole(),
                savedUser.isVerified()
        );

        return ResponseEntity.ok(response);
    }

    // ============================
    // LOGIN
    // ============================
    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);

        return ResponseEntity.ok(response);
    }

    // ============================
    // GET PROFILE
    // ============================
    @GetMapping("/profile")
    public ResponseEntity<UserResponse> profile(
            Authentication authentication) {

        String email = authentication.getName();

        User user = userService.findByEmail(email);

        UserResponse response = new UserResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.isVerified()
        );

        return ResponseEntity.ok(response);
    }
}

