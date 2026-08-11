# Food Delivery System - Backend

A full-stack food delivery application backend developed using Java and Spring Boot. The application provides REST APIs for customers, restaurants, food items, carts, orders, payments, deliveries and reviews.

## Features

- Customer registration and login
- JWT-based authentication
- Restaurant management
- Food management
- Menu management
- Shopping cart management
- Order placement and order history
- Payment management
- Delivery management
- Restaurant reviews and ratings
- MySQL database integration
- RESTful APIs
- Spring Data JPA / Hibernate

## Technologies

- Java 21
- Spring Boot
- Spring Security
- JWT
- Spring Data JPA
- Hibernate
- MySQL
- Maven
- REST APIs
- Apache Tomcat

## Project Architecture

Frontend (React)
        |
        | Axios / REST API
        ↓
Spring Boot Backend
        |
        ├── Controllers
        ├── Services
        ├── Repositories
        ├── JWT Security
        └── Entities
        |
        ↓
MySQL Database

## Main API Modules

| Module | Endpoint |
|---|---|
| Authentication | `/auth/**` |
| Restaurants | `/restaurant/**` |
| Food | `/food/**` |
| Menu | `/menu/**` |
| Customers | `/customer/**` |
| Cart | `/cart/**` |
| Orders | `/order/**` |
| Payments | `/payment/**` |
| Delivery | `/delivery/**` |
| Reviews | `/review/**` |

## Running the Backend

### 1. Clone the repository

```bash
git clone https://github.com/NagadurgaPulagam09/FoodDeliverySystem.git