package com.homeserve.homeservebackend.service;

import com.homeserve.homeservebackend.entity.Review;
import com.homeserve.homeservebackend.repository.ReviewRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;

    public ReviewService(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    public Review createReview(Review review) {

        if (review.getRating() < 1 || review.getRating() > 5) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }

        if (review.getComment() == null || review.getComment().isBlank()) {
            throw new RuntimeException("Review comment is required");
        }

        if (review.getBookingId() == null) {
            throw new RuntimeException("Booking ID is required");
        }

        if (reviewRepository.existsByBookingId(review.getBookingId())) {
            throw new RuntimeException("Review already exists for this booking");
        }

        review.setCreatedAt(LocalDateTime.now());

        return reviewRepository.save(review);
    }

    public List<Review> getProviderReviews(Long providerId) {
        return reviewRepository.findByProviderId(providerId);
    }

    public List<Review> getCustomerReviews(Long customerId) {
        return reviewRepository.findByCustomerId(customerId);
    }

    public List<Review> getAllReviews() {
        return reviewRepository.findAll();
    }

    public void deleteReview(Long id) {
        if (!reviewRepository.existsById(id)) {
            throw new RuntimeException("Review not found");
        }

        reviewRepository.deleteById(id);
    }
}