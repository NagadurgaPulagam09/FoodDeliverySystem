package com.fooddelivery.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.repository.RestaurantRepository;

@Service

public class RestaurantService {
	@Autowired
    private RestaurantRepository restaurantRepository;
	public Restaurant saveRestaurant(Restaurant restaurant) {
        return restaurantRepository.save(restaurant);
    }
	public List<Restaurant> getAllRestaurants() {
        return restaurantRepository.findAll();
    }
	
	public Restaurant updateRestaurant(Integer id, Restaurant updatedRestaurant) {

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
	    restaurant.setImageUrl(updatedRestaurant.getImageUrl());
	    restaurant.setIsActive(updatedRestaurant.getIsActive());

	    return restaurantRepository.save(restaurant);
	}
	
	public Restaurant toggleRestaurantStatus(Integer id) {

	    Restaurant restaurant = restaurantRepository.findById(id).orElse(null);

	    if (restaurant == null) {
	        return null;
	    }

	    restaurant.setIsActive(!restaurant.getIsActive());

	    return restaurantRepository.save(restaurant);
	}

    // Get Restaurant By Id
    public Restaurant getRestaurantById(Integer id) {
        Optional<Restaurant> restaurant = restaurantRepository.findById(id);
        return restaurant.orElse(null);
    }
    public void deleteRestaurant(Integer id) {
        restaurantRepository.deleteById(id);
    }
    
    public List<Restaurant> getActiveRestaurants() {
        return restaurantRepository.findByIsActiveTrue();
    }

}
