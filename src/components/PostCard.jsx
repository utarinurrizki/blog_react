import React from "react";

export default function PostCard({ title, content, date, period, category }) {
  return (
    <div style={{ 
      display: "flex",
      border: "1px solid #e0e0e0", 
      borderRadius: "12px",
      padding: "20px", 
      margin: "15px 0",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      backgroundColor: "#fff",
      height: "180px",
      overflow: "hidden",
      cursor: "pointer"
    }}
    onMouseOver={(e) => {
      e.currentTarget.style.transform = "translateY(-5px)";
      e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.12)";
    }}
    onMouseOut={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.08)";
    }}>
      {/* Bagian Kiri - Informasi Tanggal dan Kategori */}
      <div style={{
        flex: "0 0 120px",
        paddingRight: "20px",
        borderRight: "2px solid #f0f0f0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>
        {date && (
          <div style={{
            fontSize: "0.85rem",
            fontWeight: "600",
            color: "#4CAF50",
            marginBottom: "8px"
          }}>
            {date}
          </div>
        )}
        
        {period && (
          <div style={{
            fontSize: "0.75rem",
            color: "#777",
            backgroundColor: "#f5f5f5",
            padding: "4px 8px",
            borderRadius: "4px",
            display: "inline-block",
            marginBottom: "12px",
            alignSelf: "flex-start"
          }}>
            {period}
          </div>
        )}
        
        {category && (
          <div style={{
            fontSize: "0.7rem",
            color: "#fff",
            backgroundColor: "#FF6B6B",
            padding: "3px 8px",
            borderRadius: "10px",
            display: "inline-block",
            alignSelf: "flex-start"
          }}>
            {category}
          </div>
        )}
      </div>
      
      {/* Bagian Kanan - Konten Artikel */}
      <div style={{
        flex: 1,
        paddingLeft: "20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
      }}>
        <h3 style={{ 
          margin: "0 0 12px 0", 
          fontSize: "1.3rem",
          fontWeight: "600",
          color: "#2c3e50",
          lineHeight: "1.4"
        }}>
          {title}
        </h3>
        
        <p style={{ 
          margin: "0", 
          color: "#555",
          lineHeight: "1.5",
          fontSize: "0.95rem",
          display: "-webkit-box",
          WebkitLineClamp: "3",
          WebkitBoxOrient: "vertical",
          overflow: "hidden"
        }}>
          {content}
        </p>
        
        {/* Garis dekoratif */}
        <div style={{
          height: "2px",
          backgroundColor: "#4CAF50",
          width: "40px",
          margin: "15px 0 0 0",
          borderRadius: "2px"
        }}></div>
      </div>
    </div>
  );
}