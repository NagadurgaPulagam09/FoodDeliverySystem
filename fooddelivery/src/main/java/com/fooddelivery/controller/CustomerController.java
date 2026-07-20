package com.fooddelivery.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Customer;
import com.fooddelivery.service.CustomerService;
import com.fooddelivery.repository.CustomerRepository;

@RestController
@RequestMapping("/customer")

public class CustomerController {
	
	@Autowired
    private CustomerService customerService;
	@Autowired
	private CustomerRepository customerRepository;

    @PostMapping("/add")
    public Customer addCustomer(@Valid @RequestBody Customer customer) {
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
    
    @PutMapping("/update/{id}")
    public Customer updateCustomer(@PathVariable Integer id,
                                   @RequestBody Customer updatedCustomer) {

        Customer customer = customerRepository.findById(id).orElse(null);

        if (customer == null) {
            return null;
        }

        customer.setCustomerName(updatedCustomer.getCustomerName());
        customer.setPhone(updatedCustomer.getPhone());
        customer.setAddress(updatedCustomer.getAddress());

        return customerRepository.save(customer);
    }

    @DeleteMapping("/delete/{id}")
    public String deleteCustomer(@PathVariable Integer id) {
        customerService.deleteCustomer(id);
        return "Customer Deleted Successfully";
    }
}


