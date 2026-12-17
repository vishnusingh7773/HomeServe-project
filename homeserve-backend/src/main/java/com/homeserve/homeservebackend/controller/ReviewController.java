package com.homeserve.homeservebackend.controller;

import com.homeserve.homeservebackend.entity.Review;
import com.homeserve.homeservebackend.service.ReviewService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    // Create a review
    @PostMapping
    public ResponseEntity<Review> createReview(
            @RequestBody Review review) {

        return ResponseEntity.ok(
                reviewService.createReview(review)
        );
    }

    // Get all reviews of a provider
    @GetMapping("/provider/{providerId}")
    public ResponseEntity<List<Review>> getProviderReviews(
            @PathVariable Long providerId) {

        return ResponseEntity.ok(
                reviewService.getProviderReviews(providerId)
        );
    }

    // Get reviews written by a customer
    @GetMapping("/customer/{customerId}")
    public ResponseEntity<List<Review>> getCustomerReviews(
            @PathVariable Long customerId) {

        return ResponseEntity.ok(
                reviewService.getCustomerReviews(customerId)
        );
    }

    // Get all reviews
    @GetMapping
    public ResponseEntity<List<Review>> getAllReviews() {

        return ResponseEntity.ok(
                reviewService.getAllReviews()
        );
    }

    // Delete a review
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteReview(
            @PathVariable Long id) {

        reviewService.deleteReview(id);

        return ResponseEntity.ok("Review deleted successfully");
    }
}