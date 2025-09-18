import React from "react";

export default function Footer() {
  return (
    <footer style={{ 
      padding: "20px", 
      marginTop: "auto", 
      background: "#333", 
      color: "#fff",
      textAlign: "center",
      width: "100%"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <p>© 2025 My Blog. All rights reserved.</p>
      </div>
    </footer>
  );
}