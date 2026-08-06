package com.fooddelivery.controller;

import java.util.List;


import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.service.RestaurantService;
import com.fooddelivery.repository.RestaurantRepository;

@RestController
@RequestMapping("/restaurant")


public class RestaurantController {
	@Autowired
    private RestaurantService restaurantService;
	
	@Autowired
	private RestaurantRepository restaurantRepository;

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
	
	
	
	@PutMapping("/update/{id}")
	public Restaurant updateRestaurant(@PathVariable Integer id,
	                                   @RequestBody Restaurant updatedRestaurant) {

	    Restaurant restaurant = restaurantRepository.findById(id).orElse(null);

	    if (restaurant == null) {
	        return null;
	    }

	    restaurant.setRestaurantName(updatedRestaurant.getRestaurantName());
	    restaurant.setOwnerName(updatedRestaurant.getOwnerName());
	    restaurant.setEmail(updatedRestaurant.getEmail());
	    restaurant.setPhone(updatedRestaurant.getPhone());
	    restaurant.setAddress(updatedRestaurant.getAddress());
	    restaurant.setCuisineType(updatedRestaurant.getCuisineType());
	    restaurant.setRating(updatedRestaurant.getRating());
	    restaurant.setImageUrl(updatedRestaurant.getImageUrl());
	    restaurant.setIsActive(updatedRestaurant.getIsActive());

	    return restaurantRepository.save(restaurant);
	}
	
	
	
	@GetMapping("/search/{name}")
	public List<Restaurant> searchRestaurant(@PathVariable String name){

	    return restaurantRepository.findByRestaurantNameContainingIgnoreCase(name);

	}

    // Delete Restaurant
    @DeleteMapping("/delete/{id}")
    public String deleteRestaurant(@PathVariable Integer id) {
        restaurantService.deleteRestaurant(id);
        return "Restaurant Deleted Successfully";
    }
    
    @PutMapping("/toggle-status/{id}")
    public Restaurant toggleRestaurantStatus(@PathVariable Integer id) {

        return restaurantService.toggleRestaurantStatus(id);

    }
    
    @GetMapping("/active")
    public List<Restaurant> getActiveRestaurants() {
        return restaurantService.getActiveRestaurants();
    }

}
