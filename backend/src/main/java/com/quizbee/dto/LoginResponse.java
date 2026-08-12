package com.quizbee.dto;

public class LoginResponse {
    private String token;
    private UserDTO user;

    public LoginResponse(String token, UserDTO user) {
        this.token = token;
        this.user = user;
    }

    public static class UserDTO {
        private String id;
        private String name;
        private String email;
        private String role;

        public UserDTO(String id, String name, String email, String role) {
            this.id = id;
            this.name = name;
            this.email = email;
            this.role = role;
        }

        // Getters
        public String getId() { return id; }
        public String getName() { return name; }
        public String getEmail() { return email; }
        public String getRole() { return role; }
    }

    // Getters
    public String getToken() { return token; }
    public UserDTO getUser() { return user; }
}