// com.jforcetask.jforce.controller.CartController.java
package com.jforcetask.jforce.controller;

import java.util.ArrayList;
import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.jforcetask.jforce.entity.Cart;
import com.jforcetask.jforce.entity.Product;
import com.jforcetask.jforce.repository.CartRepository;
import com.jforcetask.jforce.repository.ProductRepository;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin("*")
public class CartController {

    @Autowired
    private CartRepository cartRepository;

    @Autowired
    private ProductRepository productRepository;

    @GetMapping("/{userId}")
    public List<Cart> getCartByUserId(@PathVariable Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        for (Cart item : cartItems) {
            Product product = productRepository.findById(item.getProductId()).orElse(null);
            item.setProduct(product);
            if (product != null) {
                item.setPrice(product.getPrice());
            }
        }
        return cartItems;
    }

    @PostMapping("/add")
    public Cart addToCart(@RequestBody Cart cart) {
        Cart existing = cartRepository.findByUserIdAndProductId(cart.getUserId(), cart.getProductId());
        if (existing != null) {
            existing.setQuantity(existing.getQuantity() + cart.getQuantity());
            return cartRepository.save(existing);
        }
        return cartRepository.save(cart);
    }

    @PutMapping("/update/{id}")
    public Cart updateCartItem(@PathVariable Long id, @RequestBody Cart cart) {
        cart.setId(id);
        return cartRepository.save(cart);
    }

    @DeleteMapping("/remove/{userId}/{productId}")
    public void removeFromCart(@PathVariable Long userId, @PathVariable Long productId) {
        cartRepository.deleteByUserIdAndProductId(userId, productId);
    }

    @DeleteMapping("/clear/{userId}")
    public void clearCart(@PathVariable Long userId) {
        List<Cart> cartItems = cartRepository.findByUserId(userId);
        cartRepository.deleteAll(cartItems);
    }
}