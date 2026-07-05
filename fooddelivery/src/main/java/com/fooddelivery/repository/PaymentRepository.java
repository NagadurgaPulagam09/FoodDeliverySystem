package com.fooddelivery.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fooddelivery.entity.Payment;

public interface PaymentRepository extends JpaRepository<Payment, Integer> {

}
