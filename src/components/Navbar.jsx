import React, { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const styles = {
    navbar: {
      padding: "10px 0",
      background: "#333",
      color: "#fff",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      width: "100%"
    },
    container: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      maxWidth: "1200px",
      margin: "0 auto",
      padding: "0 20px",
      width: "100%"
    },
    brand: {
      fontSize: "1.5rem",
      fontWeight: "bold"
    },
    nav: {
      display: "flex",
      listStyle: "none",
      gap: "20px",
      margin: 0,
      padding: 0
    },
    navLink: {
      color: "#fff",
      textDecoration: "none",
      padding: "8px 16px",
      borderRadius: "4px",
      transition: "background 0.3s ease"
    },
    toggleButton: {
      display: "none",
      flexDirection: "column",
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: "5px"
    },
    toggleSpan: {
      width: "25px",
      height: "3px",
      background: "#fff",
      margin: "3px 0",
      transition: "0.3s"
    }
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.container}>
        <div style={styles.brand}>
          <h2 style={{ margin: 0 }}>My Blog Utari</h2>
        </div>
        
        <ul style={styles.nav}>
          <li>
            <a 
              href="/" 
              style={styles.navLink}
              onMouseOver={(e) => e.target.style.background = "#555"}
              onMouseOut={(e) => e.target.style.background = "transparent"}
            >
              Home
            </a>
          </li>
          <li>
            <a 
              href="/about" 
              style={styles.navLink}
              onMouseOver={(e) => e.target.style.background = "#555"}
              onMouseOut={(e) => e.target.style.background = "transparent"}
            >
              About
            </a>
          </li>
          <li>
            <a 
              href="/blog" 
              style={styles.navLink}
              onMouseOver={(e) => e.target.style.background = "#555"}
              onMouseOut={(e) => e.target.style.background = "transparent"}
            >
              Blog
            </a>
          </li>
          <li>
            <a 
              href="/contact" 
              style={styles.navLink}
              onMouseOver={(e) => e.target.style.background = "#555"}
              onMouseOut={(e) => e.target.style.background = "transparent"}
            >
              Contact
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}