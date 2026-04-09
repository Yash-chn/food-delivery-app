package com.yash.foodiesapi.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.yash.foodiesapi.io.FoodRequest;
import com.yash.foodiesapi.io.FoodResponse;
import com.yash.foodiesapi.service.FoodService;
import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173") // Ye line Controller class ke upar lagao
@RestController
@RequestMapping("/api/foods")
@AllArgsConstructor
public class FoodController {

    private final FoodService foodService;

    // React se aane wale Multipart data ko receive karne ke liye
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public FoodResponse addFood(@RequestParam("food") String foodJson,
                                @RequestParam("file") MultipartFile file) throws Exception {

        // JSON String ko FoodRequest object mein convert karna
        ObjectMapper objectMapper = new ObjectMapper();
        FoodRequest request = objectMapper.readValue(foodJson, FoodRequest.class);

        return foodService.addFood(request, file);
    }

    @GetMapping
    public List<FoodResponse> getAllFoods() {
        return foodService.readFoods();
    }

    // ✅ GET BY ID (details page ke liye)
    @GetMapping("/{id}")
    public FoodResponse getFoodById(@PathVariable String id) {
        return foodService.readFood(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteFood(@PathVariable String id) {
        foodService.deleteFood(id);
    }
}