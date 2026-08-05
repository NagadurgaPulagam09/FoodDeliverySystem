package com.fooddelivery.dto;

public class DashboardResponse {
	
	private long customers;
    private long restaurants;
    private long foods;
    private long orders;
    private double revenue;

    public DashboardResponse() {
    }

    public DashboardResponse(long customers, long restaurants,
                             long foods, long orders, double revenue) {
        this.customers = customers;
        this.restaurants = restaurants;
        this.foods = foods;
        this.orders = orders;
        this.revenue = revenue;
    }

    public long getCustomers() {
        return customers;
    }

    public void setCustomers(long customers) {
        this.customers = customers;
    }

    public long getRestaurants() {
        return restaurants;
    }

    public void setRestaurants(long restaurants) {
        this.restaurants = restaurants;
    }

    public long getFoods() {
        return foods;
    }

    public void setFoods(long foods) {
        this.foods = foods;
    }

    public long getOrders() {
        return orders;
    }

    public void setOrders(long orders) {
        this.orders = orders;
    }

    public double getRevenue() {
        return revenue;
    }

    public void setRevenue(double revenue) {
        this.revenue = revenue;
    }
}


