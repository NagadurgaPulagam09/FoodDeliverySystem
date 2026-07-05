package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Order;
import com.fooddelivery.service.OrderService;

@RestController
@RequestMapping("/order")

public class OrderController {
	
	@Autowired
    private OrderService orderService;

    @PostMapping("/add")
    public Order addOrder(@RequestBody Order order) {

        System.out.println("Customer Id = " + order.getCustomer().getCustomerId());
        System.out.println("Restaurant Id = " + order.getRestaurant().getRestaurantId());
        System.out.println("Total Amount = " + order.getTotalAmount());
        System.out.println("Order Status = " + order.getOrderStatus());

        return orderService.saveOrder(order);
    }

    @GetMapping("/all")
    public List<Order> getAllOrders() {
        return orderService.getAllOrders();
    }

    @GetMapping("/{id}")
    public Order getOrderById(@PathVariable Integer id) {
        return orderService.getOrderById(id);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteOrder(@PathVariable Integer id) {
        orderService.deleteOrder(id);
        return "Order Deleted Successfully";
    }
}


