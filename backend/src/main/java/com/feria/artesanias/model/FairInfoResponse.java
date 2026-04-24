package com.feria.artesanias.model;

import java.util.List;

public record FairInfoResponse(
        String title,
        String subtitle,
        String description,
        String place,
        String schedule,
        List<String> highlights,
        List<PhotoItem> gallery
) {
    public record PhotoItem(String title, String imageUrl) {
    }
}
