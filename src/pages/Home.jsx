import React from "react";
import PostCard from "../components/PostCard";

export default function Home() {
  const posts = [
    { 
      id: 1, 
      title: "Belajar React", 
      content: "React adalah library JavaScript open-source yang dikembangkan oleh Meta (Facebook) untuk membangun antarmuka pengguna (UI) aplikasi web yang interaktif dan kompleks.",
      date: "MEI 15, 2023",
      period: "10:30",
      category: "Web Development"
    },
    { 
      id: 2, 
      title: "Kenapa React Populer?", 
      content: "Karena sifatnya yang berbasis komponen, kemudahan penggunaan dan pembelajarannya, performa tinggi melalui Virtual DOM, dukungan komunitas yang besar dan ekosistem yang luas.",
      date: "JUNI 2, 2023",
      period: "14:15",
      category: "Programming"
    },
  ];

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "20px" }}>
      <h2 style={{ 
        fontSize: "2rem", 
        marginBottom: "30px", 
        color: "#2c3e50",
        borderBottom: "2px solid #4CAF50",
        paddingBottom: "10px"
      }}>
        Artikel Terbaru
      </h2>
      
      {posts.map((post) => (
        <PostCard 
          key={post.id} 
          title={post.title} 
          content={post.content}
          date={post.date}
          period={post.period}
          category={post.category}
        />
      ))}
    </div>
  );
}