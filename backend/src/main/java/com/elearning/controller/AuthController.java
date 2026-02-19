package com.elearning.controller;

import com.elearning.dto.LoginRequestDTO;
import com.elearning.dto.LoginResponseDTO;
import com.elearning.dto.SignupRequestDTO;
import com.elearning.dto.UserDTO;
import com.elearning.entity.User;
import com.elearning.service.AuthService;
import com.elearning.service.JwtTokenProvider;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class AuthController {
    private final AuthService authService;
    private final JwtTokenProvider jwtTokenProvider;

    @PostMapping("/signup")
    public ResponseEntity<UserDTO> signup(@RequestBody SignupRequestDTO request) {
        try {
            UserDTO userDTO = authService.signup(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(userDTO);
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDTO> login(@RequestBody LoginRequestDTO request) {
        try {
            User user = authService.findByEmail(request.getEmail())
                    .orElseThrow(() -> new RuntimeException("Invalid email or password"));

            if (!authService.verifyPassword(request.getPassword(), user.getPassword())) {
                throw new RuntimeException("Invalid email or password");
            }

            String token = jwtTokenProvider.generateToken(user.getEmail(), user.getRole().name());
            UserDTO userDTO = UserDTO.fromEntity(user);

            LoginResponseDTO response = LoginResponseDTO.builder()
                    .token(token)
                    .user(userDTO)
                    .message("Login successful")
                    .build();

            return ResponseEntity.ok(response);
        } catch (Exception e) {
            throw new RuntimeException(e.getMessage());
        }
    }

    @GetMapping("/user/{id}")
    public ResponseEntity<UserDTO> getUser(@PathVariable Long id) {
        UserDTO userDTO = authService.getUserById(id);
        return ResponseEntity.ok(userDTO);
    }

    @PutMapping("/user/{id}")
    public ResponseEntity<UserDTO> updateUser(@PathVariable Long id, @RequestBody UserDTO userDTO) {
        UserDTO updatedUser = authService.updateUser(id, userDTO);
        return ResponseEntity.ok(updatedUser);
    }
}
