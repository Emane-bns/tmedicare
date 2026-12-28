import React from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ClinicStatusBanner from "./components/ClinicStatusBanner";
import WaitingRoomDice from "./components/WaitingRoomDice";

function App() {

  const stats = [
    {
      id: 1,
      title: "Médecins Actifs",
      value: "6 / 8",
    },
    {
      id: 2,
      title: "Disponibles Maintenant",
      value: 4,
    },
    {
      id: 3,
      title: "Patients Orientés (Box)",
      value: 14,
    },
    {
      id: 4,
      title: "Rendez-vous du Jour",
      value: 11,
    },
  ];

  return (
    <div className="tm-app">

      {/* ZONE 1 : NAVBAR */}
      <Navbar />

      <main className="tm-container" id="dashboard">

        <ClinicStatusBanner />
        <WaitingRoomDice /><br />
        {/* ZONE 2 : KPI CARDS */}
        <section className="tm-kpi-grid">

          {stats.map((stat) => (
            <div className="tm-kpi-card" key={stat.id}>

              <span>{stat.title}</span>

              <strong>{stat.value}</strong>

            </div>
          ))}

        </section>

      </main>

      {/* ZONE 7 : FOOTER */}
      <Footer />

    </div>
  );
}
export default App;
