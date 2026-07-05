package com.fooddelivery.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.dto.LoginRequest;
import com.fooddelivery.dto.LoginResponse;

@RestController
@RequestMapping("/auth")

public class AuthController {
	
	@PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        // JWT generation will be added later
        return new LoginResponse(
                "DUMMY_TOKEN_123456",
                "Login Successful"
        );
    }

}
