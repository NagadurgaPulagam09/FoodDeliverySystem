package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.entity.Review;
import com.fooddelivery.repository.RestaurantRepository;
import com.fooddelivery.repository.ReviewRepository;
import com.fooddelivery.service.ReviewService;

@RestController
@RequestMapping("/review")
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    // -------------------- Add Review --------------------

    @PostMapping("/add")
    public Review addReview(@RequestBody Review review) {

        Review savedReview = reviewService.saveReview(review);

        Restaurant restaurant = savedReview.getRestaurant();

        List<Review> reviews = reviewRepository.findByRestaurant(restaurant);

        double average = reviews.stream()
                .mapToDouble(Review::getRating)
                .average()
                .orElse(0);

        restaurant.setRating(average);

        restaurantRepository.save(restaurant);

        return savedReview;
    }

    
    

    // -------------------- Get All Reviews --------------------

    @GetMapping("/all")
    public List<Review> getAllReviews() {
        return reviewService.getAllReviews();
    }

    // -------------------- Get Review By Id --------------------

    @GetMapping("/{id}")
    public Review getReviewById(@PathVariable Integer id) {
        return reviewService.getReviewById(id);
    }

    // -------------------- Get Reviews By Restaurant --------------------

    @GetMapping("/restaurant/{restaurantId}")
    public List<Review> getReviewsByRestaurant(@PathVariable Integer restaurantId) {

        Restaurant restaurant = restaurantRepository.findById(restaurantId).orElse(null);

        if (restaurant == null) {
            return List.of();
        }

        return reviewRepository.findByRestaurant(restaurant);
    }

    // -------------------- Delete Review --------------------

    @DeleteMapping("/delete/{id}")
    public String deleteReview(@PathVariable Integer id) {

        reviewService.deleteReview(id);

        return "Review Deleted Successfully";
    }

}