// com.jforcetask.jforce.repository.OrderItemRepository.java
package com.jforcetask.jforce.repository;

import com.jforcetask.jforce.entity.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
    List<OrderItem> findByOrderId(Long orderId);
}