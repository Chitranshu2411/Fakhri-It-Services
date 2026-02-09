package com.fakhri.backend.controller;

import com.fakhri.backend.dto.OrderRequest;
import com.fakhri.backend.dto.OrderResponse;
import com.fakhri.backend.dto.PaymentVerificationRequest;
import com.fakhri.backend.service.PaymentService;
import com.razorpay.RazorpayException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payment")
public class PaymentController {

    @Autowired
    private PaymentService paymentService;

    @PostMapping("/create_order")
    public ResponseEntity<?> createOrder(@RequestBody OrderRequest request) {
        try {
            // In real app, get userId from SecurityContext
            // Object principal =
            // SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            // Long userId = ((UserDetailsImpl) principal).getId();
            Long userId = 1L; // Dummy user ID for now

            OrderResponse response = paymentService.createOrder(request, userId);
            return ResponseEntity.ok(response);
        } catch (RazorpayException e) {
            return ResponseEntity.badRequest().body("Error creating order: " + e.getMessage());
        }
    }

    @PostMapping("/verify_payment")
    public ResponseEntity<?> verifyPayment(@RequestBody PaymentVerificationRequest request) {
        boolean isValid = paymentService.verifyPayment(request);
        if (isValid) {
            return ResponseEntity.ok("Payment verified successfully");
        } else {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Payment verification failed");
        }
    }
}
