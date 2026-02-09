package com.fakhri.backend.service;

import com.fakhri.backend.dto.OrderRequest;
import com.fakhri.backend.dto.OrderResponse;
import com.fakhri.backend.dto.PaymentVerificationRequest;
import com.fakhri.backend.model.PaymentOrder;
import com.fakhri.backend.repository.PaymentRepository;
import com.razorpay.Order;
import com.razorpay.RazorpayClient;
import com.razorpay.RazorpayException;
import com.razorpay.Utils;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PaymentService {

    @Value("${razorpay.key.id}")
    private String keyId;

    @Value("${razorpay.key.secret}")
    private String keySecret;

    @Autowired
    private PaymentRepository paymentRepository;

    private RazorpayClient getClient() throws RazorpayException {
        return new RazorpayClient(keyId, keySecret);
    }

    @Transactional
    public OrderResponse createOrder(OrderRequest request, Long userId) throws RazorpayException {
        RazorpayClient client = getClient();

        JSONObject orderRequest = new JSONObject();
        orderRequest.put("amount", request.getAmount()); // amount in the smallest currency unit
        orderRequest.put("currency", request.getCurrency());
        orderRequest.put("receipt", "txn_" + System.currentTimeMillis());
        orderRequest.put("payment_capture", 1); // Auto capture

        Order razorpayOrder = client.orders.create(orderRequest);

        // Save to DB
        PaymentOrder paymentOrder = new PaymentOrder();
        paymentOrder.setRazorpayOrderId(razorpayOrder.get("id"));
        paymentOrder.setAmount(request.getAmount());
        paymentOrder.setCurrency(request.getCurrency());
        paymentOrder.setUserId(userId);
        paymentOrder.setStatus("CREATED");
        paymentRepository.save(paymentOrder);

        return OrderResponse.builder()
                .orderId(razorpayOrder.get("id"))
                .amount(request.getAmount())
                .currency(request.getCurrency())
                .status("CREATED")
                .key(keyId)
                .build();
    }

    @Transactional
    public boolean verifyPayment(PaymentVerificationRequest request) {
        try {
            String signature = request.getRazorpaySignature();
            String payload = request.getRazorpayOrderId() + "|" + request.getRazorpayPaymentId();

            boolean isValid = Utils.verifyWebhookSignature(payload, signature, keySecret);

            // Note: Utils.verifyWebhookSignature is for webhooks.
            // For standard checkout verification, the library also provides a way, or
            // manual HmacSHA256.
            // Razorpay Java SDK's Utils.verifyPaymentSignature is what we want usually,
            // let's allow it to be checked against documentation.
            // Actually, `Utils.verifyPaymentSignature` takes a JSONObject with
            // "razorpay_order_id", "razorpay_payment_id", "razorpay_signature".

            JSONObject options = new JSONObject();
            options.put("razorpay_order_id", request.getRazorpayOrderId());
            options.put("razorpay_payment_id", request.getRazorpayPaymentId());
            options.put("razorpay_signature", request.getRazorpaySignature());

            boolean isSignatureValid = Utils.verifyPaymentSignature(options, keySecret);

            if (isSignatureValid) {
                PaymentOrder order = paymentRepository.findByRazorpayOrderId(request.getRazorpayOrderId())
                        .orElseThrow(() -> new RuntimeException("Order not found"));

                order.setRazorpayPaymentId(request.getRazorpayPaymentId());
                order.setPaymentSignature(request.getRazorpaySignature());
                order.setStatus("PAID");
                paymentRepository.save(order);
                return true;
            }
            return false;

        } catch (RazorpayException e) {
            e.printStackTrace();
            return false;
        }
    }
}
