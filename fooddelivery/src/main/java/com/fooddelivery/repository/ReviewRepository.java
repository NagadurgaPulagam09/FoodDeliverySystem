package com.fooddelivery.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.entity.Review;

public interface ReviewRepository extends JpaRepository<Review,Integer>{

    List<Review> findByRestaurant(Restaurant restaurant);

}