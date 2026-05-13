import { useState } from "react";

export default function TravelLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email && password) {
      alert("Login successful! Welcome back!");
    } else {
      alert("Please enter email and password!");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(180deg, #d9d2df 0%, #a1c5d2 100%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "'Segoe UI', sans-serif",
      padding: "1rem"
    }}>
      <div style={{
        width: "100%",
        maxWidth: "380px",
        background: "linear-gradient(180deg, #ddcfe9 0%, #9edaf8 100%)",
        borderRadius: "24px",
        overflow: "hidden",
        boxShadow: "0 8px 30px rgba(0,0,0,0.15)"
      }}>

        <div style={{
          width: "100%",
          height: "260px",
          overflow: "hidden",
          borderRadius: "16px 16px 0 0"
        }}>
          <img
            src="/image.jpg"
            alt="travel"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain"
            }}
          />
        </div>

        <div style={{ padding: "1.5rem 2rem 2rem" }}>

          <h2 style={{
            color: "#1a1a2e",
            fontSize: "1.2rem",
            fontWeight: 700,
            textAlign: "center",
            margin: "0 0 1.5rem"
          }}>
            Welcome Back  Login to continue journey
          </h2>

          <div style={{ marginBottom: "1rem" }}>
            <input
              type="email"
              placeholder="Email:"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "0.85rem 1rem",
                background: "#c87878",
                border: "none",
                borderRadius: "8px",
                fontSize: "0.95rem",
                color: "white",
                outline: "none",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ marginBottom: "0.5rem" }}>
            <input
              type="password"
              placeholder="Password:"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "0.85rem 1rem",
                background: "#c87878",
                border: "none",
                borderRadius: "8px",
                fontSize: "0.95rem",
                color: "white",
                outline: "none",
                boxSizing: "border-box"
              }}
            />
          </div>

          <div style={{ textAlign: "right", marginBottom: "2rem" }}>
            <span
              onClick={() => alert("Reset link sent!")}
              style={{
                color: "#0e0101",
                fontSize: "0.9rem",
                cursor: "pointer",
                textDecoration: "none"
              }}
            >
              forgot password
            </span>
          </div>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={handleLogin}
              style={{
                width: "60%",
                padding: "0.85rem",
                background: "#8878c8",
                color: "white",
                border: "none",
                borderRadius: "10px",
                fontSize: "1rem",
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: "0.5px"
              }}
            >
              Login
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}