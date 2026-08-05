package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Cart;
import com.fooddelivery.entity.Customer;
import com.fooddelivery.entity.Order;
import com.fooddelivery.entity.Restaurant;
import com.fooddelivery.repository.CartRepository;
import com.fooddelivery.repository.CustomerRepository;
import com.fooddelivery.service.OrderService;

@RestController
@RequestMapping("/order")
public class OrderController {

    @Autowired
    private OrderService orderService;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private CartRepository cartRepository;

    // -------------------- Place Order --------------------

    @PostMapping("/place/{customerId}")
    public Order placeOrder(@PathVariable Integer customerId) {

        Customer customer = customerRepository.findById(customerId).orElse(null);

        if (customer == null) {
            return null;
        }

        List<Cart> cartItems = cartRepository.findByCustomer(customer);

        if (cartItems.isEmpty()) {
            return null;
        }

        double totalAmount = 0;

        Restaurant restaurant = cartItems.get(0)
                .getFood()
                .getRestaurant();

        for (Cart cart : cartItems) {

            // Optional validation:
            // Ensure all cart items belong to the same restaurant
            if (!cart.getFood().getRestaurant()
                    .getRestaurantId()
                    .equals(restaurant.getRestaurantId())) {

                return null;
            }

            totalAmount += cart.getFood().getPrice()
                    * cart.getQuantity();
        }

        Order order = new Order();

        order.setCustomer(customer);
        order.setRestaurant(restaurant);
        order.setTotalAmount(totalAmount);
        order.setOrderStatus("PLACED");

        Order savedOrder = orderService.saveOrder(order);

        // Clear cart after successful order placement
        cartRepository.deleteByCustomer(customer);

        return savedOrder;
    }

    // -------------------- Existing APIs --------------------

    @PostMapping("/add")
    public Order addOrder(@RequestBody Order order) {
        return orderService.saveOrder(order);
    }

    @GetMapping("/all")
    public List<Order> getAllOrders() {

        System.out.println("Inside getAllOrders()");

        return orderService.getAllOrders();
    }

    @GetMapping("/id/{id}")
    public Order getOrderById(@PathVariable Integer id) {
        return orderService.getOrderById(id);
    }
    
    @GetMapping("/customer/{customerId}")
    public List<Order> getOrdersByCustomer(@PathVariable Integer customerId) {

        Customer customer = customerRepository.findById(customerId).orElse(null);

        if (customer == null) {
            return List.of();
        }

        return orderService.getOrdersByCustomer(customer);
    }
    
    @PutMapping("/status/{id}")
    public Order updateOrderStatus(@PathVariable Integer id,
                                   @RequestParam String status) {

        Order order = orderService.getOrderById(id);

        if (order == null) {
            return null;
        }

        order.setOrderStatus(status);

        return orderService.saveOrder(order);
    }
    
    @DeleteMapping("/delete/{id}")
    public String deleteOrder(@PathVariable Integer id) {
        orderService.deleteOrder(id);
        return "Order Deleted Successfully";
    }
    @PutMapping("/cancel/{id}")
    public Order cancelOrder(@PathVariable Integer id) {

        return orderService.cancelOrder(id);

    }
}

