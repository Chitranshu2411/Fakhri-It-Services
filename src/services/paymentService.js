const API_URL = "http://localhost:8080/api/payment";

export const createOrder = async (amount, currency = "INR") => {
    try {
        const token = localStorage.getItem("token"); // Assuming JWT is stored here
        const response = await fetch(`${API_URL}/create_order`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify({ amount, currency })
        });

        if (!response.ok) {
            throw new Error("Failed to create order");
        }
        return await response.json();
    } catch (error) {
        console.error("Error creating order:", error);
        throw error;
    }
};

export const verifyPayment = async (verificationData) => {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_URL}/verify_payment`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(verificationData)
        });

        if (!response.ok) {
            throw new Error("Payment verification failed");
        }
        return await response.text();
    } catch (error) {
        console.error("Error verifying payment:", error);
        throw error;
    }
};
