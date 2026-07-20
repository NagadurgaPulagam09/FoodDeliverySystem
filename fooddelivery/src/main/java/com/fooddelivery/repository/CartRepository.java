package com.fooddelivery.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.stereotype.Repository;

import com.fooddelivery.entity.Cart;
import com.fooddelivery.entity.Customer;

import jakarta.transaction.Transactional;

import com.fooddelivery.entity.Food;

@Repository
public interface CartRepository extends JpaRepository<Cart, Integer> {

    // Get all cart items of a customer
    List<Cart> findByCustomer(Customer customer);
    Cart findByCustomerAndFood(Customer customer, Food food);

    // Delete all cart items after placing order
    @Transactional
    @Modifying
    void deleteByCustomer(Customer customer);
}