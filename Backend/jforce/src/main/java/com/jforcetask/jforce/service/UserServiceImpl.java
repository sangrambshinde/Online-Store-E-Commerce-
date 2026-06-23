// com.jforcetask.jforce.service.UserServiceImpl.java
package com.jforcetask.jforce.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.jforcetask.jforce.entity.User;
import com.jforcetask.jforce.repository.UserRepository;

@Service
public class UserServiceImpl {

    @Autowired
    private UserRepository repository;

    public User register(User user) {
        // Check if username already exists
        if (repository.findByUsername(user.getUsername()) != null) {
            throw new RuntimeException("Username already exists!");
        }
        
        // Check if email already exists
        if (repository.findByEmail(user.getEmail()) != null) {
            throw new RuntimeException("Email already registered!");
        }
        
        // Validate password length
        if (user.getPassword() == null || user.getPassword().length() < 6) {
            throw new RuntimeException("Password must be at least 6 characters!");
        }
        
        return repository.save(user);
    }

    public User login(String username, String password) {
        // Validate input
        if (username == null || username.trim().isEmpty()) {
            throw new RuntimeException("Username is required!");
        }
        
        if (password == null || password.trim().isEmpty()) {
            throw new RuntimeException("Password is required!");
        }
        
        // Find user by username and password
        User user = repository.findByUsernameAndPassword(username, password);
        
        if (user == null) {
            throw new RuntimeException("Invalid username or password!");
        }
        
        return user;
    }
}