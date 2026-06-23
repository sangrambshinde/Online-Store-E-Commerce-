package com.jforcetask.jforce.config;
//com.jforcetask.jforce.config.DataLoader.java

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import com.jforcetask.jforce.entity.Product;
import com.jforcetask.jforce.repository.ProductRepository;

@Component
public class DataLoader implements CommandLineRunner {

 @Autowired
 private ProductRepository productRepository;

 @Override
 public void run(String... args) throws Exception {
     if (productRepository.count() == 0) {
         // Electronics
         productRepository.save(new Product(null, "Wireless Bluetooth Headphones", 
             "High-quality wireless headphones with noise cancellation technology. Perfect for music lovers and professionals.",
             2999.0, 4999.0, 
             "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
             "Electronics", true, 40, 4.5, 50));

         productRepository.save(new Product(null, "Smart Fitness Watch", 
             "Track your fitness goals with this advanced smartwatch featuring heart rate monitor, GPS, and sleep tracking.",
             1999.0, 2999.0,
             "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop",
             "Electronics", true, 33, 4.3, 35));

         productRepository.save(new Product(null, "Smartphone 5G", 
             "Latest generation smartphone with 5G connectivity, 108MP camera, and 5000mAh battery.",
             59999.0, null,
             "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&h=500&fit=crop",
             "Electronics", false, 0, 4.8, 15));

         // Clothing
         productRepository.save(new Product(null, "Classic Denim Jacket", 
             "Timeless denim jacket made from premium quality cotton. Perfect for casual outings and everyday wear.",
             1499.0, 2499.0,
             "https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=500&fit=crop",
             "Clothing", true, 40, 4.0, 25));

         productRepository.save(new Product(null, "Premium Cotton T-Shirt", 
             "Comfortable and stylish cotton t-shirt perfect for everyday wear. Available in multiple colors.",
             799.0, 1299.0,
             "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
             "Clothing", true, 38, 4.2, 40));

         // Home & Kitchen
         productRepository.save(new Product(null, "Premium Coffee Maker", 
             "Brew perfect coffee every morning with this professional-grade coffee maker with programmable features.",
             8999.0, 9999.0,
             "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500&h=500&fit=crop",
             "Home & Kitchen", true, 10, 4.6, 20));

         productRepository.save(new Product(null, "LED Desk Lamp", 
             "Modern LED desk lamp with adjustable brightness and color temperature. Eye-caring technology for long work hours.",
             799.0, 1299.0,
             "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&h=500&fit=crop",
             "Home & Kitchen", true, 38, 4.4, 30));

         // Sports
         productRepository.save(new Product(null, "Yoga Mat Premium", 
             "High-density yoga mat with non-slip surface. Perfect for yoga, Pilates, and fitness exercises.",
             999.0, 1499.0,
             "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=500&h=500&fit=crop",
             "Sports", true, 33, 4.2, 40));

         productRepository.save(new Product(null, "Running Shoes Pro", 
             "Professional running shoes with superior cushioning and breathable mesh upper for ultimate comfort.",
             3499.0, 4999.0,
             "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
             "Sports", false, 0, 4.7, 22));

         System.out.println("Demo products loaded successfully!");
     }
 }
}