import { Calendar, Clock, MapPin, Phone, Scissors, User } from "lucide-react";
import { barbershopConfig } from "./config/barbershop.ts";
import { formatPriceFromCents } from "./utils/format.ts";

export function App() {
  const { name, slogan, theme, contact, businessHours, services, barbers, policies } =
    barbershopConfig;

  const whatsappUrl = `https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(
    `Olá! Gostaria de agendar um horário na ${name}.`
  )}`;

  return (
    <div
      style={{
        backgroundColor: theme.primaryColor,
        color: "#F5F5F5",
        minHeight: "100vh",
        padding: "24px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <header style={{ maxWidth: "900px", margin: "0 auto 32px auto" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", color: theme.accentColor }}>
          <Scissors size={24} />
          <h1 style={{ margin: 0, fontSize: "2rem" }}>{name}</h1>
        </div>
        <p style={{ color: "#D4D4D8", marginTop: "8px" }}>{slogan}</p>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            marginTop: "12px",
            padding: "10px 18px",
            backgroundColor: theme.accentColor,
            color: "#111111",
            fontWeight: 700,
            borderRadius: "6px",
            textDecoration: "none",
          }}
        >
          <Calendar size={18} />
          Agendar pelo WhatsApp
        </a>
      </header>

      <main style={{ maxWidth: "900px", margin: "0 auto", display: "grid", gap: "28px" }}>
        <section style={{ backgroundColor: theme.secondaryColor, padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0, color: theme.accentColor }}>Serviços</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "12px" }}>
            {services.map((service) => (
              <li
                key={service.id}
                style={{
                  borderBottom: "1px solid rgba(255,255,255,0.08)",
                  paddingBottom: "12px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                  <strong>{service.name}</strong>
                  <span style={{ color: theme.accentColor, fontWeight: 700 }}>
                    {formatPriceFromCents(
                      service.priceInCents,
                      barbershopConfig.locale,
                      barbershopConfig.currency
                    )}
                  </span>
                </div>
                <p style={{ margin: "4px 0", color: "#A1A1AA", fontSize: "0.95rem" }}>
                  {service.description}
                </p>
                <small style={{ display: "inline-flex", alignItems: "center", gap: "4px", color: "#D4D4D8" }}>
                  <Clock size={14} /> {service.durationMinutes} min
                </small>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ backgroundColor: theme.secondaryColor, padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0, color: theme.accentColor }}>Equipe</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: "10px" }}>
            {barbers.map((barber) => (
              <li key={barber.id} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <User size={16} color={theme.accentColor} />
                <span>
                  <strong>{barber.name}</strong> ({barber.role}) — {barber.specialty}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section style={{ backgroundColor: theme.secondaryColor, padding: "20px", borderRadius: "8px" }}>
          <h2 style={{ marginTop: 0, color: theme.accentColor }}>Horários e Localização</h2>
          <ul style={{ listStyle: "none", padding: 0, margin: "0 0 16px 0", display: "grid", gap: "6px" }}>
            {businessHours.map((item) => (
              <li key={item.day}>
                <strong>{item.label}:</strong>{" "}
                {item.open && item.close ? `${item.open} às ${item.close}` : "Fechado"}
              </li>
            ))}
          </ul>

          <p style={{ display: "flex", alignItems: "center", gap: "8px", margin: "6px 0" }}>
            <MapPin size={16} color={theme.accentColor} />
            <span>
              {contact.address.street}, {contact.address.number} - {contact.address.neighborhood},{" "}
              {contact.address.city}/{contact.address.state} ({contact.address.zipCode})
            </span>
          </p>
          <p style={{ display: "flex", alignItems: "center", gap: "8px", margin: "6px 0" }}>
            <Phone size={16} color={theme.accentColor} />
            <span>{contact.phoneDisplay}</span>
          </p>
          <p style={{ margin: "12px 0 0 0", color: "#A1A1AA", fontSize: "0.9rem" }}>
            Cancelamento com até {policies.cancellationNoticeHours}h de antecedência •{" "}
            {policies.acceptsWalkIns ? "Atende encaixes" : "Apenas com hora marcada"}
          </p>
        </section>
      </main>
    </div>
  );
}

export default App;
