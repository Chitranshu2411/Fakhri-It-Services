import React, { useState } from 'react';
import { createOrder, verifyPayment } from '../services/paymentService';

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

const RazorpayButton = ({ amount, currency = "INR" }) => {
    const [loading, setLoading] = useState(false);

    const handlePayment = async () => {
        setLoading(true);
        try {
            // 1. Load Razorpay SDK
            const res = await loadRazorpayScript();
            if (!res) {
                alert('Razorpay SDK failed to load. Are you online?');
                return;
            }

            // 2. Create Order on Backend
            // Amount passed to backend should be in paise if backend expects it directly, 
            // or backend can convert. My backend code expects whatever is passed.
            // Razorpay standard is paise. So if component prop amount is 500 (INR), we might need to multiply by 100.
            // Let's assume the prop passed is already correct or handle it here. 
            // Better to handle it: amount * 100.
            const orderData = await createOrder(amount * 100, currency);

            if (!orderData) {
                alert('Server error. Are you online?');
                return;
            }

            // 3. Configure Razorpay Options
            const options = {
                key: orderData.key, // Enter the Key ID generated from the Dashboard
                amount: orderData.amount,
                currency: orderData.currency,
                name: "Fakhri IT Services",
                description: "Test Transaction",
                image: "https://example.com/your_logo", // You can add your logo here
                order_id: orderData.orderId, // This is a unique Order ID generated from the backend
                handler: async function (response) {
                    try {
                        // 4. Verify Payment on Backend
                        const data = {
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                        };
                        const result = await verifyPayment(data);
                        alert(result);
                    } catch (error) {
                        alert("Payment successful, but verification failed on server.");
                    }
                },
                prefill: {
                    name: "User Name", // You can pass user details here
                    email: "user@example.com",
                    contact: "9999999999"
                },
                notes: {
                    address: "Fakhri IT Services Corporate Office"
                },
                theme: {
                    color: "#3399cc"
                }
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error(error);
            alert("Payment initialization failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            onClick={handlePayment}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow-lg transition duration-300 transform hover:scale-105"
        >
            {loading ? 'Processing...' : `Pay ₹${amount}`}
        </button>
    );
};

export default RazorpayButton;
