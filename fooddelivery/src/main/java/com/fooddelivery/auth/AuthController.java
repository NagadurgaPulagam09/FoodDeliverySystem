package com.fooddelivery.auth;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.dto.LoginRequest;
import com.fooddelivery.dto.LoginResponse;
import com.fooddelivery.entity.Customer;
import com.fooddelivery.jwt.JwtUtil;
import com.fooddelivery.repository.CustomerRepository;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public LoginResponse login(@RequestBody LoginRequest request) {

        System.out.println("Login email received: [" + request.getEmail() + "]");

        Customer customer =
                customerRepository.findByEmail(request.getEmail());

        if (customer == null) {
            System.out.println("CUSTOMER NOT FOUND");
            return new LoginResponse(
                    null,
                    "Customer not found",
                    null,
                    null
            );
        }

        System.out.println("Customer found: " + customer.getEmail());

        if (!passwordEncoder.matches(
                request.getPassword(),
                customer.getPassword())) {

            return new LoginResponse(
                    null,
                    "Invalid Password",
                    null,
                    null
            );
        }

        String token =
                jwtUtil.generateToken(customer.getEmail());

        return new LoginResponse(
                token,
                "Login Successful",
                customer.getCustomerId(),
                customer.getRole().name()
        );
    }
}