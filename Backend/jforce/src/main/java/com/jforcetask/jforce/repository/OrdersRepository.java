// com.jforcetask.jforce.repository.OrdersRepository.java
package com.jforcetask.jforce.repository;

import com.jforcetask.jforce.entity.Orders;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface OrdersRepository extends JpaRepository<Orders, Long> {
    List<Orders> findByUserIdOrderByOrderDateDesc(Long userId);
}