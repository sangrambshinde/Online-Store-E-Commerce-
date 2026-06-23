// com.jforcetask.jforce.repository.UserRepository.java
package com.jforcetask.jforce.repository;

import com.jforcetask.jforce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    User findByUsername(String username);
    
    User findByEmail(String email);
    
    // Add this method for login - it was missing
    User findByUsernameAndPassword(String username, String password);
}