import React from "react";

export default function About() {
  return (
    <div style={{ 
      maxWidth: "900px", 
      margin: "0 auto", 
      padding: "40px 20px",
      lineHeight: "1.6",
      color: "#333"
    }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h2 style={{ 
          fontSize: "2.5rem", 
          color: "#2c3e50",
          marginBottom: "20px",
          fontWeight: "700"
        }}>
          Tentang Kami
        </h2>
        <div style={{
          height: "4px",
          width: "60px",
          backgroundColor: "#4CAF50",
          margin: "0 auto",
          borderRadius: "2px"
        }}></div>
      </div>

      <div style={{ 
        backgroundColor: "#f8f9fa", 
        padding: "30px", 
        borderRadius: "12px",
        marginBottom: "30px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.05)"
      }}>
        <h3 style={{ color: "#2c3e50", marginBottom: "15px" }}>Siapa Kami?</h3>
        <p style={{ marginBottom: "20px" }}>
          Blog Utari adalah platform edukasi dan berbagi pengetahuan tentang pengembangan web modern, 
          khususnya teknologi React dan ekosistem frontend. Kami hadir untuk membantu developer 
          pemula maupun profesional dalam menguasai keterampilan pengembangan web terkini.
        </p>
        
        <h3 style={{ color: "#2c3e50", marginBottom: "15px" }}>Misi Kami</h3>
        <p style={{ marginBottom: "20px" }}>
          Misi kami adalah menciptakan komunitas belajar yang inklusif dan mendukung, 
          menyediakan konten berkualitas tinggi, serta membagikan pengetahuan praktis 
          yang dapat langsung diterapkan dalam project nyata.
        </p>
      </div>

      <div style={{ 
        display: "flex", 
        flexWrap: "wrap", 
        gap: "20px", 
        marginBottom: "40px" 
      }}>
        <div style={{ 
          flex: "1", 
          minWidth: "250px", 
          backgroundColor: "white", 
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          textAlign: "center"
        }}>
          <div style={{ 
            fontSize: "2.5rem", 
            color: "#4CAF50", 
            marginBottom: "15px" 
          }}>🎯</div>
          <h4 style={{ color: "#2c3e50", marginBottom: "10px" }}>Fokus Kami</h4>
          <p style={{ fontSize: "0.95rem" }}>
            React.js, JavaScript Modern, CSS, Web Performance, 
            dan Best Practices dalam Frontend Development
          </p>
        </div>

        <div style={{ 
          flex: "1", 
          minWidth: "250px", 
          backgroundColor: "white", 
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          textAlign: "center"
        }}>
          <div style={{ 
            fontSize: "2.5rem", 
            color: "#FF6B6B", 
            marginBottom: "15px" 
          }}>🌱</div>
          <h4 style={{ color: "#2c3e50", marginBottom: "10px" }}>Untuk Siapa?</h4>
          <p style={{ fontSize: "0.95rem" }}>
            Developer pemula, siswa, profesional yang ingin upgrade skill, 
            dan siapa saja yang passionate tentang web development
          </p>
        </div>

        <div style={{ 
          flex: "1", 
          minWidth: "250px", 
          backgroundColor: "white", 
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          textAlign: "center"
        }}>
          <div style={{ 
            fontSize: "2.5rem", 
            color: "#6c5ce7", 
            marginBottom: "15px" 
          }}>💡</div>
          <h4 style={{ color: "#2c3e50", marginBottom: "10px" }}>Yang Kami Sediakan</h4>
          <p style={{ fontSize: "0.95rem" }}>
            Tutorial, tips & tricks, studi kasus, best practices, 
            dan update terbaru seputar React ecosystem
          </p>
        </div>
      </div>

      <div style={{ 
        backgroundColor: "#e8f5e9", 
        padding: "25px", 
        borderRadius: "10px",
        borderLeft: "4px solid #4CAF50"
      }}>
        <h4 style={{ color: "#2c3e50", marginBottom: "15px" }}>💻 Teknologi yang Digunakan</h4>
        <p>
          Blog ini dibangun menggunakan <strong>React.js</strong> sebagai framework utama, 
          dengan tambahan modern tools dan libraries untuk memberikan pengalaman 
          belajar yang optimal dan praktis.
        </p>
      </div>

      <div style={{ 
        textAlign: "center", 
        marginTop: "40px",
        padding: "20px",
        borderTop: "1px solid #e0e0e0"
      }}>
        <p style={{ color: "#666", fontStyle: "italic" }}>
          "Terus belajar, terus berbagi, dan bersama-sama membangun komunitas developer yang lebih baik."
        </p>
        <p style={{ fontWeight: "600", color: "#4CAF50", marginTop: "10px" }}>
          - Tim Blog Utari
        </p>
      </div>
    </div>
  );
}