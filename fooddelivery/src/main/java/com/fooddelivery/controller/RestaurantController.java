package com.fooddelivery.controller;

import java.util.List;
import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.service.RestaurantService;

@RestController
@RequestMapping("/restaurant")

public class RestaurantController {
	@Autowired
    private RestaurantService restaurantService;

	@PostMapping("/add")
	public Restaurant addRestaurant(@Valid @RequestBody Restaurant restaurant) {
		
		System.out.println("Restaurant Name = " + restaurant.getRestaurantName());
	    System.out.println("Owner Name = " + restaurant.getOwnerName());
	    System.out.println("Email = " + restaurant.getEmail());
        return restaurantService.saveRestaurant(restaurant);
    }
	@GetMapping("/all")
    public List<Restaurant> getAllRestaurants() {
        return restaurantService.getAllRestaurants();
    }
	@GetMapping("/{id}")
    public Restaurant getRestaurantById(@PathVariable Integer id) {
        return restaurantService.getRestaurantById(id);
    }

    // Delete Restaurant
    @DeleteMapping("/delete/{id}")
    public String deleteRestaurant(@PathVariable Integer id) {
        restaurantService.deleteRestaurant(id);
        return "Restaurant Deleted Successfully";
    }

}
