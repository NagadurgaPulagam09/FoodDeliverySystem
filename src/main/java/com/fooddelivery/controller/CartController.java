package com.fooddelivery.controller;

import java.util.List;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Cart;
import com.fooddelivery.entity.Customer;
import com.fooddelivery.entity.Food;
import com.fooddelivery.repository.CartRepository;
import com.fooddelivery.repository.CustomerRepository;
import com.fooddelivery.repository.FoodRepository;

@RestController
@RequestMapping("/cart")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private FoodRepository foodRepository;

    @PostMapping("/add")
    public Cart addToCart(@RequestParam Integer customerId,
                          @RequestParam Integer foodId,
                          @RequestParam Integer quantity) {

        Customer customer = customerRepository.findById(customerId).orElse(null);
        Food food = foodRepository.findById(foodId).orElse(null);

        if(customer==null || food==null){
            return null;
        }

        Cart existingCart = cartRepository.findByCustomerAndFood(customer, food);

        if(existingCart != null){
            existingCart.setQuantity(existingCart.getQuantity()+quantity);
            return cartRepository.save(existingCart);
        }

        Cart cart = new Cart();
        cart.setCustomer(customer);
        cart.setFood(food);
        cart.setQuantity(quantity);

        return cartRepository.save(cart);
    }
    
    @GetMapping("/all")
    public List<Cart> getAllCarts() {
        return cartRepository.findAll();
    }

    @GetMapping("/{customerId}")
    public List<Cart> viewCart(@PathVariable Integer customerId){

        Customer customer = customerRepository.findById(customerId).orElse(null);

        if(customer==null){
            return List.of();
        }

        return cartRepository.findByCustomer(customer);
    }

    @PutMapping("/increase/{cartId}")
    public Cart increaseQuantity(@PathVariable Integer cartId){

        Cart cart = cartRepository.findById(cartId).orElse(null);

        if(cart==null){
            return null;
        }

        cart.setQuantity(cart.getQuantity()+1);

        return cartRepository.save(cart);
    }

    @PutMapping("/decrease/{cartId}")
    public Cart decreaseQuantity(@PathVariable Integer cartId){

        Cart cart = cartRepository.findById(cartId).orElse(null);

        if(cart==null){
            return null;
        }

        if(cart.getQuantity()>1){

            cart.setQuantity(cart.getQuantity()-1);

            return cartRepository.save(cart);

        }

        cartRepository.delete(cart);

        return null;
    }

    @DeleteMapping("/delete/{cartId}")
    public String deleteCartItem(@PathVariable Integer cartId){

        cartRepository.deleteById(cartId);

        return "Item Removed Successfully";
    }

}