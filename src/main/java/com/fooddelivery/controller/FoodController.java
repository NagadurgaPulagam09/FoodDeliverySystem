package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Food;
import com.fooddelivery.repository.FoodRepository;
import com.fooddelivery.repository.RestaurantRepository;
import com.fooddelivery.entity.Restaurant;

@RestController
@RequestMapping("/food")

public class FoodController {
	
	@Autowired
    private FoodRepository foodRepository;
	
	@Autowired
	private RestaurantRepository restaurantRepository;

    // Add Food
	@PostMapping("/add/{restaurantId}")
	public Food addFood(@PathVariable Integer restaurantId,
	                    @RequestBody Food food) {

	    Restaurant restaurant = restaurantRepository.findById(restaurantId).orElse(null);

	    if (restaurant == null) {
	        return null;
	    }

	    food.setRestaurant(restaurant);

	    return foodRepository.save(food);
	}

    // Get All Foods
    @GetMapping("/all")
    public List<Food> getAllFoods() {
        return foodRepository.findAll();
    }
    
    @GetMapping("/search/{foodName}")
    public List<Food> searchFood(@PathVariable String foodName) {

        return foodRepository.findByFoodNameContainingIgnoreCase(foodName);

    }

    // Get Food by ID
    
    
    @GetMapping("/{id}")
    public Food getFoodById(@PathVariable Integer id) {
        return foodRepository.findById(id).orElse(null);
    }
    
    @PutMapping("/update/{id}")
    public Food updateFood(@PathVariable Integer id,
                           @RequestBody Food updatedFood) {

        Food food = foodRepository.findById(id).orElse(null);

        if (food == null) {
            return null;
        }

        food.setFoodName(updatedFood.getFoodName());
        food.setPrice(updatedFood.getPrice());
        food.setCategory(updatedFood.getCategory());

        return foodRepository.save(food);
    }

    // Delete Food
    @DeleteMapping("/delete/{id}")
    public String deleteFood(@PathVariable Integer id) {
        foodRepository.deleteById(id);
        return "Food Deleted Successfully";
    }
}


