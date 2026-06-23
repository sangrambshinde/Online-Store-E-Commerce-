package com.jforcetask.jforce.dto.CartDTO;

import com.jforcetask.jforce.entity.Product;

public class CartDTO {
 private Long id;
 private Long userId;
 private Long productId;
 private Integer quantity;
 private Double price;
 private Product product;

 // Getters and Setters
 public Long getId() { return id; }
 public void setId(Long id) { this.id = id; }
 
 public Long getUserId() { return userId; }
 public void setUserId(Long userId) { this.userId = userId; }
 
 public Long getProductId() { return productId; }
 public void setProductId(Long productId) { this.productId = productId; }
 
 public Integer getQuantity() { return quantity; }
 public void setQuantity(Integer quantity) { this.quantity = quantity; }
 
 public Double getPrice() { return price; }
 public void setPrice(Double price) { this.price = price; }
 
 public Product getProduct() { return product; }
 public void setProduct(Product product) { this.product = product; }
}
