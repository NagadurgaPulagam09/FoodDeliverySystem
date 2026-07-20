package com.fooddelivery.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fooddelivery.dto.DashboardResponse;
import com.fooddelivery.repository.CustomerRepository;
import com.fooddelivery.repository.FoodRepository;
import com.fooddelivery.repository.OrderRepository;
import com.fooddelivery.repository.RestaurantRepository;

@RestController
public class DashboardController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private RestaurantRepository restaurantRepository;

    @Autowired
    private FoodRepository foodRepository;

    @Autowired
    private OrderRepository orderRepository;

    @GetMapping("/dashboard")
    public DashboardResponse dashboard() {

        DashboardResponse response = new DashboardResponse();

        response.setCustomers(customerRepository.count());
        response.setRestaurants(restaurantRepository.count());
        response.setFoods(foodRepository.count());
        response.setOrders(orderRepository.count());

        double revenue = orderRepository.findAll()
                .stream()
                .mapToDouble(order -> order.getTotalAmount())
                .sum();

        response.setRevenue(revenue);

        return response;
    }

}