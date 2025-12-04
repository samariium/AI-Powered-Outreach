"use client";
import { useState } from "react";

export default function Home() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<any>(null);

  async function handleGenerate() {
    setLoading(true);
    setData(null);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ company }),
    });

    const result = await res.json();
    setData(result);
    setLoading(false);
  }

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "750px",
        margin: "auto",
        fontFamily: "Arial",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "30px", marginBottom: "25px", fontWeight: 600 }}>
        AI Outreach Automation
      </h1>

      <input
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        placeholder="Enter company name"
        style={{
          width: "100%",
          padding: "12px",
          fontSize: "16px",
          border: "1px solid #444",
          borderRadius: "8px",
          marginBottom: "15px",
          background: "#111",
          color: "white",
        }}
      />

      <button
        onClick={handleGenerate}
        style={{
          background: "white",
          color: "black",
          padding: "12px 20px",
          borderRadius: "8px",
          fontSize: "16px",
          fontWeight: "bold",
          cursor: "pointer",
        }}
      >
        {loading ? "Generating..." : "Generate Research + Outreach"}
      </button>

      {data && (
        <div
          style={{
            marginTop: "40px",
            background: "#111",
            padding: "20px",
            borderRadius: "10px",
            border: "1px solid #333",
          }}
        >
          <h2 style={{ marginBottom: "8px", fontSize: "20px" }}>
            Company Summary
          </h2>
          <p style={{ color: "#ddd", lineHeight: "1.6" }}>{data.summary}</p>

          <h2 style={{ marginTop: "20px", marginBottom: "8px", fontSize: "20px" }}>
            Top Pain Points
          </h2>
          <ul style={{ color: "#ccc", lineHeight: "1.6" }}>
            {data.pains?.map((p: string, i: number) => (
              <li key={i}>{p}</li>
            ))}
          </ul>

          <h2 style={{ marginTop: "20px", marginBottom: "8px", fontSize: "20px" }}>
            Personalized Email
          </h2>
          <textarea
            value={data.email}
            readOnly
            style={{
              width: "100%",
              height: "200px",
              background: "#0d0d0d",
              color: "white",
              border: "1px solid #444",
              padding: "12px",
              fontSize: "15px",
              borderRadius: "8px",
              whiteSpace: "pre-wrap",
            }}
          ></textarea>
        </div>
      )}
    </div>
  );
}
