package com.fooddelivery.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.fooddelivery.entity.Delivery;
import com.fooddelivery.repository.DeliveryRepository;

@Service
public class DeliveryService {

    @Autowired
    private DeliveryRepository deliveryRepository;

    // Save Delivery
    public Delivery saveDelivery(Delivery delivery) {
        return deliveryRepository.save(delivery);
    }

    // Get All Deliveries
    public List<Delivery> getAllDeliveries() {
        return deliveryRepository.findAll();
    }

    // Get Delivery By ID
    public Delivery getDeliveryById(Integer id) {
        return deliveryRepository.findById(id).orElse(null);
    }

    // Update Delivery Status
    public Delivery updateDeliveryStatus(Integer id, String status) {

        Delivery delivery = deliveryRepository.findById(id).orElse(null);

        if (delivery == null) {
            return null;
        }

        delivery.setDeliveryStatus(status);

        return deliveryRepository.save(delivery);
    }

    // Delete Delivery
    public void deleteDelivery(Integer id) {
        deliveryRepository.deleteById(id);
    }
}


