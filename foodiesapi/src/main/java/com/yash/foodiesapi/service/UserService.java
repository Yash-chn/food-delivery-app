package com.yash.foodiesapi.service;

import com.yash.foodiesapi.io.UserRequest;
import com.yash.foodiesapi.io.UserResponse;

public interface UserService {


   UserResponse registerUser(UserRequest request);

   String findByUserId();
}
