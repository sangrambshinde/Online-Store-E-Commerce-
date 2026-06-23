// com.jforcetask.jforce.repository.ProductRepository.java
package com.jforcetask.jforce.repository;

import com.jforcetask.jforce.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    
    List<Product> findByCategory(String category);
    
    List<Product> findByIsOnSaleTrue();
    
    List<Product> findByNameContainingIgnoreCase(String name);
    
    // Add this if you need to search by description too
    List<Product> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String name, String description);
}