import { useState } from "react";
import DecryptAudio from "./components/decrypt";
import EncryptAudio from "./components/encrypt";


const GridBackground = () => (
  <svg
    style={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      opacity: 0.18,
      pointerEvents: "none",
    }}
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#a855f7" strokeWidth="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
  </svg>
);

const WaveformIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <path d="M2 12h2M6 8v8M10 5v14M14 9v6M18 7v10M22 12h2" />
  </svg>
);

const DiamondIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <rect x="3" y="3" width="18" height="18" rx="2" transform="rotate(45 12 12)" />
    <rect x="7" y="7" width="10" height="10" rx="1" transform="rotate(45 12 12)" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3L4 7v5c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V7L12 3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

const steps = [
  { id: 1, icon: <WaveformIcon />, label: "Input" },
  { id: 2, icon: <DiamondIcon />, label: "Cipher", active: true },
  { id: 3, icon: <ShieldIcon />, label: "Output" },
];

export default function M4AudioCipher() {
  const [page, setPage] = useState("home");
  const [hoverEncrypt, setHoverEncrypt] = useState(false);
  const [hoverDecrypt, setHoverDecrypt] = useState(false);


 if (page === "decrypt") {
    return (
      <DecryptAudio
        onBack={() => setPage("home")}
        onSwitchToEncrypt={() => setPage("encrypt")}
      />
    );
  }

  if (page === "encrypt") {
    return (
      <EncryptAudio
        onBack={() => setPage("home")}
        onSwitchToDecrypt={() => setPage("decrypt")}
      />
    );

  
}

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', 'SF Pro Display', system-ui, sans-serif",
        color: "#fff",
      }}
    >
      {/* Grid */}
      <GridBackground />

      {/* Purple radial glow — bottom center */}
      <div
        style={{
          position: "absolute",
          bottom: "-10%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "60vh",
          background: "radial-gradient(ellipse at center, rgba(168,85,247,0.55) 0%, rgba(109,40,217,0.2) 45%, transparent 75%)",
          pointerEvents: "none",
        }}
      />

      {/* Softer white bloom at very bottom */}
      <div
        style={{
          position: "absolute",
          bottom: "-5%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "50vw",
          height: "25vh",
          background: "radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Nav */}
      <header
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 32px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "13px", fontWeight: 600, letterSpacing: "0.02em", color: "#e2e8f0" }}>
            M<sup style={{ fontSize: "9px" }}>4</sup> Audio Cipher
          </span>
        </div>
        <button
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "0.5px solid rgba(255,255,255,0.2)",
            color: "#e2e8f0",
            fontSize: "12px",
            fontWeight: 500,
            padding: "6px 16px",
            borderRadius: "6px",
            cursor: "pointer",
            letterSpacing: "0.02em",
          }}
        >
          Preview
        </button>
      </header>

      {/* Main content */}
      <main
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "40px 24px 80px",
          gap: "48px",
        }}
      >
        {/* Step pipeline */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0",
            width: "100%",
            maxWidth: "480px",
          }}
        >
          {steps.map((step, i) => (
            <div
              key={step.id}
              style={{ display: "flex", alignItems: "center", flex: i < steps.length - 1 ? 1 : "none" }}
            >
              {/* Circle */}
              <div
                style={{
                  width: step.active ? "64px" : "52px",
                  height: step.active ? "64px" : "52px",
                  borderRadius: "50%",
                  background: step.active
                    ? "linear-gradient(135deg, #3d2060 0%, #2a1540 100%)"
                    : "rgba(255,255,255,0.07)",
                  border: step.active
                    ? "1px solid rgba(168,85,247,0.4)"
                    : "1px solid rgba(255,255,255,0.12)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: step.active ? "#c084fc" : "rgba(255,255,255,0.45)",
                  flexShrink: 0,
                  boxShadow: step.active ? "0 0 24px rgba(168,85,247,0.25)" : "none",
                  transition: "all 0.2s",
                }}
              >
                {step.icon}
              </div>

              {/* Connector line */}
              {i < steps.length - 1 && (
                <div
                  style={{
                    flex: 1,
                    height: "1px",
                    background: "rgba(255,255,255,0.12)",
                    margin: "0 2px",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Hero text */}
        <div style={{ textAlign: "center", maxWidth: "600px" }}>
          <h1
            style={{
              fontSize: "clamp(48px, 8vw, 80px)",
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              color: "#f1f5f9",
              margin: "0 0 20px",
            }}
          >
            Sound, Shattered
            <br />
            Natively
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.6,
              margin: 0,
              fontWeight: 400,
            }}
          >
            Cross-platform, bit-perfect audio encryption that bends chaos
            <br />
            theory to protect your privacy
          </p>
        </div>

        {/* CTA buttons */}
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <button
            onClick={() => setPage("encrypt")}
            onMouseEnter={() => setHoverEncrypt(true)}
            onMouseLeave={() => setHoverEncrypt(false)}
            style={{
              background: hoverEncrypt ? "#f8fafc" : "#ffffff",
              color: "#0a0a0f",
              border: "none",
              borderRadius: "999px",
              padding: "14px 36px",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "0.01em",
              transition: "all 0.15s",
              transform: hoverEncrypt ? "scale(1.02)" : "scale(1)",
            }}
          >
            Encrypt
          </button>
          <button
            onClick={() => setPage("decrypt")}
            onMouseEnter={() => setHoverDecrypt(true)}
            onMouseLeave={() => setHoverDecrypt(false)}
            style={{
              background: hoverDecrypt ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.07)",
              color: "#e2e8f0",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: "999px",
              padding: "14px 36px",
              fontSize: "15px",
              fontWeight: 600,
              cursor: "pointer",
              letterSpacing: "0.01em",
              transition: "all 0.15s",
              transform: hoverDecrypt ? "scale(1.02)" : "scale(1)",
            }}
          >
            Decrypt
          </button>
        </div>
      </main>

      {/* Help button */}
      <div
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 20,
        }}
      >
        <button
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "rgba(255,255,255,0.6)",
            fontSize: "16px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ?
        </button>
      </div>
    </div>
  );
}