import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Surco — Datos y gestión para el campo";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#F7F6F1",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          borderTop: "14px solid #14532D",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              backgroundColor: "#14532D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: 14,
            }}
          >
            <div
              style={{
                width: 10,
                height: 44,
                borderRadius: 5,
                backgroundColor: "#FFFFFF",
                transform: "skewX(-12deg)",
              }}
            />
            <div
              style={{
                width: 10,
                height: 36,
                borderRadius: 5,
                backgroundColor: "#16A34A",
                transform: "skewX(-12deg)",
              }}
            />
            <div
              style={{
                width: 10,
                height: 28,
                borderRadius: 5,
                backgroundColor: "#86EFAC",
                transform: "skewX(-12deg)",
              }}
            />
          </div>
          <span
            style={{
              fontSize: 44,
              fontWeight: 700,
              color: "#111814",
              letterSpacing: "0.04em",
            }}
          >
            surco
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.08,
              color: "#111814",
            }}
          >
            El sistema operativo del campo argentino.
          </div>
          <div
            style={{
              fontSize: 28,
              lineHeight: 1.35,
              color: "#4B5563",
            }}
          >
            Dólar agro, granos, ventana de pulverización, calculadora de dosis y
            suite operativa B2B.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "2px solid #E2E5DF",
            paddingTop: 24,
            fontSize: 22,
            color: "#14532D",
            fontWeight: 600,
          }}
        >
          <span>Datos · Compras · Stock</span>
          <span style={{ color: "#4B5563", fontWeight: 500 }}>surco.ar</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
