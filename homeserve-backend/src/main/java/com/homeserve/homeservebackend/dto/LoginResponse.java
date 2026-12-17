package com.homeserve.homeservebackend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class LoginResponse {

    private String message;

    private String token;

    private Long id;

    private String name;

    private String email;

    private String phone;

    private String role;

    private boolean verified;
}