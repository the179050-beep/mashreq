import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { base44 } from "@/api/base44Client";
import MashreqLayout, { MASHREQ_ORANGE } from "@/components/MashreqLayout";

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await base44.functions.invoke("verifyAdminPassword", { password });
    setLoading(false);
    if (res.data?.success) {
      sessionStorage.setItem("admin_auth", "1");
      window.location.href = "/admin";
    } else {
      setError("Incorrect password");
    }
  };

  const canSubmit = password.length > 0 && !loading;

  return (
    <MashreqLayout title="Admin Login" subtitle="Enter the admin password to continue">
      {error && (
        <div style={{ marginBottom: "14px", padding: "12px 14px", background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "6px", color: "#dc2626", fontSize: "13.5px", fontWeight: 600 }}>
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <input
          type="password" placeholder="Admin password" value={password}
          onChange={e => { setPassword(e.target.value); setError(""); }} autoComplete="current-password" required autoFocus dir="ltr"
          style={{ width: "100%", padding: "14px 16px", fontSize: "15px", fontFamily: "inherit", border: "1px solid #d1d5db", borderRadius: "6px", outline: "none", background: "#fff", color: "#1a1a1a", boxSizing: "border-box", marginBottom: "16px", display: "block", transition: "border-color 0.2s" }}
          onFocus={e => e.currentTarget.style.borderColor = MASHREQ_ORANGE}
          onBlur={e => e.currentTarget.style.borderColor = "#d1d5db"}
        />
        <button type="submit" disabled={!canSubmit}
          style={{ width: "100%", padding: "14px 0", background: canSubmit ? MASHREQ_ORANGE : "#e5e7eb", color: canSubmit ? "white" : "#9ca3af", fontSize: "15px", fontWeight: 700, fontFamily: "inherit", border: "none", borderRadius: "6px", cursor: canSubmit ? "pointer" : "not-allowed", transition: "all 0.2s" }}>
          {loading ? "Verifying..." : "Enter Dashboard"}
        </button>
      </form>
      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button onClick={() => navigate("/")}
          style={{ background: "none", border: "none", cursor: "pointer", color: "#9ca3af", fontSize: "12px", fontFamily: "inherit" }}>
          ← Back to home
        </button>
      </div>
    </MashreqLayout>
  );
}