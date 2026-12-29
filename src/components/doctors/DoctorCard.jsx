
import React from "react";

function DoctorCard({ doctor, onToggleAvailability }) {
  const {
    name,
    specialty,
    box = "Non assigné",
    fee,
    photo,
    available
  } = doctor;

  return (
    <article className="tm-doctor-card">
      <div className="tm-doctor-top">

        {photo ? (
          <img
            src={photo}
            alt={name}
            className="tm-avatar"
          />
        ) : (
          <div className="tm-avatar">
            Dr
          </div>
        )}

        <div className="tm-doctor-info">
          <h3>{name}</h3>
          <p>{specialty}</p>
          <p>Box : {box}</p>
          <p className="tm-fee">Tarif : {fee} DH</p>
        </div>

        <div className="tm-doctor-badges">
          <span className={
            available
              ? "tm-badge-success"
              : "tm-badge-danger"
          }>
            {available ? "Disponible" : "Indisponible"}
          </span>
        </div>

      </div>

      <button
        className="tm-btn-outline"
        onClick={() => onToggleAvailability(doctor.id)}
      >
        Basculer disponibilité
      </button>
    </article>
  );
}

export default DoctorCard;
