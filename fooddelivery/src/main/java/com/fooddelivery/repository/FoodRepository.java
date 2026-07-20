package com.fooddelivery.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fooddelivery.entity.Food;

import java.util.List;

public interface FoodRepository extends JpaRepository<Food, Integer> {
	
	List<Food> findByFoodNameContainingIgnoreCase(String foodName);


}
