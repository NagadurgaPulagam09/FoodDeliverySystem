package com.fooddelivery.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.fooddelivery.entity.Payment;
import com.fooddelivery.service.PaymentService;

@RestController
@RequestMapping("/payment")

public class PaymentController {
	
	@Autowired
    private PaymentService paymentService;

    @PostMapping("/add")
    public Payment addPayment(@RequestBody Payment payment) {

        System.out.println("Order Id = " + payment.getOrder().getOrderId());
        System.out.println("Amount = " + payment.getAmount());
        System.out.println("Payment Method = " + payment.getPaymentMethod());
        System.out.println("Payment Status = " + payment.getPaymentStatus());

        return paymentService.savePayment(payment);
    }

    @GetMapping("/all")
    public List<Payment> getAllPayments() {
        return paymentService.getAllPayments();
    }

    @GetMapping("/{id}")
    public Payment getPaymentById(@PathVariable Integer id) {
        return paymentService.getPaymentById(id);
    }

    @DeleteMapping("/delete/{id}")
    public String deletePayment(@PathVariable Integer id) {
        paymentService.deletePayment(id);
        return "Payment Deleted Successfully";
    }
}


