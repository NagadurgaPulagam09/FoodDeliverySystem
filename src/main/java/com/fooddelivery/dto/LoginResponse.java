package com.fooddelivery.dto;

public class LoginResponse {

    private String token;
    private String message;
    private Integer customerId;
    private String role;

    public LoginResponse() {
    }

    public LoginResponse(String token, String message, Integer customerId, String role) {
        this.token = token;
        this.message = message;
        this.customerId = customerId;
        this.role = role;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public Integer getCustomerId() {
        return customerId;
    }

    public void setCustomerId(Integer customerId) {
        this.customerId = customerId;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}