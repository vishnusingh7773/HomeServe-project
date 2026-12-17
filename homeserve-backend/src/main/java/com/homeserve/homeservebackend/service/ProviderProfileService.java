package com.homeserve.homeservebackend.service;

import com.homeserve.homeservebackend.entity.ProviderProfile;
import com.homeserve.homeservebackend.repository.ProviderProfileRepository;

import org.springframework.stereotype.Service;

@Service
public class ProviderProfileService {

    private final ProviderProfileRepository providerProfileRepository;

    public ProviderProfileService(
            ProviderProfileRepository providerProfileRepository) {

        this.providerProfileRepository = providerProfileRepository;
    }

    // Create or update provider profile
    public ProviderProfile saveProfile(
            Long userId,
            ProviderProfile profile) {

        ProviderProfile existing =
                providerProfileRepository
                        .findByUserId(userId)
                        .orElse(new ProviderProfile());

        existing.setUserId(userId);
        existing.setBusinessName(profile.getBusinessName());
        existing.setServiceCategory(profile.getServiceCategory());
        existing.setExperience(profile.getExperience());
        existing.setDescription(profile.getDescription());
        existing.setAddress(profile.getAddress());
        existing.setCity(profile.getCity());
        existing.setState(profile.getState());
        existing.setPincode(profile.getPincode());
        existing.setProfileImage(profile.getProfileImage());

        return providerProfileRepository.save(existing);
    }

    // Get provider profile
    public ProviderProfile getProfile(Long userId) {

        return providerProfileRepository
                .findByUserId(userId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Provider profile not found"
                        ));
    }
}