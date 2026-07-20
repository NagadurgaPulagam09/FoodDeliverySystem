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

        Customer customer = customerRepository.findByEmail(request.getEmail());
        
        
        System.out.println("Email: " + request.getEmail());
        System.out.println("Entered Password: " + request.getPassword());
        System.out.println("DB Password: " + customer.getPassword());
        System.out.println("Password Match: " +
                passwordEncoder.matches(request.getPassword(), customer.getPassword()));
        System.out.println("Role: " + customer.getRole());
        System.out.println("Entered Password: " + request.getPassword());
        System.out.println("Password Match: " + passwordEncoder.matches(request.getPassword(), customer.getPassword()));

        

        if (!passwordEncoder.matches(request.getPassword(), customer.getPassword())) {
            return new LoginResponse(null, "Invalid Password", null,null);
        }

        String token = jwtUtil.generateToken(customer.getEmail());

        return new LoginResponse(
                token,
                "Login Successful",
                customer.getCustomerId(),
                customer.getRole().name()
        );
    }
}