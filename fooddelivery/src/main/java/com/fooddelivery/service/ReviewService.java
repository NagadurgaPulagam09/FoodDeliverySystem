package com.fooddelivery.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.entity.Review;
import com.fooddelivery.repository.ReviewRepository;

@Service
public class ReviewService {

    @Autowired
    private ReviewRepository reviewRepository;

    // Save Review
    public Review saveReview(Review review) {
        return reviewRepository.save(review);
    }

    // Get Reviews By Restaurant
    public List<Review> getReviews(Restaurant restaurant) {
        return reviewRepository.findByRestaurant(restaurant);
    }

    // Get All Reviews
    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    // Get Review By Id
    public Review getReviewById(Integer id) {
        return reviewRepository.findById(id).orElse(null);
    }

    // Delete Review
    public void deleteReview(Integer id) {
        reviewRepository.deleteById(id);
    }

}