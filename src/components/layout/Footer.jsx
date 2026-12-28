
import React from "react";

function Footer() {
  return (
    <footer className="tm-footer">

      <div>
        © {new Date().getFullYear()} Tanger Medicare (TMedicare)
      </div>

      <div>
        Avenue Mohammed VI, Tanger
      </div>

      <div>
        Urgences : +212 539 00 00 00
      </div>

    </footer>
  );
}

export default Footer;
