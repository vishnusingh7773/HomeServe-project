package com.homeserve.homeservebackend.service;

import com.homeserve.homeservebackend.dto.LoginRequest;
import com.homeserve.homeservebackend.dto.LoginResponse;
import com.homeserve.homeservebackend.entity.User;
import com.homeserve.homeservebackend.security.JwtService;

import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserService userService;

    private final JwtService jwtService;

    public AuthService(
            UserService userService,
            JwtService jwtService) {

        this.userService = userService;

        this.jwtService = jwtService;
    }

    // ===============================
    // LOGIN
    // ===============================

    public LoginResponse login(
            LoginRequest request) {

        // Check email and password
        User user =
                userService.login(
                        request.getEmail(),
                        request.getPassword()
                );

        // Generate JWT
        String token =
                jwtService.generateToken(
                        user.getEmail(),
                        user.getRole()
                );

        // Return login response
        return new LoginResponse(
                "Login successful",
                token,
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getPhone(),
                user.getRole(),
                user.isVerified()
        );
    }
}