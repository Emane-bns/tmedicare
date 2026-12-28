
import React, { useEffect, useState } from "react";

function Navbar() {
  const [now, setNow] = useState(new Date());

  // Actualisation chaque seconde
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Heure réelle du Maroc
  const time = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Africa/Casablanca",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  // Récupération de l'heure pour déterminer le mode
  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Casablanca",
      hour: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .find((part) => part.type === "hour").value
  );

  // Mode Jour : 06h - 17h59
  const isDay = hour >= 6 && hour < 18;

  const currentDate = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Africa/Casablanca",
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(now);

  const links = [
    { label: "Tableau de bord", href: "#dashboard" },
    { label: "Médecins", href: "#doctors" },
    { label: "Salle d'attente", href: "#waiting" },
    { label: "Rendez-vous", href: "#appointments" },
  ];

  return (
    <header className="tm-navbar">

      {/* Logo et identité */}
      <div className="tm-brand">
        <div className="tm-logo">+</div>

        <div>
          <h2 className="tm-brand-title">
            Tanger Medicare
          </h2>

          <p className="tm-brand-sub">
            TMedicare • Plateforme de Gestion Clinique
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="tm-nav-links">
        {links.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            className={index === 0 ? "active" : ""}
          >
            {link.label}
          </a>
        ))}
      </nav>

      {/* Horloge Live */}
      <div className="tm-clock-widget">

        <div className="tm-clock-info">
          <span className="tm-live-dot"></span>

          <strong>Horloge Live : {time}</strong>

          <small>{currentDate}</small>

          <span className={isDay ? "tm-day-mode" : "tm-night-mode"}>
            {isDay ? "☀ Mode Jour" : "☾ Garde de Nuit"}
          </span>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
