(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var FONT_STACK = "'Nunito','Segoe UI',Arial,sans-serif";

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function svgToDataUri(svgStr) {
    var clean = String(svgStr || "").replace(/\s{2,}/g, " ").trim();
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(clean);
  }

  var COLOR_MAP = {
    red: "#EF4444",
    "đỏ": "#EF4444",
    blue: "#3B82F6",
    "xanh dương": "#3B82F6",
    "xanh lam": "#2563EB",
    yellow: "#FACC15",
    "vàng": "#FACC15",
    green: "#22C55E",
    "xanh lá": "#22C55E",
    "xanh lục": "#16A34A",
    orange: "#F97316",
    "cam": "#F97316",
    purple: "#8B5CF6",
    "tím": "#8B5CF6",
    pink: "#EC4899",
    "hồng": "#EC4899",
    white: "#FFFFFF",
    "trắng": "#FFFFFF",
    black: "#1E293B",
    "đen": "#1E293B",
    brown: "#92400E",
    "nâu": "#92400E"
  };

  function resolveColor(c, fallback) {
    if (!c) return fallback || "#3B82F6";
    var low = String(c).trim().toLowerCase();
    if (COLOR_MAP[low]) return COLOR_MAP[low];
    return String(c);
  }

  // ==================== ICON VECTOR 2.5D CHO ĐẾM & CẢNH ====================
  function buildItemVectorGroup(emoji) {
    var e = String(emoji || "");
    if (window.DaoOptionArt && window.DaoOptionArt._iconByEmoji) {
      return window.DaoOptionArt._iconByEmoji(e)(0, 0, 1);
    }
    if (e.indexOf("🍎") !== -1) {
      return '<ellipse cx="24" cy="43" rx="13" ry="3.5" fill="rgba(15,23,42,0.14)"/>' +
        '<path d="M24 14 C14 13, 8 21, 10 31 C12 39, 19 42, 24 40 C29 42, 36 39, 38 31 C40 21, 34 13, 24 14 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>' +
        '<path d="M16 19 C13 22, 13 28, 16 32" stroke="rgba(255,255,255,0.55)" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M24 14 C24 9, 26 7, 29 6" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M24 12 C28 7, 35 7, 36 12 C32 15, 27 14, 24 12 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>';
    }
    if (e.indexOf("🥕") !== -1) {
      return '<ellipse cx="24" cy="43" rx="11" ry="3.2" fill="rgba(15,23,42,0.14)"/>' +
        '<path d="M24 14 C20 6, 28 5, 25 14 M24 14 C29 7, 36 9, 27 15 M23 14 C18 9, 13 11, 21 15" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M16 17 C16 14, 32 14, 32 17 L26 41 C25 43, 23 43, 22 41 Z" fill="#F97316" stroke="#C2410C" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M19 22 H24 M21 28 H26" stroke="#FED7AA" stroke-width="2" stroke-linecap="round"/>';
    }
    if (e.indexOf("🐦") !== -1) {
      return '<ellipse cx="24" cy="43" rx="12" ry="3" fill="rgba(15,23,42,0.14)"/>' +
        '<ellipse cx="24" cy="27" rx="13" ry="11" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>' +
        '<circle cx="17" cy="21" r="8" fill="#0EA5E9" stroke="#0284C7" stroke-width="2"/>' +
        '<path d="M23 26 C31 23, 36 28, 30 33 C25 35, 21 31, 23 26 Z" fill="#BAE6FD"/>' +
        '<polygon points="9,20 4,22 10,24" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>' +
        '<circle cx="15" cy="19" r="2" fill="#0F172A"/>';
    }
    if (e.indexOf("🎈") !== -1) {
      return '<path d="M24 34 Q27 39 22 44" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="24" cy="20" rx="12" ry="14" fill="#EC4899" stroke="#FFFFFF" stroke-width="2"/>' +
        '<ellipse cx="19" cy="14" rx="3" ry="5" fill="rgba(255,255,255,0.45)" transform="rotate(-18 19 14)"/>';
    }
    if (e.indexOf("🖍") !== -1 || e.indexOf("✏") !== -1) {
      return '<g transform="rotate(-28 24 24)">' +
        '<rect x="18" y="13" width="12" height="26" rx="2" fill="#3B82F6" stroke="#1E293B" stroke-width="1.8"/>' +
        '<polygon points="18,13 24,4 30,13" fill="#3B82F6" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<rect x="18" y="18" width="12" height="4" fill="rgba(255,255,255,0.6)"/>' +
        "</g>";
    }
    return '<ellipse cx="24" cy="43" rx="12" ry="3.2" fill="rgba(15,23,42,0.14)"/>' +
      '<polygon points="24,6 29.5,17 41.5,18.8 32.8,27.2 34.8,39.2 24,33.5 13.2,39.2 15.2,27.2 6.5,18.8 18.5,17" fill="#FACC15" stroke="#D97706" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<polygon points="24,9 27.8,17.5 24,23 19.5,18" fill="rgba(255,255,255,0.48)"/>';
  }

  function renderVectorItemImg(emoji, size, crossed) {
    var s = size || 40;
    var g = buildItemVectorGroup(emoji);
    var crossSvg = crossed
      ? '<line x1="8" y1="8" x2="40" y2="40" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>' +
        '<line x1="40" y1="8" x2="8" y2="40" stroke="#EF4444" stroke-width="4.5" stroke-linecap="round"/>'
      : "";
    var svg = '<svg xmlns="' + SVG_NS + '" width="' + s + '" height="' + s + '" viewBox="0 0 48 48" fill="none">' + g + crossSvg + "</svg>";
    return '<img class="vis-count-vector' + (crossed ? " is-crossed" : "") + '" src="' + svgToDataUri(svg) + '" width="' + s + '" height="' + s + '" alt="' + escHtml(emoji || "vật phẩm") + '" />';
  }

  function renderSubjectIcon(iconKey, size) {
    var s = size || 44;
    var key = String(iconKey || "math").toLowerCase();

    var icons = {
      math: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#93C5FD"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#DBEAFE" stroke="#FFFFFF" stroke-width="2"/>' +
        '<rect x="13" y="13" width="18" height="18" rx="5" fill="#3B82F6"/>' +
        '<path d="M22 17v10M17 22h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="33" y="13" width="18" height="18" rx="5" fill="#F59E0B"/>' +
        '<path d="M37 22h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="13" y="33" width="18" height="18" rx="5" fill="#10B981"/>' +
        '<path d="M18 38l8 8M26 38l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="33" y="33" width="18" height="18" rx="5" fill="#8B5CF6"/>' +
        '<path d="M37 39h10M37 45h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        "</svg>",

      vietnamese: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#FCA5A5"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#FEE2E2" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M14 20c0-3 3-5 6-5h12v34H18c-2 0-4 1-4 3V20z" fill="#EF4444"/>' +
        '<path d="M50 20c0-3-3-5-6-5H32v34h14c2 0 4 1 4 3V20z" fill="#F87171"/>' +
        '<path d="M19 25h8M19 32h8M37 25h8M37 32h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="46" cy="44" r="9" fill="#FBBF24" stroke="#fff" stroke-width="2"/>' +
        '<text x="46" y="48" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11" font-weight="800" fill="#78350F">A</text>' +
        "</svg>",

      english: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#7DD3FC"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="2"/>' +
        '<circle cx="29" cy="34" r="16" fill="#0EA5E9"/>' +
        '<ellipse cx="29" cy="34" rx="7" ry="16" stroke="#BAE6FD" stroke-width="2.2"/>' +
        '<path d="M13 34h32M16 26h26M16 42h26" stroke="#BAE6FD" stroke-width="2"/>' +
        '<rect x="31" y="11" width="24" height="16" rx="8" fill="#F59E0B" stroke="#fff" stroke-width="2"/>' +
        '<text x="43" y="22" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="9" font-weight="800" fill="#fff">ABC</text>' +
        "</svg>",

      nature: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#6EE7B7"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#D1FAE5" stroke="#FFFFFF" stroke-width="2"/>' +
        '<circle cx="45" cy="19" r="7" fill="#FBBF24"/>' +
        '<path d="M16 47c0-15 11-26 28-26 0 17-11 26-28 26z" fill="#10B981"/>' +
        '<path d="M16 47c6-7 13-13 22-18" stroke="#ECFDF5" stroke-width="2.8" stroke-linecap="round"/>' +
        "</svg>",

      science: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#67E8F9"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#CFFAFE" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M26 14h12v11l11 19c2 3 0 7-4 7H19c-4 0-6-4-4-7l11-19V14z" fill="#06B6D4" stroke="#0E7490" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M21 38h22l4 8c1 2 0 4-2 4H19c-2 0-3-2-2-4l4-8z" fill="#22D3EE"/>' +
        '<circle cx="29" cy="43" r="2.5" fill="#fff"/>' +
        '<circle cx="37" cy="41" r="2" fill="#fff"/>' +
        '<path d="M24 14h16" stroke="#0E7490" stroke-width="3" stroke-linecap="round"/>' +
        "</svg>",

      history_geo: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#FCD34D"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#FEF3C7" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M14 18l12-4 12 4 12-4v32l-12 4-12-4-12 4V18z" fill="#F59E0B" stroke="#B45309" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M26 14v32M38 18v32" stroke="#FEF3C7" stroke-width="2"/>' +
        '<circle cx="44" cy="42" r="9" fill="#EF4444" stroke="#fff" stroke-width="2"/>' +
        '<path d="M44 37l1.4 3.2 3.4.4-2.5 2.2.7 3.3L44 44.4l-3 1.7.7-3.3-2.5-2.2 3.4-.4z" fill="#FDE047"/>' +
        "</svg>",

      it_tech: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#A5B4FC"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#E0E7FF" stroke="#FFFFFF" stroke-width="2"/>' +
        '<rect x="13" y="16" width="38" height="26" rx="5" fill="#6366F1" stroke="#4338CA" stroke-width="2.4"/>' +
        '<rect x="17" y="20" width="30" height="17" rx="3" fill="#EEF2FF"/>' +
        '<path d="M24 28l4-4M24 28l4 4M40 28l-4-4M40 28l-4 4M33 23l-2 10" stroke="#4F46E5" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M26 42l-2 6h16l-2-6" fill="#4338CA"/>' +
        '<rect x="20" y="47" width="24" height="4" rx="2" fill="#4338CA"/>' +
        "</svg>",

      ethics: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#FCD34D"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#FEF3C7" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M32 50S14 39 14 25c0-6 4.8-11 10.5-11 3.3 0 6.1 1.6 7.5 4.2C33.4 15.6 36.2 14 39.5 14 45.2 14 50 19 50 25c0 14-18 25-18 25z" fill="#F43F5E"/>' +
        '<path d="M32 23l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#FDE047"/>' +
        "</svg>",

      art: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#F9A8D4"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#FCE7F3" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M32 13c11 0 19 8 19 18 0 6-4 9-8 9h-4c-2 0-3 1-3 3 0 2 1 3 1 5 0 3-3 5-7 5-10 0-17-8-17-19 0-12 8-21 19-21z" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.4"/>' +
        '<circle cx="24" cy="25" r="3.6" fill="#EF4444"/>' +
        '<circle cx="34" cy="22" r="3.6" fill="#F59E0B"/>' +
        '<circle cx="42" cy="28" r="3.6" fill="#10B981"/>' +
        '<circle cx="23" cy="36" r="3.6" fill="#3B82F6"/>' +
        "</svg>",

      pe: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#5EEAD4"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#CCFBF1" stroke="#FFFFFF" stroke-width="2"/>' +
        '<circle cx="32" cy="32" r="17" fill="#FFFFFF" stroke="#0D9488" stroke-width="3"/>' +
        '<polygon points="32,22 39,27 36,36 28,36 25,27" fill="#14B8A6"/>' +
        '<path d="M32 22v-7M39 27l7-3M36 36l5 7M28 36l-5 7M25 27l-7-3" stroke="#0D9488" stroke-width="2.4" stroke-linecap="round"/>' +
        "</svg>",

      exp: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#C4B5FD"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#EDE9FE" stroke="#FFFFFF" stroke-width="2"/>' +
        '<circle cx="32" cy="33" r="17" fill="#8B5CF6" stroke="#6D28D9" stroke-width="2.5"/>' +
        '<circle cx="32" cy="33" r="13" fill="#F5F3FF"/>' +
        '<polygon points="39,25 34,35 25,40 30,30" fill="#EF4444"/>' +
        '<polygon points="39,25 30,30 34,35" fill="#F59E0B"/>' +
        '<circle cx="32" cy="33" r="2.2" fill="#4C1D95"/>' +
        "</svg>",

      lifeskills: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="8" width="52" height="52" rx="16" fill="#6EE7B7"/>' +
        '<rect x="6" y="5" width="52" height="52" rx="16" fill="#D1FAE5" stroke="#FFFFFF" stroke-width="2"/>' +
        '<path d="M32 12l16 6v13c0 11-7 19-16 22-9-3-16-11-16-22V18l16-6z" fill="#10B981" stroke="#047857" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M25 33l5 5 10-11" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        "</svg>"
    };

    if (key === "tnxh") key = "nature";
    if (key === "music" || key === "nghe_thuat") key = "art";
    if (key === "it" || key === "tech") key = "it_tech";
    return icons[key] || icons.math;
  }

  function renderCountGroup(emoji, count, crossed) {
    var safeCount = Math.max(0, Math.min(24, Number(count) || 0));
    var items = [];
    for (var i = 0; i < safeCount; i++) {
      items.push(
        '<span class="vis-count-item' + (crossed ? " is-crossed" : "") + '">' +
        renderVectorItemImg(emoji || "🍎", 40, crossed) +
        "</span>"
      );
    }
    if ((Number(count) || 0) > 24) {
      items.push('<span class="vis-count-badge">×' + Number(count) + "</span>");
    }
    return '<div class="vis-count-group">' + items.join("") + "</div>";
  }

  function renderClockSvg(hour, minute) {
    var h = Number(hour) || 0;
    var m = Number(minute) || 0;
    var hourAngle = ((h % 12) * 30) + (m * 0.5);
    var minAngle = m * 6;
    var nums = [];
    for (var i = 1; i <= 12; i++) {
      var rad = (i * 30 - 90) * Math.PI / 180;
      var x = 86 + Math.cos(rad) * 53;
      var y = 84 + Math.sin(rad) * 53 + 4;
      nums.push('<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11.5" font-weight="800" fill="#1E293B">' + i + "</text>");
    }
    var ticks = [];
    for (var t = 0; t < 12; t++) {
      var tr = (t * 30 - 90) * Math.PI / 180;
      var x1 = 86 + Math.cos(tr) * 65;
      var y1 = 84 + Math.sin(tr) * 65;
      var x2 = 86 + Math.cos(tr) * 70;
      var y2 = 84 + Math.sin(tr) * 70;
      ticks.push('<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + (t % 3 === 0 ? "#0284C7" : "#94A3B8") + '" stroke-width="' + (t % 3 === 0 ? "3" : "2") + '" stroke-linecap="round"/>');
    }
    var svg = '<svg xmlns="' + SVG_NS + '" class="vis-svg-clock" width="172" height="172" viewBox="0 0 172 172" role="img" aria-label="Đồng hồ minh họa">' +
      '<ellipse cx="86" cy="160" rx="58" ry="8" fill="rgba(15,23,42,0.14)"/>' +
      '<circle cx="86" cy="89" r="74" fill="#0284C7"/>' +
      '<circle cx="86" cy="84" r="74" fill="#38BDF8" stroke="#FFFFFF" stroke-width="4"/>' +
      '<circle cx="86" cy="84" r="67" fill="#FFFFFF"/>' +
      ticks.join("") +
      nums.join("") +
      '<g transform="rotate(' + hourAngle.toFixed(1) + ' 86 84)">' +
      '<line x1="86" y1="88" x2="86" y2="50" stroke="#1E293B" stroke-width="6" stroke-linecap="round"/>' +
      "</g>" +
      '<g transform="rotate(' + minAngle.toFixed(1) + ' 86 84)">' +
      '<line x1="86" y1="90" x2="86" y2="30" stroke="#EF4444" stroke-width="3.8" stroke-linecap="round"/>' +
      "</g>" +
      '<circle cx="86" cy="84" r="5.5" fill="#FACC15" stroke="#1E293B" stroke-width="2"/>' +
      "</svg>";
    return '<img class="vis-svg-clock-img" src="' + svgToDataUri(svg) + '" width="172" height="172" alt="Đồng hồ minh họa" />';
  }

  function renderShapeSvg(visual) {
    var shape = (visual.shape || "circle").toLowerCase();
    var color = resolveColor(visual.color, "#3B82F6");
    var body = '<ellipse cx="100" cy="130" rx="64" ry="8" fill="rgba(15,23,42,0.12)"/>';
    switch (shape) {
      case "circle":
        body += '<circle cx="100" cy="74" r="50" fill="' + color + '" opacity="0.32"/>' +
          '<circle cx="100" cy="68" r="50" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="5"/>';
        break;
      case "square":
        body += '<rect x="54" y="28" width="92" height="92" rx="10" fill="' + color + '" opacity="0.25"/>' +
          '<rect x="54" y="22" width="92" height="92" rx="10" fill="' + color + '" fill-opacity="0.26" stroke="' + color + '" stroke-width="5"/>';
        break;
      case "rectangle":
        body += '<rect x="30" y="38" width="140" height="74" rx="10" fill="' + color + '" opacity="0.25"/>' +
          '<rect x="30" y="32" width="140" height="74" rx="10" fill="' + color + '" fill-opacity="0.26" stroke="' + color + '" stroke-width="5"/>';
        break;
      case "triangle":
        body += '<polygon points="100,24 156,118 44,118" fill="' + color + '" opacity="0.24" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>' +
          '<polygon points="100,18 156,112 44,112" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
        break;
      case "trapezoid":
        body += '<polygon points="64,32 136,32 162,114 38,114" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
        break;
      case "rhombus":
        body += '<polygon points="100,18 158,68 100,118 42,68" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
        break;
      case "cube":
        body += '<polygon points="54,48 118,48 118,112 54,112" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>' +
          '<polygon points="54,48 84,24 148,24 118,48" fill="' + color + '" fill-opacity="0.16" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>' +
          '<polygon points="118,48 148,24 148,88 118,112" fill="' + color + '" fill-opacity="0.38" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>' +
          '<line x1="84" y1="24" x2="84" y2="88" stroke="' + color + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
          '<line x1="54" y1="112" x2="84" y2="88" stroke="' + color + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
          '<line x1="84" y1="88" x2="148" y2="88" stroke="' + color + '" stroke-width="2.5" stroke-dasharray="4 4"/>';
        break;
      case "cylinder":
        body += '<path d="M64 40 V102 A36 12 0 0 0 136 102 V40 Z" fill="' + color + '" fill-opacity="0.28" stroke="' + color + '" stroke-width="4"/>' +
          '<ellipse cx="100" cy="40" rx="36" ry="12" fill="' + color + '" fill-opacity="0.18" stroke="' + color + '" stroke-width="4"/>';
        break;
      case "right_angle":
        body += '<path d="M56 28v82h92" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="56" y="88" width="22" height="22" fill="#EF4444" fill-opacity="0.25" stroke="#EF4444" stroke-width="3"/>';
        break;
      case "acute_angle":
        body += '<path d="M138 30 L56 108 H152" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
        break;
      case "obtuse_angle":
        body += '<path d="M46 34 L100 108 H164" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
        break;
      case "straight_angle":
        body += '<line x1="32" y1="74" x2="168" y2="74" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="74" r="6" fill="#EF4444"/>';
        break;
      case "parallel":
        body += '<line x1="40" y1="50" x2="160" y2="50" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/><line x1="40" y1="90" x2="160" y2="90" stroke="#10B981" stroke-width="6" stroke-linecap="round"/>';
        break;
      case "perpendicular":
        body += '<line x1="40" y1="98" x2="160" y2="98" stroke="' + color + '" stroke-width="6" stroke-linecap="round"/><line x1="100" y1="26" x2="100" y2="118" stroke="#EC4899" stroke-width="6" stroke-linecap="round"/>';
        break;
      default:
        body += '<polygon points="100,18 152,56 132,114 68,114 48,56" fill="' + color + '" fill-opacity="0.26" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
    }
    var svg = '<svg xmlns="' + SVG_NS + '" width="200" height="142" viewBox="0 0 200 142" fill="none">' + body + "</svg>";
    var labelHtml = visual.label ? '<div class="vis-caption">' + escHtml(visual.label) + "</div>" : "";
    return '<div class="vis-shape-wrap"><img class="vis-shape-img" src="' + svgToDataUri(svg) + '" width="200" height="142" alt="Hình học minh họa" />' + labelHtml + "</div>";
  }

  function renderFractionSvg(visual) {
    var den = Math.max(1, Math.min(24, Number(visual.den) || 4));
    var num = Math.max(0, Math.min(den, Number(visual.num) || 1));
    var color = resolveColor(visual.color, "#8B5CF6");

    if (den > 12) {
      var cells = [];
      var w = 220 / den;
      for (var i = 0; i < den; i++) {
        cells.push('<rect x="' + (10 + i * w).toFixed(1) + '" y="22" width="' + w.toFixed(1) + '" height="46" fill="' + (i < num ? color : "#F1F5F9") + '" stroke="#334155" stroke-width="2"/>');
      }
      var barSvg = '<svg xmlns="' + SVG_NS + '" width="240" height="90" viewBox="0 0 240 90">' + cells.join("") + "</svg>";
      return '<img class="vis-fraction-img" src="' + svgToDataUri(barSvg) + '" width="240" height="90" alt="Phân số minh họa" />';
    }

    var cx = 86, cy = 82, r = 64;
    var slices = [];
    if (den === 1) {
      slices.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + (num >= 1 ? color : "#F1F5F9") + '" stroke="#334155" stroke-width="3"/>');
    } else {
      for (var k = 0; k < den; k++) {
        var a1 = (k * 2 * Math.PI / den) - Math.PI / 2;
        var a2 = ((k + 1) * 2 * Math.PI / den) - Math.PI / 2;
        var x1 = cx + r * Math.cos(a1);
        var y1 = cy + r * Math.sin(a1);
        var x2 = cx + r * Math.cos(a2);
        var y2 = cy + r * Math.sin(a2);
        var largeArc = (a2 - a1) > Math.PI ? 1 : 0;
        var d = "M " + cx + " " + cy + " L " + x1.toFixed(2) + " " + y1.toFixed(2) + " A " + r + " " + r + " 0 " + largeArc + " 1 " + x2.toFixed(2) + " " + y2.toFixed(2) + " Z";
        slices.push('<path d="' + d + '" fill="' + (k < num ? color : "#F1F5F9") + '" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>');
      }
    }
    var pieSvg = '<svg xmlns="' + SVG_NS + '" width="172" height="170" viewBox="0 0 172 170" role="img" aria-label="Phân số minh họa">' +
      '<ellipse cx="86" cy="156" rx="56" ry="8" fill="rgba(15,23,42,0.14)"/>' +
      '<circle cx="86" cy="87" r="66" fill="#CBD5E1"/>' +
      slices.join("") +
      '<circle cx="86" cy="82" r="64" fill="none" stroke="#334155" stroke-width="2.5"/>' +
      "</svg>";
    return '<img class="vis-fraction-img" src="' + svgToDataUri(pieSvg) + '" width="172" height="170" alt="Phân số minh họa" />';
  }

  function renderMapVnSvg(visual) {
    var hl = (visual.highlight || "all").toLowerCase();
    var cNorth = hl === "north" || hl === "all" ? "#EF4444" : "#CBD5E1";
    var cCentral = hl === "central" || hl === "all" ? "#F59E0B" : "#CBD5E1";
    var cSouth = hl === "south" || hl === "all" ? "#10B981" : "#CBD5E1";
    var cIslands = hl === "islands" || hl === "all" ? "#0EA5E9" : "#94A3B8";

    var svg = '<svg xmlns="' + SVG_NS + '" width="200" height="226" viewBox="0 0 190 220" role="img" aria-label="Bản đồ Việt Nam">' +
      '<rect x="6" y="8" width="178" height="208" rx="18" fill="#7DD3FC"/>' +
      '<rect x="6" y="4" width="178" height="208" rx="18" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="3"/>' +
      '<path d="M52 24 C74 18, 98 22, 108 38 C114 48, 102 64, 90 72 L64 70 C48 64, 40 42, 52 24 Z" fill="' + cNorth + '" stroke="#fff" stroke-width="2.2"/>' +
      '<path d="M64 70 L90 72 C102 86, 118 106, 118 134 L94 142 C82 124, 72 96, 64 70 Z" fill="' + cCentral + '" stroke="#fff" stroke-width="2.2"/>' +
      '<path d="M94 142 L118 134 C120 156, 102 184, 78 196 C66 190, 62 172, 74 156 Z" fill="' + cSouth + '" stroke="#fff" stroke-width="2.2"/>' +
      '<circle cx="148" cy="96" r="5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="158" cy="103" r="3.5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="148" y="85" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="8.5" font-weight="800" fill="#0369A1">Hoàng Sa</text>' +
      '<circle cx="152" cy="158" r="5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="162" cy="166" r="3.5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="148" y="147" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="8.5" font-weight="800" fill="#0369A1">Trường Sa</text>' +
      "</svg>";
    var labelHtml = visual.label ? '<div class="vis-caption">' + escHtml(visual.label) + "</div>" : "";
    return '<div class="vis-map-wrap"><img class="vis-map-img" src="' + svgToDataUri(svg) + '" width="200" height="226" alt="Bản đồ Việt Nam" />' + labelHtml + "</div>";
  }

  function renderMusicNotesSvg(visual) {
    var notes = Array.isArray(visual.notes) && visual.notes.length ? visual.notes : ["Đô", "Rê", "Mi"];
    var colors = ["#EF4444", "#F59E0B", "#10B981", "#0EA5E9", "#8B5CF6", "#EC4899"];
    var staff = "";
    for (var l = 0; l < 5; l++) {
      var y = 28 + l * 14;
      staff += '<line x1="16" y1="' + y + '" x2="284" y2="' + y + '" stroke="#94A3B8" stroke-width="1.8"/>';
    }
    var count = Math.min(7, notes.length);
    var noteSvg = "";
    for (var i = 0; i < count; i++) {
      var nx = 68 + i * 32;
      var ny = 84 - (i % 7) * 8;
      var col = colors[i % colors.length];
      noteSvg += '<ellipse cx="' + nx + '" cy="' + ny + '" rx="9" ry="7" fill="' + col + '" stroke="#FFFFFF" stroke-width="1.6"/>' +
        '<line x1="' + (nx + 8) + '" y1="' + ny + '" x2="' + (nx + 8) + '" y2="' + (ny - 26) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
        '<text x="' + nx + '" y="114" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11" font-weight="800" fill="#334155">' + escHtml(notes[i]) + "</text>";
    }
    var clef = '<path d="M34 86 C42 86, 44 74, 36 72 C28 70, 26 80, 34 82 C42 83, 42 62, 36 46 C33 36, 38 26, 42 34 C45 42, 24 58, 26 74 C27 86, 36 96, 34 104 C32 109, 26 108, 26 103" stroke="#EC4899" stroke-width="3.4" stroke-linecap="round" fill="none"/>';
    var svg = '<svg xmlns="' + SVG_NS + '" width="300" height="128" viewBox="0 0 300 128" role="img" aria-label="Khuông nhạc">' +
      '<rect x="4" y="6" width="292" height="118" rx="16" fill="#FDBA74"/>' +
      '<rect x="4" y="3" width="292" height="118" rx="16" fill="#FFF7ED" stroke="#FFFFFF" stroke-width="2.5"/>' +
      staff + clef + noteSvg +
      "</svg>";
    return '<img class="vis-music-img" src="' + svgToDataUri(svg) + '" width="300" height="128" alt="Khuông nhạc" />';
  }

  function renderColorMixSvg(visual) {
    var c1 = resolveColor(visual.c1, "#EF4444");
    var c2 = resolveColor(visual.c2, "#FACC15");
    var l1 = visual.label1 || "";
    var l2 = visual.label2 || "";
    var svg = '<svg xmlns="' + SVG_NS + '" width="300" height="114" viewBox="0 0 300 114" fill="none">' +
      '<rect x="6" y="8" width="288" height="100" rx="18" fill="#E2E8F0"/>' +
      '<rect x="6" y="4" width="288" height="100" rx="18" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>' +
      // Lọ 1
      '<rect x="28" y="24" width="44" height="44" rx="12" fill="' + escHtml(c1) + '" stroke="#CBD5E1" stroke-width="2.5"/>' +
      '<ellipse cx="42" cy="36" rx="6" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-18 42 36)"/>' +
      '<text x="50" y="86" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11" font-weight="800" fill="#334155">' + escHtml(l1) + "</text>" +
      '<text x="95" y="54" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="24" font-weight="900" fill="#64748B">+</text>' +
      // Lọ 2
      '<rect x="118" y="24" width="44" height="44" rx="12" fill="' + escHtml(c2) + '" stroke="#CBD5E1" stroke-width="2.5"/>' +
      '<ellipse cx="132" cy="36" rx="6" ry="10" fill="rgba(255,255,255,0.35)" transform="rotate(-18 132 36)"/>' +
      '<text x="140" y="86" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11" font-weight="800" fill="#334155">' + escHtml(l2) + "</text>" +
      '<text x="185" y="54" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="24" font-weight="900" fill="#64748B">=</text>' +
      // Lọ ?
      '<rect x="208" y="24" width="48" height="44" rx="12" fill="#F1F5F9" stroke="#94A3B8" stroke-width="2.5" stroke-dasharray="5 3"/>' +
      '<text x="232" y="54" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="22" font-weight="900" fill="#475569">?</text>' +
      '<text x="232" y="86" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11" font-weight="800" fill="#334155">Màu gì?</text>' +
      "</svg>";
    return '<div class="vis-color-mix">' +
      '<img class="vis-color-mix-img" src="' + svgToDataUri(svg) + '" width="300" height="114" alt="Pha màu" />' +
      "</div>";
  }

  function renderEmojiScene25D(visual) {
    var caption = visual && visual.caption ? String(visual.caption) : "";
    if (window.DaoOptionArt && window.DaoOptionArt.renderQuestionHeroBanner) {
      return window.DaoOptionArt.renderQuestionHeroBanner(
        { prompt: caption + " " + (Array.isArray(visual.emojis) ? visual.emojis.join(" ") : (visual.emojis || "")) },
        { subjectId: "hdtn" }
      );
    }
    var raw = Array.isArray(visual.emojis) ? visual.emojis : String(visual.emojis || "⭐").split(/\s+/);
    var items = raw.filter(Boolean).slice(0, 4);
    var icons = "";
    var gap = 54;
    var startX = 160 - ((items.length - 1) * gap) / 2 - 24;
    for (var i = 0; i < items.length; i++) {
      icons += '<g transform="translate(' + (startX + i * gap) + ' 26)">' + buildItemVectorGroup(items[i]) + "</g>";
    }
    var svg = '<svg xmlns="' + SVG_NS + '" width="320" height="106" viewBox="0 0 320 106" fill="none">' +
      '<rect x="4" y="6" width="312" height="96" rx="18" fill="#BFDBFE"/>' +
      '<rect x="4" y="2" width="312" height="96" rx="18" fill="#EFF6FF" stroke="#FFFFFF" stroke-width="2.5"/>' +
      icons +
      "</svg>";
    var cap = caption ? '<div class="vis-caption">' + escHtml(caption) + "</div>" : "";
    return '<div class="vis-card vis-emoji-scene"><img class="vis-scene-img" src="' + svgToDataUri(svg) + '" width="320" height="106" alt="' + escHtml(caption || "Minh họa") + '" />' + cap + "</div>";
  }

  function renderQuestionVisual(visual) {
    if (!visual) return "";
    if (typeof visual === "string") {
      return renderEmojiScene25D({ emojis: [visual], caption: "" });
    }
    var kind = (visual.kind || "").toLowerCase();
    if (kind === "count") {
      var html = renderCountGroup(visual.emoji, visual.count, false);
      if (visual.groupB) {
        var op = visual.groupB.op === "-" ? "−" : "+";
        html += '<div class="vis-count-op">' + op + "</div>";
        html += renderCountGroup(visual.groupB.emoji || visual.emoji, visual.groupB.count, visual.groupB.op === "-");
      }
      return '<div class="vis-card vis-count-wrap">' + html + "</div>";
    }
    if (kind === "clock") {
      return '<div class="vis-card">' + renderClockSvg(visual.hour, visual.minute) + "</div>";
    }
    if (kind === "shapes") {
      return '<div class="vis-card">' + renderShapeSvg(visual) + "</div>";
    }
    if (kind === "fraction") {
      return '<div class="vis-card">' + renderFractionSvg(visual) + "</div>";
    }
    if (kind === "emoji_scene") {
      return renderEmojiScene25D(visual);
    }
    if (kind === "map_vn") {
      return '<div class="vis-card">' + renderMapVnSvg(visual) + "</div>";
    }
    if (kind === "music_notes") {
      return '<div class="vis-card">' + renderMusicNotesSvg(visual) + "</div>";
    }
    if (kind === "color_mix") {
      return '<div class="vis-card">' + renderColorMixSvg(visual) + "</div>";
    }
    return "";
  }

  function renderPetSvg(petId, level) {
    var lv = Math.max(1, Math.min(4, Number(level) || 1));
    var crown = lv >= 4
      ? '<polygon points="62,22 70,8 80,20 90,8 98,22" fill="#FACC15" stroke="#B45309" stroke-width="2.5" stroke-linejoin="round"/>'
      : "";
    var aura = lv >= 3
      ? '<circle cx="80" cy="84" r="66" fill="none" stroke="#FDE047" stroke-width="3" stroke-dasharray="8 6"/>'
      : "";

    if (petId === "dragon") {
      if (lv === 1) {
        return '<svg class="pet-svg" viewBox="0 0 160 160" role="img" aria-label="Trứng Rồng Ánh Sao">' +
          '<ellipse cx="80" cy="138" rx="44" ry="10" fill="#BAE6FD"/>' +
          '<path d="M80 26c26 0 42 36 42 68 0 26-18 42-42 42s-42-16-42-42c0-32 16-68 42-68z" fill="#38BDF8" stroke="#0284C7" stroke-width="4"/>' +
          '<path d="M52 76l16-10 14 12 16-12 14 10" fill="none" stroke="#E0F2FE" stroke-width="4" stroke-linecap="round"/>' +
          '<polygon points="80,46 84,54 93,55 86,61 88,70 80,65 72,70 74,61 67,55 76,54" fill="#FDE047"/>' +
          "</svg>";
      }
      var wingScale = lv >= 3 ? '<path d="M44 78 C16 56, 12 94, 42 104 Z" fill="#F59E0B" stroke="#B45309" stroke-width="3"/><path d="M116 78 C144 56, 148 94, 118 104 Z" fill="#F59E0B" stroke="#B45309" stroke-width="3"/>' : "";
      var scarf = lv >= 2 ? '<path d="M56 98 Q80 108 104 98 L100 112 Q80 120 60 112 Z" fill="#EF4444"/>' : "";
      return '<svg class="pet-svg" viewBox="0 0 160 160" role="img" aria-label="Rồng Tri Thức">' +
        aura +
        '<ellipse cx="80" cy="142" rx="46" ry="9" fill="#BAE6FD"/>' +
        wingScale +
        '<ellipse cx="80" cy="108" rx="34" ry="30" fill="#0EA5E9" stroke="#0369A1" stroke-width="3.5"/>' +
        '<ellipse cx="80" cy="112" rx="20" ry="20" fill="#E0F2FE"/>' +
        scarf +
        '<circle cx="80" cy="64" r="32" fill="#38BDF8" stroke="#0369A1" stroke-width="3.5"/>' +
        '<polygon points="56,38 48,18 66,32" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>' +
        '<polygon points="104,38 112,18 94,32" fill="#FBBF24" stroke="#B45309" stroke-width="2.5"/>' +
        '<circle cx="67" cy="62" r="5.5" fill="#0F172A"/><circle cx="69" cy="60" r="2" fill="#fff"/>' +
        '<circle cx="93" cy="62" r="5.5" fill="#0F172A"/><circle cx="95" cy="60" r="2" fill="#fff"/>' +
        '<path d="M70 76 Q80 84 90 76" fill="none" stroke="#0F172A" stroke-width="3" stroke-linecap="round"/>' +
        crown +
        "</svg>";
    }

    if (petId === "fox") {
      var glasses = lv >= 3 ? '<circle cx="66" cy="68" r="10" fill="none" stroke="#1E293B" stroke-width="3"/><circle cx="94" cy="68" r="10" fill="none" stroke="#1E293B" stroke-width="3"/><line x1="76" y1="68" x2="84" y2="68" stroke="#1E293B" stroke-width="3"/>' : "";
      var tailFlame = lv >= 2 ? '<path d="M108 122 C142 120, 146 82, 122 86 C112 88, 108 104, 104 114 Z" fill="#F97316" stroke="#C2410C" stroke-width="3"/>' : "";
      return '<svg class="pet-svg" viewBox="0 0 160 160" role="img" aria-label="Cáo Nhanh Nhẹn">' +
        aura +
        '<ellipse cx="80" cy="142" rx="46" ry="9" fill="#FED7AA"/>' +
        tailFlame +
        '<ellipse cx="80" cy="112" rx="30" ry="26" fill="#FB923C" stroke="#C2410C" stroke-width="3.5"/>' +
        '<ellipse cx="80" cy="114" rx="17" ry="18" fill="#FFF7ED"/>' +
        '<polygon points="48,54 44,20 72,42" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="112,54 116,20 88,42" fill="#F97316" stroke="#C2410C" stroke-width="3" stroke-linejoin="round"/>' +
        '<ellipse cx="80" cy="68" rx="34" ry="28" fill="#FB923C" stroke="#C2410C" stroke-width="3.5"/>' +
        '<path d="M48 72 Q80 96 112 72 Q96 94 80 94 Q64 94 48 72 Z" fill="#FFF7ED"/>' +
        '<circle cx="66" cy="68" r="4.5" fill="#1E293B"/><circle cx="94" cy="68" r="4.5" fill="#1E293B"/>' +
        '<circle cx="80" cy="80" r="4.5" fill="#1E293B"/>' +
        glasses +
        crown +
        "</svg>";
    }

    var gradHat = lv >= 4
      ? '<polygon points="80,14 112,26 80,38 48,26" fill="#1E293B" stroke="#FACC15" stroke-width="2.5"/><rect x="64" y="31" width="32" height="9" fill="#1E293B"/>'
      : "";
    var book = lv >= 2
      ? '<rect x="56" y="114" width="48" height="22" rx="4" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.5"/><line x1="80" y1="114" x2="80" y2="136" stroke="#DBEAFE" stroke-width="2.5"/>'
      : "";
    var owlGlasses = lv >= 3
      ? '<circle cx="66" cy="64" r="12" fill="none" stroke="#F59E0B" stroke-width="3"/><circle cx="94" cy="64" r="12" fill="none" stroke="#F59E0B" stroke-width="3"/><line x1="78" y1="64" x2="82" y2="64" stroke="#F59E0B" stroke-width="3"/>'
      : "";
    return '<svg class="pet-svg" viewBox="0 0 160 160" role="img" aria-label="Cú Thông Thái">' +
      aura +
      '<ellipse cx="80" cy="142" rx="46" ry="9" fill="#DDD6FE"/>' +
      '<ellipse cx="80" cy="92" rx="40" ry="44" fill="#8B5CF6" stroke="#5B21B6" stroke-width="3.5"/>' +
      '<ellipse cx="80" cy="104" rx="25" ry="26" fill="#EDE9FE"/>' +
      '<circle cx="66" cy="64" r="13" fill="#FFFFFF"/><circle cx="94" cy="64" r="13" fill="#FFFFFF"/>' +
      '<circle cx="66" cy="64" r="5.5" fill="#1E293B"/><circle cx="94" cy="64" r="5.5" fill="#1E293B"/>' +
      '<polygon points="74,73 86,73 80,84" fill="#F59E0B"/>' +
      owlGlasses +
      book +
      gradHat +
      "</svg>";
  }

  function renderOwlHelperAvatar() {
    return '<svg class="owl-helper-fallback" viewBox="0 0 64 64" role="img" aria-label="Bác Cú Thông Thái">' +
      '<circle cx="32" cy="34" r="28" fill="#C4B5FD"/>' +
      '<circle cx="32" cy="31" r="28" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="3"/>' +
      '<ellipse cx="32" cy="36" rx="18" ry="19" fill="#8B5CF6"/>' +
      '<circle cx="25" cy="28" r="6" fill="#fff"/><circle cx="39" cy="28" r="6" fill="#fff"/>' +
      '<circle cx="25" cy="28" r="2.8" fill="#1E293B"/><circle cx="39" cy="28" r="2.8" fill="#1E293B"/>' +
      '<polygon points="29,33 35,33 32,39" fill="#F59E0B"/>' +
      "</svg>";
  }

  function renderStagePathSvg(count) {
    var n = count || 4;
    if (n <= 1) return "";
    return '<svg class="stage-path-svg" viewBox="0 0 320 420" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M 80 45 C 260 65, 260 145, 230 160 C 160 195, 60 215, 85 270 C 110 320, 235 320, 225 385" fill="none" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M 80 45 C 260 65, 260 145, 230 160 C 160 195, 60 215, 85 270 C 110 320, 235 320, 225 385" fill="none" stroke="#38BDF8" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>' +
      "</svg>";
  }

  function renderHeroBadge(label, color) {
    var col = resolveColor(color, "#F59E0B");
    var txt = String(label || "TOP");
    var svg = '<svg xmlns="' + SVG_NS + '" width="120" height="44" viewBox="0 0 120 44" fill="none">' +
      '<rect x="4" y="6" width="112" height="34" rx="17" fill="rgba(15,23,42,0.18)"/>' +
      '<rect x="4" y="3" width="112" height="34" rx="17" fill="' + col + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
      '<text x="60" y="24" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="13" font-weight="900" fill="#FFFFFF">' + escHtml(txt) + "</text>" +
      "</svg>";
    return '<img class="hero-badge-img" src="' + svgToDataUri(svg) + '" width="120" height="44" alt="' + escHtml(txt) + '" />';
  }

  window.DaoVisuals = {
    escHtml: escHtml,
    renderSubjectIcon: renderSubjectIcon,
    renderQuestionVisual: renderQuestionVisual,
    renderPetSvg: renderPetSvg,
    renderOwlHelperAvatar: renderOwlHelperAvatar,
    renderStagePathSvg: renderStagePathSvg,
    renderStagePath: renderStagePathSvg,
    renderHeroBadge: renderHeroBadge
  };
})();
