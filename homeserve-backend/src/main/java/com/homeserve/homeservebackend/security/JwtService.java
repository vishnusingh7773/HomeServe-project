package com.homeserve.homeservebackend.security;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;

import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class JwtService {

    // Read secret from application.properties
    @Value("${homeserve.jwt.secret}")
    private String secretKey;

    // Read expiration from application.properties
    @Value("${homeserve.jwt.expiration}")
    private long expirationTime;

    // ===============================
    // SIGNING KEY
    // ===============================

    private SecretKey getSigningKey() {

        return Keys.hmacShaKeyFor(
                secretKey.getBytes(StandardCharsets.UTF_8)
        );
    }

    // ===============================
    // GENERATE TOKEN
    // ===============================

    public String generateToken(
            String email,
            String role) {

        return Jwts.builder()

                .subject(email)

                .claim("role", role)

                .issuedAt(new Date())

                .expiration(
                        new Date(
                                System.currentTimeMillis()
                                        + expirationTime
                        )
                )

                .signWith(getSigningKey())

                .compact();
    }

    // ===============================
    // EXTRACT EMAIL
    // ===============================

    public String extractEmail(String token) {

        return getClaims(token)
                .getSubject();
    }

    // ===============================
    // EXTRACT ROLE
    // ===============================

    public String extractRole(String token) {

        return getClaims(token)
                .get("role", String.class);
    }

    // ===============================
    // VALIDATE TOKEN
    // ===============================

    public boolean isTokenValid(
            String token,
            String email) {

        String tokenEmail =
                extractEmail(token);

        return tokenEmail.equals(email)
                && !isTokenExpired(token);
    }

    // ===============================
    // CHECK EXPIRATION
    // ===============================

    private boolean isTokenExpired(
            String token) {

        return getClaims(token)
                .getExpiration()
                .before(new Date());
    }

    // ===============================
    // READ CLAIMS
    // ===============================

    private Claims getClaims(
            String token) {

        return Jwts.parser()

                .verifyWith(getSigningKey())

                .build()

                .parseSignedClaims(token)

                .getPayload();
    }
}