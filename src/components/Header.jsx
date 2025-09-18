import React from "react";

export default function Header() {
  return (
    <header style={{
      textAlign: "center",
      padding: "100px 20px",
      background: "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://source.unsplash.com/1600x900/?writing,blog,technology') no-repeat center/cover",
      color: "white",
      width: "100%",
      position: "relative"
    }}>
      <div style={{ 
        maxWidth: "800px", 
        margin: "0 auto",
        position: "relative",
        zIndex: 2
      }}>
        <h1 style={{ 
          fontSize: "3rem", 
          marginBottom: "20px",
          fontWeight: "700",
          textShadow: "2px 2px 4px rgba(0,0,0,0.5)"
        }}> My Blog Utari</h1>
        
        <p style={{ 
          fontSize: "1.5rem", 
          marginBottom: "30px",
          fontWeight: "300",
          lineHeight: "1.6"
        }}>Tempat Berbagi Inspirasi, Tutorial, dan Cerita Tentang Dunia Pemrograman</p>
        
        <div style={{
          display: "inline-block",
          padding: "12px 30px",
          backgroundColor: "#CD9DFA",
          color: "white",
          textDecoration: "none",
          borderRadius: "30px",
          fontWeight: "600",
          fontSize: "1.1rem",
          transition: "all 0.3s ease",
          cursor: "pointer",
          boxShadow: "0 4px 6px rgba(0,0,0,0.1)"
        }} onMouseOver={(e) => {
          e.target.style.backgroundColor = "#CD9DFA";
          e.target.style.transform = "translateY(-2px)";
        }} onMouseOut={(e) => {
          e.target.style.backgroundColor = "#CD9DFA";
          e.target.style.transform = "translateY(0)";
        }}>
          Jelajari Artikel
        </div>
      </div>
      
      <div style={{
        position: "absolute",
        bottom: "0",
        left: "0",
        width: "100%",
        height: "50px",
        background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.1))"
      }}></div>
    </header>
  );
}