package com.fakhri.backend.dto;

public class OrderResponse {
    private String orderId;
    private Integer amount;
    private String currency;
    private String status;
    private String key;

    public OrderResponse(String orderId, Integer amount, String currency, String status, String key) {
        this.orderId = orderId;
        this.amount = amount;
        this.currency = currency;
        this.status = status;
        this.key = key;
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String orderId;
        private Integer amount;
        private String currency;
        private String status;
        private String key;

        public Builder orderId(String orderId) {
            this.orderId = orderId;
            return this;
        }

        public Builder amount(Integer amount) {
            this.amount = amount;
            return this;
        }

        public Builder currency(String currency) {
            this.currency = currency;
            return this;
        }

        public Builder status(String status) {
            this.status = status;
            return this;
        }

        public Builder key(String key) {
            this.key = key;
            return this;
        }

        public OrderResponse build() {
            return new OrderResponse(orderId, amount, currency, status, key);
        }
    }

    public String getOrderId() {
        return orderId;
    }

    public Integer getAmount() {
        return amount;
    }

    public String getCurrency() {
        return currency;
    }

    public String getStatus() {
        return status;
    }

    public String getKey() {
        return key;
    }
}
