package com.feria.artesanias.model;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record VendorApplicationRequest(
        @NotBlank(message = "El nombre es obligatorio")
        String name,
        @NotBlank(message = "El rubro es obligatorio")
        String category,
        @NotBlank(message = "La descripcion es obligatoria")
        String description,
        @NotBlank(message = "El email es obligatorio")
        @Email(message = "El email no es valido")
        String email,
        @NotBlank(message = "El telefono es obligatorio")
        String phone,
        String instagram
) {
}
