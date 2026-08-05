package com.fooddelivery.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fooddelivery.entity.Delivery;

public interface DeliveryRepository extends JpaRepository<Delivery, Integer> {

}
