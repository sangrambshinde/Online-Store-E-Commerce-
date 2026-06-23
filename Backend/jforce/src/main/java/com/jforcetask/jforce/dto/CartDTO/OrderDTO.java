package com.jforcetask.jforce.dto.CartDTO;

import com.jforcetask.jforce.entity.OrderItem;
import java.time.LocalDateTime;
import java.util.List;

public class OrderDTO {
 private Long id;
 private Long userId;
 private Double totalAmount;
 private String status;
 private LocalDateTime orderDate;
 private String shippingAddress;
 private String paymentMethod;
 private List<OrderItem> orderItems;

 // Getters and Setters
 public Long getId() { return id; }
 public void setId(Long id) { this.id = id; }
 
 public Long getUserId() { return userId; }
 public void setUserId(Long userId) { this.userId = userId; }
 
 public Double getTotalAmount() { return totalAmount; }
 public void setTotalAmount(Double totalAmount) { this.totalAmount = totalAmount; }
 
 public String getStatus() { return status; }
 public void setStatus(String status) { this.status = status; }
 
 public LocalDateTime getOrderDate() { return orderDate; }
 public void setOrderDate(LocalDateTime orderDate) { this.orderDate = orderDate; }
 
 public String getShippingAddress() { return shippingAddress; }
 public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }
 
 public String getPaymentMethod() { return paymentMethod; }
 public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
 
 public List<OrderItem> getOrderItems() { return orderItems; }
 public void setOrderItems(List<OrderItem> orderItems) { this.orderItems = orderItems; }
}
