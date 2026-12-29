
import React, { useState } from "react";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ClinicStatusBanner from "./components/clinic/ClinicStatusBanner";

import DoctorCard from "./components/doctors/DoctorCard";
import WaitingRoomDice from "./components/clinic/WaitingRoomDice";



function App() {
  const stats = [
    { id: 1, title: "Médecins Actifs", value: "6 / 8" },
    { id: 2, title: "Disponibles Maintenant", value: 4 },
    { id: 3, title: "Patients Orientés (Box)", value: 14 },
    { id: 4, title: "Rendez-vous du Jour", value: 11 },
  ];

  const [doctors, setDoctors] = useState([
    {
      id: 1,
      name: "Dr. Salma Benali",
      specialty: "Cardiologie",
      box: 1,
      fee: 350,
      photo: "",
      available: true,
    },
    {
      id: 2,
      name: "Dr. Youssef El Amrani",
      specialty: "Pédiatrie",
      box: 2,
      fee: 300,
      photo: "",
      available: true,
    },
    {
      id: 3,
      name: "Dr. Nadia Tazi",
      specialty: "Dermatologie",
      box: 3,
      fee: 250,
      photo: "",
      available: false,
    },
    {
      id: 4,
      name: "Dr. Karim Idrissi",
      specialty: "Médecine générale",
      box: 4,
      fee: 200,
      photo: "",
      available: true,
    },
  ]);

  const handleToggleAvailability = (id) => {
    setDoctors((prevDoctors) =>
      prevDoctors.map((doctor) =>
        doctor.id === id
          ? { ...doctor, available: !doctor.available }
          : doctor
      )
    );
  };

  return (
    <div className="tm-app">
      <Navbar />

      <main className="tm-container" id="dashboard">
        <ClinicStatusBanner />
        <WaitingRoomDice />

        <section className="tm-kpi-grid">
          {stats.map((stat) => (
            <div className="tm-kpi-card" key={stat.id}>
              <span>{stat.title}</span>
              <strong>{stat.value}</strong>
            </div>
          ))}
        </section>

        <section className="tm-panel" id="doctors">
          <div className="tm-panel-header">
            <h2>ZONE 3 : Annuaire des Médecins</h2>
          </div>

          <div className="tm-doctors-grid">
            {doctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
                onToggleAvailability={handleToggleAvailability}
              />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default App;
