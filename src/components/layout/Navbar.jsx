
import React, { useEffect, useState } from "react";
import ClinicClock from "../clinic/ClinicClock";

function Navbar() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hour = Number(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Casablanca",
      hour: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(now)
      .find(part => part.type === "hour").value
  );

  const isNightShift = hour < 6 || hour >= 18;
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
      <ClinicClock isNightShift={isNightShift}/>
    </header>
  );
}

export default Navbar;
