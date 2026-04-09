package com.yash.foodiesapi.service;

import com.yash.foodiesapi.io.CartRequest;
import com.yash.foodiesapi.io.CartResponse;

public interface CartService {

    CartResponse addToCart(CartRequest request);

    CartResponse getCart();

    void clearCart();

    CartResponse removeFromCart(CartRequest cartRequest);
}
