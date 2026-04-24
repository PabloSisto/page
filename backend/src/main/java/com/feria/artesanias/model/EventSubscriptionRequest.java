package com.feria.artesanias.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record EventSubscriptionRequest(
        @NotBlank(message = "El nombre es obligatorio")
        String name,
        @NotBlank(message = "El email es obligatorio")
        @Email(message = "El email no es valido")
        String email,
        @NotBlank(message = "El telefono es obligatorio")
        @Pattern(regexp = "^[0-9+()\\-\\s]{6,25}$", message = "El telefono no es valido")
        String phone
) {
}
