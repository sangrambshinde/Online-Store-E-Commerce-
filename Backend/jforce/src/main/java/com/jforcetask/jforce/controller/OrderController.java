package com.jforcetask.jforce.controller;

import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.jforcetask.jforce.entity.Cart;
import com.jforcetask.jforce.entity.OrderItem;
import com.jforcetask.jforce.entity.Orders;
import com.jforcetask.jforce.entity.Product;
import com.jforcetask.jforce.repository.CartRepository;
import com.jforcetask.jforce.repository.OrderItemRepository;
import com.jforcetask.jforce.repository.OrdersRepository;
import com.jforcetask.jforce.repository.ProductRepository;

@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class OrderController {

 @Autowired
 private OrdersRepository ordersRepository;

 @Autowired
 private OrderItemRepository orderItemRepository;

 @Autowired
 private CartRepository cartRepository;

 @Autowired
 private ProductRepository productRepository;

 @GetMapping("/{userId}")
 public List<Orders> getOrdersByUserId(@PathVariable Long userId) {
     List<Orders> orders = ordersRepository.findByUserIdOrderByOrderDateDesc(userId);
     for (Orders order : orders) {
         List<OrderItem> items = orderItemRepository.findByOrderId(order.getId());
         for (OrderItem item : items) {
             Product product = productRepository.findById(item.getProductId()).orElse(null);
             item.setProduct(product);
         }
         order.setOrderItems(items);
     }
     return orders;
 }

 @PostMapping("/create")
 public Orders createOrder(@RequestBody Orders order) {
     // Calculate total
     double total = 0;
     List<OrderItem> items = order.getOrderItems();
     for (OrderItem item : items) {
         Product product = productRepository.findById(item.getProductId()).orElse(null);
         if (product != null) {
             item.setPrice(product.getPrice());
             total += product.getPrice() * item.getQuantity();
             item.setOrderId(order.getId());
         }
     }
     order.setTotalAmount(total);
     order.setStatus("Pending");
     
     Orders savedOrder = ordersRepository.save(order);
     
     // Save order items
     for (OrderItem item : items) {
         item.setOrderId(savedOrder.getId());
         orderItemRepository.save(item);
     }
     
     // Clear cart
     cartRepository.deleteByUserIdAndProductId(order.getUserId(), null);
     
     return savedOrder;
 }

 @PutMapping("/update-status/{id}")
 public Orders updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
     Orders order = ordersRepository.findById(id).orElse(null);
     if (order != null) {
         order.setStatus(status);
         return ordersRepository.save(order);
     }
     return null;
 }
}
