package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Delivery;
import com.fooddelivery.service.DeliveryService;

@RestController
@RequestMapping("/delivery")
public class DeliveryController {

    @Autowired
    private DeliveryService deliveryService;

    @PostMapping("/add")
    public Delivery addDelivery(@RequestBody Delivery delivery) {
        return deliveryService.saveDelivery(delivery);
    }

    @GetMapping("/all")
    public List<Delivery> getAllDeliveries() {
        return deliveryService.getAllDeliveries();
    }

    @GetMapping("/{id}")
    public Delivery getDeliveryById(@PathVariable Integer id) {
        return deliveryService.getDeliveryById(id);
    }

    @PutMapping("/status/{id}")
    public Delivery updateDeliveryStatus(
            @PathVariable Integer id,
            @RequestParam String status) {

        return deliveryService.updateDeliveryStatus(id, status);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteDelivery(@PathVariable Integer id) {

        deliveryService.deleteDelivery(id);

        return "Delivery Deleted Successfully";
    }
}


