# Spring Boot Backend for Payment Service

## Prerequisites
- Java 17+
- Maven
- MySQL Database

## Setup
1. Open `src/main/resources/application.properties`.
2. Update Database credentials (`spring.datasource.username`, `spring.datasource.password`).
3. Update Razorpay Keys (`razorpay.key.id`, `razorpay.key.secret`).
4. Update JWT Secret (`jwt.secret`) to a secure random string.

## Running the Application
```bash
mvn spring-boot:run
```
The application will start on `http://localhost:8080`.

## API Endpoints
- **POST /api/auth/login**: Get JWT Token. (Body: `{"username": "user", "password": "password"}`)
- **POST /api/payment/create_order**: Create Razorpay Order. (Requires Auth Header)
- **POST /api/payment/verify_payment**: Verify Payment Signature. (Requires Auth Header)
