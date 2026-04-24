package com.feria.artesanias.service;

import com.feria.artesanias.model.EventSubscriptionRequest;
import com.feria.artesanias.model.FairInfoResponse;
import com.feria.artesanias.model.FairInfoResponse.PhotoItem;
import com.feria.artesanias.model.VendorApplicationRequest;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.stream.Stream;
import org.springframework.stereotype.Service;

@Service
public class FairService {

    private static final List<String> IMAGE_EXTENSIONS = List.of(".jpg", ".jpeg", ".png", ".webp", ".gif", ".svg");

    private final List<EventSubscriptionRequest> subscriptions = new CopyOnWriteArrayList<>();
    private final List<VendorApplicationRequest> vendorApplications = new CopyOnWriteArrayList<>();

    public FairInfoResponse getFairInfo() {
        return new FairInfoResponse(
                "Feria Raices Hechas a Mano",
                "Un encuentro de artesanas, productores y familias en un espacio calido y local.",
                "Esta pagina presenta una feria pensada para compartir creaciones unicas, conocer a quienes las hacen y enterarse de cada nueva fecha especial.",
                "Plaza del Encuentro, Centro Cultural Barrial",
                "Sabados de 16:00 a 21:00",
                List.of(
                        "Puestos de artesanias, deco, tejidos y regalos",
                        "Ambiente familiar con musica y propuestas locales",
                        "Fechas especiales con descuentos y actividades"
                ),
                List.of(
                        new PhotoItem("Puestos artesanales", "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=900&q=80"),
                        new PhotoItem("Espacio de la feria", "https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80"),
                        new PhotoItem("Detalles hechos a mano", "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80")
                )
        );
    }

    public void saveSubscription(EventSubscriptionRequest request) {
        subscriptions.add(request);
    }

    public void saveVendorApplication(VendorApplicationRequest request) {
        vendorApplications.add(request);
    }

    public List<String> getCarouselImages() {
        Path carouselDirectory = resolveCarouselDirectory();
        if (!Files.isDirectory(carouselDirectory)) {
            return List.of();
        }

        try (Stream<Path> files = Files.list(carouselDirectory)) {
            return files
                    .filter(Files::isRegularFile)
                    .map(path -> path.getFileName().toString())
                    .filter(this::isImageFile)
                    .sorted(Comparator.naturalOrder())
                    .map(fileName -> "/carrucel/" + fileName)
                    .toList();
        } catch (IOException exception) {
            return List.of();
        }
    }

    private Path resolveCarouselDirectory() {
        Path workingDirectory = Paths.get("").toAbsolutePath();
        return workingDirectory.resolve("../frontend/public/carrucel").normalize();
    }

    private boolean isImageFile(String fileName) {
        String normalizedName = fileName.toLowerCase();
        return IMAGE_EXTENSIONS.stream().anyMatch(normalizedName::endsWith);
    }
}
