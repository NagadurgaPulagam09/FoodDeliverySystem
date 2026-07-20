package com.fooddelivery.security;

import com.fooddelivery.entity.Customer;
import com.fooddelivery.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.*;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service

public class CustomUserDetailsService  implements UserDetailsService{
	
	@Autowired
    private CustomerRepository customerRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        Customer customer = customerRepository.findByEmail(email);

        if (customer == null) {
            throw new UsernameNotFoundException("Customer not found");
        }
        
        System.out.println("Role = " + customer.getRole()); 
        return new User(
                customer.getEmail(),
                customer.getPassword(),
                Collections.singleton(
                        new SimpleGrantedAuthority(customer.getRole().name())
                )
        );
    }
}
	


