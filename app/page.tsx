"use client";
import { useState } from "react";

export default function Home() {
  const [notes, setNotes] = useState("");
  const [tone, setTone] = useState("kort och formell");
  const [summary, setSummary] = useState("");

  async function generateSummary() {
    setSummary("Skapar sammanfattning...");
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notes, tone }),
    });
    const data = await res.json();
    setSummary(data.summary);
  }

  return (
    <main style={{ maxWidth: 600, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>MötesMinne</h1>
      <p>Klistra in dina mötesanteckningar här:</p>
      <textarea
        rows={8}
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        style={{ width: "100%" }}
      />
      <br /><br />
      <label>Ton:</label>
      <select value={tone} onChange={(e) => setTone(e.target.value)}>
        <option value="kort och formell">Kort och formell</option>
        <option value="vänlig">Vänlig</option>
        <option value="sammanfattande">Mer detaljerad</option>
      </select>
      <br /><br />
      <button onClick={generateSummary}>Skapa sammanfattning</button>
      {summary && (
        <>
          <h3>Sammanfattning:</h3>
          <textarea rows={10} value={summary} readOnly style={{ width: "100%" }} />
        </>
      )}
    </main>
  );
}
