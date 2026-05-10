package com.ycwy.ycwyapi.service;

import com.ycwy.ycwyapi.dto.AuthResponse;
import com.ycwy.ycwyapi.dto.LoginRequest;
import com.ycwy.ycwyapi.dto.RegisterRequest;
import com.ycwy.ycwyapi.entity.RoleEntity;
import com.ycwy.ycwyapi.entity.UserEntity;
import com.ycwy.ycwyapi.repository.RoleRepository;
import com.ycwy.ycwyapi.repository.UserRepository;
import com.ycwy.ycwyapi.security.JwtUtils;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtils jwtUtils;

    public AuthResponse register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        RoleEntity userRole = roleRepository.findByName("ROLE_USER")
                .orElseThrow(() -> new RuntimeException("Role not found"));

        UserEntity user = UserEntity.builder()
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                //.name(request.getName())
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .roles(Set.of(userRole))
                .build();

        userRepository.save(user);

        // extraction du rôle
        String role = userRole.getName();

        // JWT contient email + role
        String token = jwtUtils.generateToken(user.getEmail(), role);

        return new AuthResponse(token);
    }

    public AuthResponse login(LoginRequest request) {

        UserEntity user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid credentials");
        }

        // extraction du rôle utilisateur
        String role = user.getRoles()
                .stream()
                .findFirst()
                .map(RoleEntity::getName)
                .orElse("ROLE_USER");

        // JWT contient email + role
        String token = jwtUtils.generateToken(user.getEmail(), role);

        return new AuthResponse(token);
    }
}