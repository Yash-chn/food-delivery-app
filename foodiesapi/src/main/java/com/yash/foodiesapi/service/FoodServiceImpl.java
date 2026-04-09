package com.yash.foodiesapi.service;

import com.cloudinary.Cloudinary;
import com.yash.foodiesapi.entity.FoodEntity;
import com.yash.foodiesapi.io.FoodRequest;
import com.yash.foodiesapi.io.FoodResponse;
import com.yash.foodiesapi.repository.FoodRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class FoodServiceImpl implements FoodService {

    private final Cloudinary cloudinary;
    private final FoodRepository foodRepository;

    public FoodServiceImpl(Cloudinary cloudinary, FoodRepository foodRepository) {
        this.cloudinary = cloudinary;
        this.foodRepository = foodRepository;
    }

    @Override
    public String uploadFile(MultipartFile file) {

        if (file == null || file.isEmpty()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "File must not be empty"
            );
        }

        try {
            String originalFilename = file.getOriginalFilename();
            String extension = "";

            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }

            String publicId = "food_" + UUID.randomUUID() + extension;

            @SuppressWarnings("unchecked")
            Map<String, Object> uploadResult =
                    (Map<String, Object>) cloudinary.uploader().upload(
                            file.getBytes(),
                            Map.of(
                                    "folder", "foodies-foods",
                                    "public_id", publicId
                            )
                    );

            return uploadResult.get("secure_url").toString();

        } catch (IOException e) {
            throw new ResponseStatusException(
                    HttpStatus.INTERNAL_SERVER_ERROR,
                    "Image upload failed"
            );
        }
    }

    @Override
    public FoodResponse addFood(FoodRequest request, MultipartFile file) {

        FoodEntity foodEntity = convertToEntity(request);
        String imageUrl = uploadFile(file);

        foodEntity.setImageUrl(imageUrl);
        foodEntity = foodRepository.save(foodEntity);

        return convertToResponse(foodEntity);
    }

    @Override
    public List<FoodResponse> readFoods() {
        List<FoodEntity> databaseEntries = foodRepository.findAll();
        return databaseEntries.stream().map(object -> convertToResponse(object)).collect(Collectors.toList());
    }

    @Override
    public FoodResponse readFood(String id) {
        FoodEntity existingFood = foodRepository.findById(id).orElseThrow(() -> new RuntimeException("Food not found for the id:"+id));
        return convertToResponse(existingFood);
    }

    @Override
    public boolean deleteFile(String publicId) {

        try {
            Map result = cloudinary.uploader().destroy(publicId, Map.of());
            return "ok".equals(result.get("result"));
        } catch (Exception e) {
            throw new RuntimeException("Failed to delete file");
        }
    }

    @Override
    public void deleteFood(String id) {

        FoodResponse response = readFood(id);

        String imageUrl = response.getImageUrl();

        String publicId = imageUrl.substring(
                imageUrl.indexOf("foodies-foods"),
                imageUrl.lastIndexOf(".")
        );

        boolean isFileDeleted = deleteFile(publicId);

        if (isFileDeleted) {
            foodRepository.deleteById(id);
        } else {
            throw new RuntimeException("Failed to delete image from Cloudinary");
        }
    }


    private FoodEntity convertToEntity(FoodRequest request) {
        return FoodEntity.builder()
                .name(request.getName())
                .description(request.getDescription())
                .price(request.getPrice())
                .category(request.getCategory())
                .build();
    }

    private FoodResponse convertToResponse(FoodEntity entity) {
        return FoodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .price(entity.getPrice())
                .category(entity.getCategory())
                .imageUrl(entity.getImageUrl())
                .build();
    }
}