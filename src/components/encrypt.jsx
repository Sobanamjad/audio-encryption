import { useState, useRef } from "react";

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

const ShieldLockIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3L4 7v5c0 5 3.5 9.7 8 11 4.5-1.3 8-6 8-11V7L12 3z" />
    <rect x="9" y="11" width="6" height="5" rx="1" />
    <path d="M10 11V9a2 2 0 1 1 4 0v2" />
  </svg>
);

const UploadIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const EyeIcon = ({ show }) =>
  show ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );

const InfoIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

export default function EncryptAudio({ onBack, onSwitchToDecrypt }) {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [passphrase, setPassphrase] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const fileInputRef = useRef();

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) setFile(dropped);
  };

  const handleFileChange = (e) => {
    if (e.target.files[0]) setFile(e.target.files[0]);
  };

  const canEncrypt = file && passphrase.length > 0 && passphrase === confirmPass;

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
      <GridBackground />

      {/* Purple radial glow */}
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
          padding: "24px 40px",
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.7)",
            fontSize: "14px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: 0,
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          Back to Home
        </button>

        <button
          onClick={onSwitchToDecrypt}
          style={{
            background: "none",
            border: "none",
            color: "rgba(255,255,255,0.7)",
            fontSize: "14px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: 0,
          }}
        >
          Decrypt instead
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </header>

      {/* Main */}
      <main
        style={{
          position: "relative",
          zIndex: 10,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "20px 24px 60px",
          gap: "28px",
        }}
      >
        {/* Title block */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "60px",
              height: "60px",
              borderRadius: "16px",
              background: "rgba(255,255,255,0.08)",
              border: "1px solid rgba(255,255,255,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "rgba(167,139,250,0.85)",
            }}
          >
            <ShieldLockIcon />
          </div>
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                fontSize: "32px",
                fontWeight: 700,
                margin: "0 0 6px",
                letterSpacing: "-0.01em",
                color: "#f1f5f9",
                fontFamily: "'Courier New', 'Courier', monospace",
              }}
            >
              Encrypt Audio
            </h1>
            <p style={{ margin: 0, fontSize: "14px", color: "rgba(255,255,255,0.45)", fontWeight: 400 }}>
              Protect your audio file with chaos-based encryption
            </p>
          </div>
        </div>

        {/* Card container */}
        <div style={{ width: "100%", maxWidth: "580px", display: "flex", flexDirection: "column", gap: "16px" }}>

          {/* Drop zone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current.click()}
            style={{
              border: `1.5px dashed ${dragOver ? "rgba(168,85,247,0.6)" : "rgba(255,255,255,0.15)"}`,
              borderRadius: "16px",
              background: dragOver ? "rgba(168,85,247,0.06)" : "rgba(255,255,255,0.03)",
              padding: "48px 24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "12px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
            <div style={{ color: "rgba(255,255,255,0.3)" }}>
              <UploadIcon />
            </div>
            {file ? (
              <p style={{ margin: 0, fontSize: "14px", color: "rgba(168,85,247,0.9)", fontWeight: 500 }}>
                {file.name}
              </p>
            ) : (
              <>
                <p style={{ margin: 0, fontSize: "15px", color: "rgba(255,255,255,0.6)" }}>
                  Drop audio file here or{" "}
                  <span style={{ color: "#60a5fa", fontWeight: 500 }}>browse</span>
                </p>
                <p style={{ margin: 0, fontSize: "13px", color: "rgba(255,255,255,0.3)" }}>
                  MP3 · WAV · FLAC · AAC · any audio format
                </p>
              </>
            )}
          </div>

          {/* Encryption key section */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <p
              style={{
                margin: 0,
                fontSize: "11px",
                fontWeight: 600,
                letterSpacing: "0.12em",
                color: "rgba(255,255,255,0.35)",
                textAlign: "center",
                textTransform: "uppercase",
              }}
            >
              Encryption Key
            </p>

            {/* Passphrase input */}
            <div style={{ position: "relative" }}>
              <input
                type={showPass ? "text" : "password"}
                value={passphrase}
                onChange={(e) => setPassphrase(e.target.value)}
                placeholder="Create a strong passphrase"
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  padding: "14px 48px 14px 18px",
                  fontSize: "14px",
                  color: "#e2e8f0",
                  outline: "none",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.5)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.12)")}
              />
              <button
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute",
                  right: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.35)",
                  cursor: "pointer",
                  padding: 0,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <EyeIcon show={showPass} />
              </button>
            </div>

            {/* Confirm passphrase */}
            <div style={{ position: "relative" }}>
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPass}
                onChange={(e) => setConfirmPass(e.target.value)}
                placeholder="Confirm passphrase"
                style={{
                  width: "100%",
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${
                    confirmPass && passphrase !== confirmPass
                      ? "rgba(239,68,68,0.5)"
                      : "rgba(255,255,255,0.12)"
                  }`,
                  borderRadius: "12px",
                  padding: "14px 48px 14px 18px",
                  fontSize: "14px",
                  color: "#e2e8f0",
                  outline: "none",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                  transition: "border-color 0.2s",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(168,85,247,0.5)")}
                onBlur={(e) =>
                  (e.target.style.borderColor =
                    confirmPass && passphrase !== confirmPass
                      ? "rgba(239,68,68,0.5)"
                      : "rgba(255,255,255,0.12)")
                }
              />
              <button
                onClick={() => setShowConfirm(!showConfirm)}
                style={{
                  position: "absolute",
                  right: "14px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,0.35)",
                  cursor: "pointer",
                  padding: 0,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <EyeIcon show={showConfirm} />
              </button>
            </div>

            {/* Mismatch warning */}
            {confirmPass && passphrase !== confirmPass && (
              <p style={{ margin: 0, fontSize: "12px", color: "rgba(239,68,68,0.8)", paddingLeft: "4px" }}>
                Passphrases do not match
              </p>
            )}

            {/* Info pill */}
            <div
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: "10px",
                padding: "12px 16px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span style={{ color: "rgba(168,85,247,0.7)", flexShrink: 0 }}>
                <InfoIcon />
              </span>
              <span style={{ fontSize: "13px", color: "rgba(168,85,247,0.85)", fontWeight: 400 }}>
                Lorenz attractor · chaos seed · bit-perfect output
              </span>
            </div>
          </div>

          {/* Encrypt button */}
          <button
            disabled={!canEncrypt}
            style={{
              width: "100%",
              padding: "16px",
              borderRadius: "999px",
              border: "none",
              background: canEncrypt
                ? "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)"
                : "rgba(255,255,255,0.08)",
              color: canEncrypt ? "#fff" : "rgba(255,255,255,0.3)",
              fontSize: "15px",
              fontWeight: 600,
              cursor: canEncrypt ? "pointer" : "not-allowed",
              letterSpacing: "0.02em",
              transition: "all 0.2s",
              boxShadow: canEncrypt ? "0 4px 24px rgba(124,58,237,0.35)" : "none",
            }}
          >
            Encrypt File
          </button>
        </div>
      </main>
    </div>
  );
}