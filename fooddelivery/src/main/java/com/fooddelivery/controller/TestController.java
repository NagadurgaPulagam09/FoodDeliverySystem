package com.fooddelivery.controller;

import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController

public class TestController {
	
	@GetMapping("/whoami")
    public String whoAmI(Authentication authentication) {

        if (authentication == null) {
            return "No Authentication";
        }

        return "User = " + authentication.getName()
                + " | Authorities = "
                + authentication.getAuthorities()
                        .stream()
                        .map(a -> a.getAuthority())
                        .collect(Collectors.joining(", "));
    }
}


