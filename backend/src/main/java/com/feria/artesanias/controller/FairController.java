package com.feria.artesanias.controller;

import com.feria.artesanias.model.EventSubscriptionRequest;
import com.feria.artesanias.model.FairInfoResponse;
import com.feria.artesanias.model.VendorApplicationRequest;
import com.feria.artesanias.service.FairService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class FairController {

    private final FairService fairService;

    public FairController(FairService fairService) {
        this.fairService = fairService;
    }

    @GetMapping("/fair-info")
    public FairInfoResponse getFairInfo() {
        return fairService.getFairInfo();
    }

    @GetMapping("/carousel-images")
    public List<String> getCarouselImages() {
        return fairService.getCarouselImages();
    }

    @PostMapping("/subscriptions")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> createSubscription(@Valid @RequestBody EventSubscriptionRequest request) {
        fairService.saveSubscription(request);
        return Map.of("message", "Tus datos quedaron registrados para novedades y descuentos.");
    }

    @PostMapping("/vendor-applications")
    @ResponseStatus(HttpStatus.CREATED)
    public Map<String, String> createVendorApplication(@Valid @RequestBody VendorApplicationRequest request) {
        fairService.saveVendorApplication(request);
        return Map.of("message", "Recibimos tu solicitud para participar como feriante.");
    }
}
