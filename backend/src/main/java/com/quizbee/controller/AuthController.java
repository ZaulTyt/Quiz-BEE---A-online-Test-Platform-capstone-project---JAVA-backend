package com.quizbee.controller;

import com.quizbee.config.JwtUtil;
import com.quizbee.dto.LoginRequest;
import com.quizbee.dto.LoginResponse;
import com.quizbee.dto.RegisterRequest;
import com.quizbee.model.User;
import com.quizbee.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5500")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public LoginResponse register(@Valid @RequestBody RegisterRequest request) {
        User user = userService.registerUser(request);
        
        // Auto login after registration
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        
        UserDetails userDetails = org.springframework.security.core.userdetails.User
            .withUsername(user.getEmail())
            .password(user.getPassword())
            .authorities("ROLE_" + user.getRole())
            .build();
        
        String token = jwtUtil.generateToken(userDetails);
        
        return new LoginResponse(token, 
            new LoginResponse.UserDTO(user.getId(), user.getName(), user.getEmail(), user.getRole()));
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );
        
        User user = userService.findByEmail(request.getEmail());
        
        UserDetails userDetails = org.springframework.security.core.userdetails.User
            .withUsername(user.getEmail())
            .password(user.getPassword())
            .authorities("ROLE_" + user.getRole())
            .build();
        
        String token = jwtUtil.generateToken(userDetails);
        
        return new LoginResponse(token,
            new LoginResponse.UserDTO(user.getId(), user.getName(), user.getEmail(), user.getRole()));
    }
}