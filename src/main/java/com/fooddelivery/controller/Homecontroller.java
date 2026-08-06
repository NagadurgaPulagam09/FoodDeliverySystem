package com.fooddelivery.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController

public class Homecontroller {
	
	@GetMapping("/")
    public String home() {
        return "Food Delivery System Backend is Running Successfully 🚀";
    }

}
