import { useEffect, useState } from "react";

const API_BASE_URL = "http://localhost:8080/api";

const emptySubscription = {
  name: "",
  email: "",
  phone: ""
};

const emptyVendorApplication = {
  name: "",
  category: "",
  description: "",
  email: "",
  phone: "",
  instagram: ""
};

function SectionTitle({ eyebrow, title, text }) {
  return (
    <div className="section-title">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function Carousel({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (images.length <= 1) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCurrentIndex((current) => (current + 1) % images.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [images]);

  useEffect(() => {
    if (currentIndex >= images.length) {
      setCurrentIndex(0);
    }
  }, [currentIndex, images.length]);

  if (!images.length) {
    return <p className="carousel-empty">Todavia no hay imagenes en la carpeta carrucel.</p>;
  }

  return (
    <div className="carousel-shell">
      <div className="carousel-stage">
        {images.map((image, index) => (
          <figure
            key={image}
            className={`carousel-slide ${index === currentIndex ? "active" : ""}`}
          >
            <img src={image} alt={`Imagen ${index + 1} del carrucel`} />
          </figure>
        ))}

        <button
          type="button"
          className="carousel-button prev"
          onClick={() => setCurrentIndex((current) => (current - 1 + images.length) % images.length)}
          aria-label="Imagen anterior"
        >
          {"<"}
        </button>
        <button
          type="button"
          className="carousel-button next"
          onClick={() => setCurrentIndex((current) => (current + 1) % images.length)}
          aria-label="Imagen siguiente"
        >
          {">"}
        </button>
      </div>

      <div className="carousel-dots">
        {images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`carousel-dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Ir a la imagen ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function App() {
  const [fairInfo, setFairInfo] = useState(null);
  const [loadingInfo, setLoadingInfo] = useState(true);
  const [carouselImages, setCarouselImages] = useState([]);
  const [subscriptionForm, setSubscriptionForm] = useState(emptySubscription);
  const [vendorForm, setVendorForm] = useState(emptyVendorApplication);
  const [subscriptionStatus, setSubscriptionStatus] = useState({ type: "", message: "" });
  const [vendorStatus, setVendorStatus] = useState({ type: "", message: "" });

  useEffect(() => {
    const loadFairInfo = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/fair-info`);
        if (!response.ok) {
          throw new Error("No se pudo cargar la informacion.");
        }

        const data = await response.json();
        setFairInfo(data);
      } catch (error) {
        setSubscriptionStatus({
          type: "error",
          message: "No pudimos cargar el contenido desde el backend. Se muestra una vista parcial."
        });
      } finally {
        setLoadingInfo(false);
      }
    };

    loadFairInfo();
  }, []);

  useEffect(() => {
    const loadCarouselImages = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/carousel-images`);
        if (!response.ok) {
          throw new Error("No se pudo cargar el carrucel.");
        }

        const data = await response.json();
        setCarouselImages(data);
      } catch (error) {
        setCarouselImages([]);
      }
    };

    loadCarouselImages();
  }, []);

  const handleSubscriptionSubmit = async (event) => {
    event.preventDefault();
    setSubscriptionStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_BASE_URL}/subscriptions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(subscriptionForm)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No pudimos guardar tus datos.");
      }

      setSubscriptionStatus({ type: "success", message: data.message });
      setSubscriptionForm(emptySubscription);
    } catch (error) {
      setSubscriptionStatus({ type: "error", message: error.message });
    }
  };

  const handleVendorSubmit = async (event) => {
    event.preventDefault();
    setVendorStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_BASE_URL}/vendor-applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(vendorForm)
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "No pudimos registrar la solicitud.");
      }

      setVendorStatus({ type: "success", message: data.message });
      setVendorForm(emptyVendorApplication);
    } catch (error) {
      setVendorStatus({ type: "error", message: error.message });
    }
  };

  const highlights = fairInfo?.highlights ?? [];

  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="topbar">
          <div className="brand">Feria Raices</div>
          <div className="nav-links">
            <a href="#feria">La feria</a>
            <a href="#galeria">Carrucel</a>
            <a href="#novedades">Novedades</a>
            <a href="#feriantes">Feriantes</a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-copy">
            <p className="hero-kicker">Feria de artesanias</p>
            <h1>{fairInfo?.title ?? "Un espacio para descubrir piezas hechas con oficio y dedicacion."}</h1>
            <p className="hero-text">
              {fairInfo?.subtitle ??
                "Presenta la identidad de la feria, comparte fotos reales del lugar y abre el contacto con visitantes y nuevos feriantes."}
            </p>
            <div className="hero-actions">
              <a href="#novedades" className="button primary">Quiero recibir avisos</a>
              <a href="#feriantes" className="button secondary">Quiero participar</a>
            </div>
          </div>

          <div className="hero-card">
            <span>Proxima fecha</span>
            <strong>{fairInfo?.schedule ?? "Sabados de 16:00 a 21:00"}</strong>
            <p>{fairInfo?.place ?? "Ubicacion a definir"}</p>
          </div>
        </div>
      </header>

      <main>
        <section id="feria" className="content-section intro-grid">
          <SectionTitle
            eyebrow="Sobre la feria"
            title="Una propuesta pensada para mostrar talento local"
            text={fairInfo?.description ?? "Cargando descripcion..."}
          />

          <div className="info-panel">
            <h3>Lo que puede mostrar esta pagina</h3>
            <ul>
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="info-meta">
              <div>
                <span>Lugar</span>
                <strong>{fairInfo?.place ?? "A confirmar"}</strong>
              </div>
              <div>
                <span>Horario</span>
                <strong>{fairInfo?.schedule ?? "A confirmar"}</strong>
              </div>
            </div>
          </div>
        </section>

        <section id="galeria" className="content-section">
          <SectionTitle
            eyebrow="Carrucel"
            title="Imagenes que se cargan desde la carpeta carrucel"
            text="Cada foto que pongas en frontend/public/carrucel va a aparecer aca. Si borras una imagen de la carpeta, desaparece del carrucel."
          />

          {!loadingInfo && <Carousel images={carouselImages} />}
        </section>

        <section id="novedades" className="content-section forms-section">
          <div className="form-card">
            <SectionTitle
              eyebrow="Avisos y descuentos"
              title="Deja tus datos para enterarte de fechas especiales"
              text="Este formulario sirve para registrar personas interesadas en promociones, eventos y novedades."
            />

            <form onSubmit={handleSubscriptionSubmit} className="form-layout">
              <label>
                Nombre
                <input
                  value={subscriptionForm.name}
                  onChange={(event) => setSubscriptionForm({ ...subscriptionForm, name: event.target.value })}
                  placeholder="Tu nombre"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={subscriptionForm.email}
                  onChange={(event) => setSubscriptionForm({ ...subscriptionForm, email: event.target.value })}
                  placeholder="nombre@email.com"
                />
              </label>
              <label>
                Telefono
                <input
                  value={subscriptionForm.phone}
                  onChange={(event) => setSubscriptionForm({ ...subscriptionForm, phone: event.target.value })}
                  placeholder="Telefono o WhatsApp"
                />
              </label>
              <button type="submit" className="button primary">Enviar</button>
              {subscriptionStatus.message && (
                <p className={`status-message ${subscriptionStatus.type}`}>{subscriptionStatus.message}</p>
              )}
            </form>
          </div>

          <div id="feriantes" className="form-card accent">
            <SectionTitle
              eyebrow="Convocatoria"
              title="Postulacion para nuevos feriantes"
              text="Este formulario registra interesados en sumarse a la feria con sus productos."
            />

            <form onSubmit={handleVendorSubmit} className="form-layout">
              <label>
                Nombre y apellido
                <input
                  value={vendorForm.name}
                  onChange={(event) => setVendorForm({ ...vendorForm, name: event.target.value })}
                  placeholder="Tu nombre"
                />
              </label>
              <label>
                Rubro
                <input
                  value={vendorForm.category}
                  onChange={(event) => setVendorForm({ ...vendorForm, category: event.target.value })}
                  placeholder="Ej. tejido, ceramica, deco"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={vendorForm.email}
                  onChange={(event) => setVendorForm({ ...vendorForm, email: event.target.value })}
                  placeholder="nombre@email.com"
                />
              </label>
              <label>
                Telefono
                <input
                  value={vendorForm.phone}
                  onChange={(event) => setVendorForm({ ...vendorForm, phone: event.target.value })}
                  placeholder="Telefono o WhatsApp"
                />
              </label>
              <label>
                Instagram
                <input
                  value={vendorForm.instagram}
                  onChange={(event) => setVendorForm({ ...vendorForm, instagram: event.target.value })}
                  placeholder="@tuemprendimiento"
                />
              </label>
              <label>
                Contanos sobre tus productos
                <textarea
                  rows="4"
                  value={vendorForm.description}
                  onChange={(event) => setVendorForm({ ...vendorForm, description: event.target.value })}
                  placeholder="Materiales, estilo y que tipo de productos ofreces"
                />
              </label>
              <button type="submit" className="button primary">Enviar postulacion</button>
              {vendorStatus.message && (
                <p className={`status-message ${vendorStatus.type}`}>{vendorStatus.message}</p>
              )}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
