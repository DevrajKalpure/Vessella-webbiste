import React, { useEffect, useRef, useState } from "react";
import svgPanZoom from "svg-pan-zoom";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, Plus, Minus, RotateCcw, X } from "lucide-react";
import LayoutImg from "../assets/images/Serene-Master-Plan.jpg";
import villasData from "../data/villasData";
import VillaDetail from "./Villa"; // <-- new component

export default function MasterLayout() {
  const svgRef = useRef(null);
  const zoomGroupRef = useRef(null);
  const panZoomRef = useRef(null);

  const [selectedVilla, setSelectedVilla] = useState(null);
  const [showInfo, setShowInfo] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [activeVillaId, setActiveVillaId] = useState(null);
  const [hoveredVillaId, setHoveredVillaId] = useState(null);

  // NOTE: filteredVillas initially empty. We only highlight when filterApplied === true.
  const [filteredVillas, setFilteredVillas] = useState([]);
  const [filterApplied, setFilterApplied] = useState(false);

  // viewingVilla controls inline "Explore More" page
  const [viewingVilla, setViewingVilla] = useState(null);

  // filters controlled by selects
  const [filters, setFilters] = useState({ orientation: "", area: "" });

  // Options for dropdowns (derived from data)
  const orientationOptions = Array.from(
    new Set(villasData.map((v) => (v.orientation || "").trim()))
  ).filter(Boolean);
  const areaOptions = Array.from(
    new Set(villasData.map((v) => (v.area || "").trim()))
  ).filter(Boolean);

  // Initialize svg-pan-zoom once
  useEffect(() => {
    if (!svgRef.current) return;
    const instance = svgPanZoom(svgRef.current, {
      zoomEnabled: true,
      controlIconsEnabled: false,
      fit: true,
      center: true,
      minZoom: 0.5,
      maxZoom: 10,
      panEnabled: true,
      dblClickZoomEnabled: true,
    });
    panZoomRef.current = instance;

    // ensure svg allows pointer events
    svgRef.current.style.pointerEvents = "all";

    return () => {
      instance.destroy();
      panZoomRef.current = null;
    };
  }, []);

  // Ensure new path elements are clickable after render (runs after filteredVillas/ mount)
  useEffect(() => {
    requestAnimationFrame(() => {
      try {
        if (!zoomGroupRef.current) return;
        zoomGroupRef.current.querySelectorAll("path").forEach((p) => {
          p.style.pointerEvents = "auto"; // allow hover even when fill is transparent
        });
      } catch (e) {
        // ignore
      }
    });
  }, [filteredVillas, filterApplied]);

  // Click handlers
  const handleVillaClick = (villa) => {
    setSelectedVilla(villa);
    setActiveVillaId(villa.id);
  };
  const handlePopupClose = () => {
    setSelectedVilla(null);
    setActiveVillaId(null);
  };

  // Zoom controls
  const handleZoomIn = () => panZoomRef.current?.zoomIn();
  const handleZoomOut = () => panZoomRef.current?.zoomOut();
  const handleZoomReset = () => {
    if (panZoomRef.current) {
      panZoomRef.current.resetZoom();
      panZoomRef.current.fit();
      panZoomRef.current.center();
    }
  };

  // Auto filter helper
  const handleAutoFilter = (orientationValue, areaValue) => {
    const orientation = (orientationValue || "").trim().toLowerCase();
    const area = (areaValue || "").trim().toLowerCase();

    // If both filters empty → reset
    if (!orientation && !area) {
      setFilteredVillas([]);
      setFilterApplied(false);
      return;
    }

    const filtered = villasData.filter((villa) => {
      const villaOrientation = (villa.orientation || "").trim().toLowerCase();
      const villaArea = (villa.area || "").trim().toLowerCase();

      const orientationMatch = orientation
        ? villaOrientation === orientation
        : true;

      const areaMatch = area
        ? villaArea === area ||
        villaArea.replace(/[^\d]/g, "").includes(area.replace(/[^\d]/g, ""))
        : true;

      return orientationMatch && areaMatch;
    });

    setFilteredVillas(filtered);
    setFilterApplied(true);
  };

  // Clear filters — resets selects and disables highlighting
  const clearFilters = () => {
    setFilters({ orientation: "", area: "" });
    setFilteredVillas([]);
    setFilterApplied(false);
  };

  // Color logic
  const isVillaFiltered = (villaId) =>
    filterApplied && filteredVillas.some((v) => String(v.id) === String(villaId));

  const getVillaStroke = (villa) => {
    const isActive = activeVillaId === villa.id;
    const isHovered = hoveredVillaId === villa.id;
    const filtered = isVillaFiltered(villa.id);

    if (isActive) return villa.status === "sold" ? "#ff000059" : "#00ff0059";
    if (isHovered) return villa.status === "sold" ? "#ff000059" : "#00ff0059";
    if (filtered) return villa.status === "sold" ? "#ff000059" : "#00ff0059";
    return "transparent";
  };

  const getVillaFill = (villa) => {
    const isActive = activeVillaId === villa.id;
    const isHovered = hoveredVillaId === villa.id;
    const isSold = villa.status === "sold";
    const filtered = isVillaFiltered(villa.id);

    if (isActive) return isSold ? "#ff000059" : "#00b05073";
    if (isHovered) return isSold ? "#ff000059" : "#00ff0059";
    if (filtered) return isSold ? "#ff000040" : "#00ff0040";
    return "transparent";
  };

  return (
    <div style={{ width: "100%", height: "100vh", position: "relative", background: "#000" }}>
      {/* Controls */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 50,
          zIndex: 60,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          alignItems: "flex-end",
        }}
      >
        {/* Info */}
        <motion.button onClick={() => setShowInfo((s) => !s)} whileHover={{ scale: 1.06 }} style={{ ...controlButtonStyle, background: "#4b5563" }}>
          i
        </motion.button>

        {/* Filter */}
        <motion.button onClick={() => setShowFilter((s) => !s)} whileHover={{ scale: 1.06 }} style={controlButtonStyle}>
          <SlidersHorizontal size={18} />
        </motion.button>

        {/* Zoom controls */}
        <motion.button onClick={handleZoomIn} whileHover={{ scale: 1.06 }} style={controlButtonStyle}>
          <Plus size={18} />
        </motion.button>
        <motion.button onClick={handleZoomOut} whileHover={{ scale: 1.06 }} style={controlButtonStyle}>
          <Minus size={18} />
        </motion.button>
        <motion.button onClick={handleZoomReset} whileHover={{ scale: 1.06 }} style={controlButtonStyle}>
          <RotateCcw size={18} />
        </motion.button>
      </div>

      {/* SVG with background image and a safe group for villa paths */}
      <svg ref={svgRef} width="100%" height="100%" viewBox="0 0 1920 1080" xmlns="http://www.w3.org/2000/svg" style={{ display: "block", cursor: "grab" }}>
        <image href={LayoutImg} x="0" y="0" width="1920" height="1080" preserveAspectRatio="xMidYMid meet" />

        <g ref={zoomGroupRef}>
          {villasData.map((villa) => (
            <path
              key={villa.id}
              d={villa.path}
              transform={`translate(${villa.x || 0}, ${villa.y || 0}) scale(${villa.scale || 1})`}
              stroke={getVillaStroke(villa)}
              fill={getVillaFill(villa)}
              strokeWidth="1"
              style={{
                cursor: "pointer",
                transition: "fill .18s ease, stroke .18s ease, filter .18s ease",
                pointerEvents: "auto",
              }}
              onMouseEnter={() => setHoveredVillaId(villa.id)}
              onMouseLeave={() => setHoveredVillaId(null)}
              onClick={(e) => {
                e.stopPropagation();
                handleVillaClick(villa);
              }}
            />
          ))}
        </g>
      </svg>

      {/* Villa Popup */}
      <AnimatePresence>
        {selectedVilla && !viewingVilla && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.18 }} style={popupStyle}>
            <button
              onClick={handlePopupClose}
              style={{
                position: "absolute",
                top: 10,
                right: 10,
                background: selectedVilla.status === "sold" ? "#ff4d4d" : "#00b050",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: 28,
                height: 28,
                cursor: "pointer",
              }}
            >
              ✕
            </button>

            <img src={selectedVilla.img} alt={`Villa ${selectedVilla.no}`} style={{ width: "100%", height: 300, objectFit: "cover", borderRadius: 16, marginBottom: 10 }} />

            <div style={{ color: "#fff", textAlign: "left" }}>
              <h3 style={{ margin: "0 0 6px 0" }}>Villa No: {selectedVilla.no}</h3>
              <div style={{ fontSize: 14 }}>
                <div>Orientation: {selectedVilla.orientation}</div>
                <div>Type: {selectedVilla.type}</div>
                <div>Area: {selectedVilla.area}</div>
                <div style={{ color: selectedVilla.status === "sold" ? "#ff4d4d" : "#00b050" }}>
                  Status: {selectedVilla.status === "sold" ? "Sold" : "Available"}
                </div>
              </div>
            </div>

            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button style={popupButtonDark} onClick={() => alert(`Callback requested for Villa ${selectedVilla.no}`)}>
                Callback
              </button>
              <button
                style={popupButtonBlue}
                onClick={() => {
                  // Open the inline explore page (no URL change)
                  setViewingVilla(selectedVilla);
                }}
              >
                Explore More
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filter popup */}
      <AnimatePresence>
        {showFilter && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }} style={filterPopupStyle}>
            {/* red close button */}
            <button onClick={() => setShowFilter(false)} style={{ position: "absolute", top: 8, right: 10, background: "#ef3232", color: "#fff", border: "none", borderRadius: "50%", width: 25, height: 25, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
              <X size={14} />
            </button>

            <h4 style={{ margin: "0 0 8px 0", color: "#2e4b65" }}>Filter</h4>

            {/* Orientation Block Select */}
            <div style={{ marginBottom: "10px" }}>
              <p style={{ margin: "6px 0", fontSize: "13px", color: "#333" }}>Orientation:</p>
              <div style={blockGridStyle}>
                {orientationOptions.map((o) => {
                  const isSelected = filters.orientation === o;

                  return (
                    <div
                      key={o}
                      onClick={() => {
                        const newOrientation = filters.orientation === o ? "" : o;
                        setFilters((s) => ({ ...s, orientation: newOrientation }));
                        handleAutoFilter(newOrientation, filters.area);
                      }}
                      style={{
                        ...blockOptionStyle,
                        borderColor: isSelected ? "#00b050" : "#ccc",
                        backgroundColor: isSelected ? "#eaffea" : "#fff",
                        color: isSelected ? "#00b050" : "#333",
                      }}
                    >
                      {o}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Area Block Select */}
            <div style={{ marginBottom: "10px" }}>
              <p style={{ margin: "6px 0", fontSize: "13px", color: "#333" }}>Area:</p>
              <div style={blockGridStyle}>
                {areaOptions.map((a) => {
                  const isSelected = filters.area === a;
                  return (
                    <div
                      key={a}
                      onClick={() => {
                        const newArea = filters.area === a ? "" : a;
                        setFilters((s) => ({ ...s, area: newArea }));
                        handleAutoFilter(filters.orientation, newArea);
                      }}
                      style={{
                        ...blockOptionStyle,
                        borderColor: isSelected ? "#00b050" : "#ccc",
                        backgroundColor: isSelected ? "#eaffea" : "#fff",
                        color: isSelected ? "#00b050" : "#333",
                      }}
                    >
                      {a}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Clear Button */}
            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <button onClick={clearFilters} style={resetButtonStyle}>
                Clear
              </button>
            </div>

            {/* Result Count */}
            {filterApplied && (
              <div style={{ marginTop: 10, fontSize: 13, color: "#333" }}>
                Showing {filteredVillas.length} result{filteredVillas.length !== 1 ? "s" : ""}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Info box */}
      <AnimatePresence>
        {showInfo && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }} style={infoBoxStyle}>
            <p style={{ margin: 0 }}>You can zoom and pan around this SVG!</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Inline Explore page (VillaDetail) - rendered on top, no URL change */}
      <AnimatePresence>{viewingVilla && <VillaDetail villa={viewingVilla} onBack={() => setViewingVilla(null)} />}</AnimatePresence>
    </div>
  );
}

/* ---------- Styles ---------- */
const controlButtonStyle = {
  background: "#2e4b65",
  color: "#fff",
  border: "none",
  borderRadius: 50,
  width: 40,
  height: 40,
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const popupStyle = {
  position: "absolute",
  top: "30%",
  right: "7%",
  transform: "translate(-50%, -50%)",
  background: "rgba(0, 0, 0, 0.5)",
  backdropFilter: "blur(8px)",
  borderRadius: 24,
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  padding: 16,
  width: 360,
  height: "auto",
  zIndex: 80,
};

const popupButtonDark = {
  flex: 1,
  background: "#2e4b65",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: 10,
  cursor: "pointer",
};
const popupButtonBlue = {
  flex: 1,
  background: "#049CDD",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: 10,
  cursor: "pointer",
};

const filterPopupStyle = {
  position: "absolute",
  top: 80,
  right: 100,
  background: "#fff",
  borderRadius: 12,
  padding: 16,
  boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
  zIndex: 90,
  width: 260,
};

const blockGridStyle = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fill, minmax(80px, 1fr))",
  gap: "6px",
};

const blockOptionStyle = {
  padding: "6px 10px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  textAlign: "center",
  cursor: "pointer",
  fontSize: "13px",
  userSelect: "none",
  transition: "all 0.2s ease",
};

const labelStyle = { display: "block", fontSize: 13, color: "#333", marginTop: 8 };

const selectStyle = {
  width: "100%",
  padding: 8,
  marginTop: 6,
  marginBottom: 6,
  borderRadius: 6,
  border: "1px solid #ccc",
};

const resetButtonStyle = { flex: 1, background: "#ef3232", color: "#fff", border: "none", borderRadius: 8, padding: 8, cursor: "pointer" };

const infoBoxStyle = { position: "absolute", top: 15, right: 100, background: "#fff", borderRadius: 10, padding: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.15)", zIndex: 70 };
