package com.yash.foodiesapi.controller;

import com.yash.foodiesapi.io.UserRequest;
import com.yash.foodiesapi.io.UserResponse;
import com.yash.foodiesapi.service.UserService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@AllArgsConstructor
@RequestMapping("/api")
public class UserController {

    private final UserService userService;
    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse register(@RequestBody UserRequest request) {
        return  userService.registerUser(request);

    }
}
