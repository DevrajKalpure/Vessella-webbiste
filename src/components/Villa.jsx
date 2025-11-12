import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import Villa3DImage from "../assets/images/Villa-3D-View.jpg";

export default function VillaDetail({ villa, onBack }) {
  const [selectedLayer, setSelectedLayer] = useState(null);

  if (!villa) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      style={{
        position: "absolute",
        inset: 0,
        background: "#000",
        overflow: "hidden",
        zIndex: 200,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* 🔙 Back Button */}
      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          background: "#ef3232",
          color: "#fff",
          border: "none",
          borderRadius: "8px",
          padding: "8px 12px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "6px",
          zIndex: 250,
          backdropFilter: "blur(4px)",
        }}
      >
        <ArrowLeft size={16} />
        Back
      </button>

      {/* 🧱 Villa 3D Image with SVG Layers */}
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1920 1080"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", cursor: "default" }}
      >
        {/* Background Image */}
        <image
          href={villa.threeDImg || Villa3DImage}
          x="0"
          y="0"
          width="1920"
          height="1080"
          preserveAspectRatio="xMidYMid meet"
        />

        {/* SVG Layers */}
        {villa.layers && villa.layers.length > 0 ? (
          villa.layers.map((layer, i) => (
            <path
              key={i}
              d={layer.path}
              stroke="rgba(0,255,0,0.9)"
              fill="rgba(0,255,0,0.25)"
              strokeWidth="1.5"
              style={{
                transition: "fill 0.25s ease, stroke 0.25s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.fill = "rgba(0,255,0,0.4)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.fill = "rgba(0,255,0,0.25)")
              }
              onClick={() => setSelectedLayer(layer)}
            />
          ))
        ) : (
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            fill="#fff"
            fontSize="20"
            opacity="0.5"
          >
            No SVG layers found for this villa.
          </text>
        )}
      </svg>

      {/* 🧾 Bottom Info */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          background: "rgba(0,0,0,0.65)",
          backdropFilter: "blur(6px)",
          padding: "16px 24px",
          borderRadius: "12px",
          color: "#fff",
          textAlign: "center",
          width: "auto",
          maxWidth: "90%",
          zIndex: 240,
        }}
      >
        <h3 style={{ margin: 0 }}>Villa No: {villa.no}</h3>
        <p style={{ margin: "4px 0 0 0", fontSize: "14px", opacity: 0.9 }}>
          Orientation: {villa.orientation} • Area: {villa.area}
        </p>
      </motion.div>

      {/* 🪟 Right-Side Info Panel */}
      <AnimatePresence>
        {selectedLayer && (
          <motion.div
            key="layout-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            style={{
              position: "absolute",
              top: 0,
              right: 0,
              width: "420px",
              height: "100%",
              background: "#111",
              color: "#fff",
              zIndex: 260,
              boxShadow: "-4px 0 12px rgba(0,0,0,0.5)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Header with Dynamic Title */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "16px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
                background: "rgba(255,255,255,0.05)",
              }}
            >
              <h3 style={{ margin: 0, fontSize: "18px", color: "#00b0ff" }}>
                {selectedLayer.name || "Selected Layout"}
              </h3>
              <button
                onClick={() => setSelectedLayer(null)}
                style={{
                  background: "#ef3232",
                  border: "none",
                  borderRadius: "50%",
                  width: 28,
                  height: 28,
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Layout Image + Single Title Table */}
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "16px 20px",
              }}
            >
              <img
                src={selectedLayer.img}
                alt={selectedLayer.name}
                style={{
                  width: "100%",
                  borderRadius: "10px",
                  marginBottom: "16px",
                  objectFit: "cover",
                }}
              />

              {/* 🧩 Table with Single Title */}
              {selectedLayer.table && selectedLayer.table.length > 0 ? (
                <div
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "8px",
                    padding: "16px",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  {/* Dynamic table title from villasData.js */}
                  {selectedLayer.tableTitle && (
                    <h4
                      style={{
                        margin: "0 0 10px 0",
                        fontSize: "16px",
                        color: "#00b0ff",
                        borderBottom: "1px solid rgba(255,255,255,0.15)",
                        paddingBottom: "6px",
                      }}
                    >
                      {selectedLayer.tableTitle}
                    </h4>
                  )}

                  {/* Simple List of Table Items */}
                  <ul style={{ margin: 0, paddingLeft: "18px" }}>
                    {selectedLayer.table.map((item, index) => (
                      <li
                        key={index}
                        style={{
                          marginBottom: "6px",
                          fontSize: "14px",
                          lineHeight: "1.6",
                        }}
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p
                  style={{
                    fontSize: "13px",
                    opacity: 0.7,
                    textAlign: "center",
                  }}
                >
                  No data available for this section.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
