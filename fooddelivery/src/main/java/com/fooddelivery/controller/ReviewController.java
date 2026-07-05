package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Review;
import com.fooddelivery.service.ReviewService;

@RestController
@RequestMapping("/review")

public class ReviewController {
	
	@Autowired
    private ReviewService reviewService;

    @PostMapping("/add")
    public Review addReview(@RequestBody Review review) {

    	if (review.getCustomer() != null) {
            System.out.println("Customer Id = " + review.getCustomer().getCustomerId());
        } else {
            System.out.println("Customer is NULL");
        }

        if (review.getRestaurant() != null) {
            System.out.println("Restaurant Id = " + review.getRestaurant().getRestaurantId());
        } else {
            System.out.println("Restaurant is NULL");
        }

        System.out.println("Rating = " + review.getRating());
        System.out.println("Comment = " + review.getComment());

        return reviewService.saveReview(review);
    }

    @GetMapping("/all")
    public List<Review> getAllReviews() {
        return reviewService.getAllReviews();
    }

    @GetMapping("/{id}")
    public Review getReviewById(@PathVariable Integer id) {
        return reviewService.getReviewById(id);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteReview(@PathVariable Integer id) {
        reviewService.deleteReview(id);
        return "Review Deleted Successfully";
    }
}


