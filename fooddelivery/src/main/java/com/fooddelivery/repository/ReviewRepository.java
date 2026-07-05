package com.fooddelivery.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fooddelivery.entity.Review;

public interface ReviewRepository extends JpaRepository<Review, Integer> {
	

}
