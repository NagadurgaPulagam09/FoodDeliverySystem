package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Customer;
import com.fooddelivery.service.CustomerService;

@RestController
@RequestMapping("/customer")

public class CustomerController {
	
	@Autowired
    private CustomerService customerService;

    @PostMapping("/add")
    public Customer addCustomer(@RequestBody Customer customer) {
    	System.out.println("Customer Name = " + customer.getCustomerName());
        System.out.println("Email = " + customer.getEmail());
        System.out.println("Phone = " + customer.getPhone());
        System.out.println("Address = " + customer.getAddress());
        System.out.println("Password = " + customer.getPassword());
        return customerService.saveCustomer(customer);
    }

    @GetMapping("/all")
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    @GetMapping("/{id}")
    public Customer getCustomerById(@PathVariable Integer id) {
        return customerService.getCustomerById(id);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteCustomer(@PathVariable Integer id) {
        customerService.deleteCustomer(id);
        return "Customer Deleted Successfully";
    }
}


