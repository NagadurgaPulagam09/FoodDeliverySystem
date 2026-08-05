package com.fooddelivery.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fooddelivery.service.UserService;

@RestController

public class UserController {
	@Autowired
    private UserService userService;

    @GetMapping("/user")
    public String test() {
        return "User Controller Working";
    }

}
