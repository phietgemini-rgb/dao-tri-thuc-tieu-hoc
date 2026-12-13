(function () {
  "use strict";

  function escHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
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

  function renderSubjectIcon(iconKey, size) {
    var s = size || 44;
    var key = String(iconKey || "math").toLowerCase();

    var icons = {
      math: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#DBEAFE"/>' +
        '<rect x="13" y="13" width="18" height="18" rx="5" fill="#3B82F6"/>' +
        '<path d="M22 17v10M17 22h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="33" y="13" width="18" height="18" rx="5" fill="#F59E0B"/>' +
        '<path d="M37 22h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="13" y="33" width="18" height="18" rx="5" fill="#10B981"/>' +
        '<path d="M18 38l8 8M26 38l-8 8" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="33" y="33" width="18" height="18" rx="5" fill="#8B5CF6"/>' +
        '<path d="M37 39h10M37 45h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>',

      vietnamese: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#FEE2E2"/>' +
        '<path d="M14 20c0-3 3-5 6-5h12v34H18c-2 0-4 1-4 3V20z" fill="#EF4444"/>' +
        '<path d="M50 20c0-3-3-5-6-5H32v34h14c2 0 4 1 4 3V20z" fill="#F87171"/>' +
        '<path d="M19 25h8M19 32h8M37 25h8M37 32h8" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="46" cy="44" r="9" fill="#FBBF24" stroke="#fff" stroke-width="2"/>' +
        '<text x="46" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#78350F">A</text>' +
        '</svg>',

      english: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#E0F2FE"/>' +
        '<circle cx="29" cy="34" r="16" fill="#0EA5E9"/>' +
        '<ellipse cx="29" cy="34" rx="7" ry="16" stroke="#BAE6FD" stroke-width="2.2"/>' +
        '<path d="M13 34h32M16 26h26M16 42h26" stroke="#BAE6FD" stroke-width="2"/>' +
        '<rect x="31" y="11" width="24" height="16" rx="8" fill="#F59E0B" stroke="#fff" stroke-width="2"/>' +
        '<text x="43" y="22" text-anchor="middle" font-size="9" font-weight="800" fill="#fff">ABC</text>' +
        '</svg>',

      nature: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#D1FAE5"/>' +
        '<circle cx="45" cy="19" r="7" fill="#FBBF24"/>' +
        '<path d="M16 47c0-15 11-26 28-26 0 17-11 26-28 26z" fill="#10B981"/>' +
        '<path d="M16 47c6-7 13-13 22-18" stroke="#ECFDF5" stroke-width="2.8" stroke-linecap="round"/>' +
        '</svg>',

      science: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#CFFAFE"/>' +
        '<path d="M26 14h12v11l11 19c2 3 0 7-4 7H19c-4 0-6-4-4-7l11-19V14z" fill="#06B6D4" stroke="#0E7490" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M21 38h22l4 8c1 2 0 4-2 4H19c-2 0-3-2-2-4l4-8z" fill="#22D3EE"/>' +
        '<circle cx="29" cy="43" r="2.5" fill="#fff"/>' +
        '<circle cx="37" cy="41" r="2" fill="#fff"/>' +
        '<path d="M24 14h16" stroke="#0E7490" stroke-width="3" stroke-linecap="round"/>' +
        '</svg>',

      history_geo: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#FEF3C7"/>' +
        '<path d="M14 18l12-4 12 4 12-4v32l-12 4-12-4-12 4V18z" fill="#F59E0B" stroke="#B45309" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M26 14v32M38 18v32" stroke="#FEF3C7" stroke-width="2"/>' +
        '<circle cx="44" cy="42" r="9" fill="#EF4444" stroke="#fff" stroke-width="2"/>' +
        '<path d="M44 37l1.4 3.2 3.4.4-2.5 2.2.7 3.3L44 44.4l-3 1.7.7-3.3-2.5-2.2 3.4-.4z" fill="#FDE047"/>' +
        '</svg>',

      it_tech: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#E0E7FF"/>' +
        '<rect x="13" y="16" width="38" height="26" rx="5" fill="#6366F1" stroke="#4338CA" stroke-width="2.4"/>' +
        '<rect x="17" y="20" width="30" height="17" rx="3" fill="#EEF2FF"/>' +
        '<path d="M24 28l4-4M24 28l4 4M40 28l-4-4M40 28l-4 4M33 23l-2 10" stroke="#4F46E5" stroke-width="2.4" stroke-linecap="round"/>' +
        '<path d="M26 42l-2 6h16l-2-6" fill="#4338CA"/>' +
        '<rect x="20" y="47" width="24" height="4" rx="2" fill="#4338CA"/>' +
        '</svg>',

      ethics: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#FEF3C7"/>' +
        '<path d="M32 50S14 39 14 25c0-6 4.8-11 10.5-11 3.3 0 6.1 1.6 7.5 4.2C33.4 15.6 36.2 14 39.5 14 45.2 14 50 19 50 25c0 14-18 25-18 25z" fill="#F43F5E"/>' +
        '<path d="M32 23l2.2 4.5 5 .7-3.6 3.5.9 5-4.5-2.4-4.5 2.4.9-5-3.6-3.5 5-.7z" fill="#FDE047"/>' +
        '</svg>',

      art: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#FCE7F3"/>' +
        '<path d="M32 13c11 0 19 8 19 18 0 6-4 9-8 9h-4c-2 0-3 1-3 3 0 2 1 3 1 5 0 3-3 5-7 5-10 0-17-8-17-19 0-12 8-21 19-21z" fill="#FBCFE8" stroke="#DB2777" stroke-width="2.4"/>' +
        '<circle cx="24" cy="25" r="3.6" fill="#EF4444"/>' +
        '<circle cx="34" cy="22" r="3.6" fill="#F59E0B"/>' +
        '<circle cx="42" cy="28" r="3.6" fill="#10B981"/>' +
        '<circle cx="23" cy="36" r="3.6" fill="#3B82F6"/>' +
        '</svg>',

      pe: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#CCFBF1"/>' +
        '<circle cx="32" cy="32" r="17" fill="#FFFFFF" stroke="#0D9488" stroke-width="3"/>' +
        '<polygon points="32,22 39,27 36,36 28,36 25,27" fill="#14B8A6"/>' +
        '<path d="M32 22v-7M39 27l7-3M36 36l5 7M28 36l-5 7M25 27l-7-3" stroke="#0D9488" stroke-width="2.4" stroke-linecap="round"/>' +
        '</svg>',

      exp: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#EDE9FE"/>' +
        '<circle cx="32" cy="33" r="17" fill="#8B5CF6" stroke="#6D28D9" stroke-width="2.5"/>' +
        '<circle cx="32" cy="33" r="13" fill="#F5F3FF"/>' +
        '<polygon points="39,25 34,35 25,40 30,30" fill="#EF4444"/>' +
        '<polygon points="39,25 30,30 34,35" fill="#F59E0B"/>' +
        '<circle cx="32" cy="33" r="2.2" fill="#4C1D95"/>' +
        '</svg>',

      lifeskills: '<svg width="' + s + '" height="' + s + '" viewBox="0 0 64 64" fill="none">' +
        '<rect x="6" y="6" width="52" height="52" rx="16" fill="#D1FAE5"/>' +
        '<path d="M32 12l16 6v13c0 11-7 19-16 22-9-3-16-11-16-22V18l16-6z" fill="#10B981" stroke="#047857" stroke-width="2.5" stroke-linejoin="round"/>' +
        '<path d="M25 33l5 5 10-11" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>' +
        '</svg>'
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
        escHtml(emoji || "🍎") +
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
      var x = 80 + Math.cos(rad) * 53;
      var y = 80 + Math.sin(rad) * 53 + 4;
      nums.push('<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="800" fill="#1E293B">' + i + "</text>");
    }
    var ticks = [];
    for (var t = 0; t < 12; t++) {
      var tr = (t * 30 - 90) * Math.PI / 180;
      var x1 = 80 + Math.cos(tr) * 65;
      var y1 = 80 + Math.sin(tr) * 65;
      var x2 = 80 + Math.cos(tr) * 70;
      var y2 = 80 + Math.sin(tr) * 70;
      ticks.push('<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>');
    }
    return '<svg class="vis-svg-clock" width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Đồng hồ minh họa">' +
      '<circle cx="80" cy="80" r="74" fill="#F8FAFC" stroke="#0EA5E9" stroke-width="6"/>' +
      '<circle cx="80" cy="80" r="68" fill="#FFFFFF"/>' +
      ticks.join("") +
      nums.join("") +
      '<g transform="rotate(' + hourAngle.toFixed(1) + ' 80 80)">' +
      '<line x1="80" y1="84" x2="80" y2="46" stroke="#1E293B" stroke-width="5.5" stroke-linecap="round"/>' +
      "</g>" +
      '<g transform="rotate(' + minAngle.toFixed(1) + ' 80 80)">' +
      '<line x1="80" y1="86" x2="80" y2="28" stroke="#EF4444" stroke-width="3.6" stroke-linecap="round"/>' +
      "</g>" +
      '<circle cx="80" cy="80" r="5" fill="#F59E0B" stroke="#1E293B" stroke-width="2"/>' +
      "</svg>";
  }

  function renderShapeSvg(visual) {
    var shape = (visual.shape || "circle").toLowerCase();
    var color = resolveColor(visual.color, "#3B82F6");
    var body = "";
    switch (shape) {
      case "circle":
        body = '<circle cx="90" cy="70" r="48" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="5"/>';
        break;
      case "square":
        body = '<rect x="44" y="24" width="92" height="92" rx="6" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="5"/>';
        break;
      case "rectangle":
        body = '<rect x="24" y="34" width="132" height="72" rx="6" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="5"/>';
        break;
      case "triangle":
        body = '<polygon points="90,20 144,114 36,114" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
        break;
      case "trapezoid":
        body = '<polygon points="56,30 124,30 148,110 32,110" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
        break;
      case "cube":
        body = '<polygon points="44,44 108,44 108,108 44,108" fill="' + color + '" fill-opacity="0.25" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>' +
          '<polygon points="44,44 74,22 138,22 108,44" fill="' + color + '" fill-opacity="0.16" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>' +
          '<polygon points="108,44 138,22 138,86 108,108" fill="' + color + '" fill-opacity="0.34" stroke="' + color + '" stroke-width="4" stroke-linejoin="round"/>' +
          '<line x1="74" y1="22" x2="74" y2="86" stroke="' + color + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
          '<line x1="44" y1="108" x2="74" y2="86" stroke="' + color + '" stroke-width="2.5" stroke-dasharray="4 4"/>' +
          '<line x1="74" y1="86" x2="138" y2="86" stroke="' + color + '" stroke-width="2.5" stroke-dasharray="4 4"/>';
        break;
      case "right_angle":
        body = '<path d="M46 28v82h92" fill="none" stroke="' + color + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="46" y="88" width="22" height="22" fill="#EF4444" fill-opacity="0.25" stroke="#EF4444" stroke-width="3"/>';
        break;
      default:
        body = '<polygon points="90,18 142,56 122,114 58,114 38,56" fill="' + color + '" fill-opacity="0.22" stroke="' + color + '" stroke-width="5" stroke-linejoin="round"/>';
    }
    var labelHtml = visual.label ? '<div class="vis-caption">' + escHtml(visual.label) + "</div>" : "";
    return '<div class="vis-shape-wrap"><svg width="180" height="136" viewBox="0 0 180 136">' + body + "</svg>" + labelHtml + "</div>";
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
      return '<svg width="240" height="90" viewBox="0 0 240 90">' + cells.join("") + "</svg>";
    }

    var cx = 80, cy = 80, r = 64;
    var slices = [];
    if (den === 1) {
      slices.push('<circle cx="80" cy="80" r="64" fill="' + (num >= 1 ? color : "#F1F5F9") + '" stroke="#334155" stroke-width="3"/>');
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
        slices.push('<path d="' + d + '" fill="' + (k < num ? color : "#F1F5F9") + '" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>');
      }
    }
    return '<svg width="160" height="160" viewBox="0 0 160 160" role="img" aria-label="Phân số minh họa">' + slices.join("") + "</svg>";
  }

  function renderMapVnSvg(visual) {
    var hl = (visual.highlight || "all").toLowerCase();
    var cNorth = hl === "north" || hl === "all" ? "#EF4444" : "#CBD5E1";
    var cCentral = hl === "central" || hl === "all" ? "#F59E0B" : "#CBD5E1";
    var cSouth = hl === "south" || hl === "all" ? "#10B981" : "#CBD5E1";
    var cIslands = hl === "islands" || hl === "all" ? "#0EA5E9" : "#94A3B8";

    var svg = '<svg width="190" height="220" viewBox="0 0 190 220" role="img" aria-label="Bản đồ Việt Nam">' +
      '<rect x="6" y="6" width="178" height="208" rx="18" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="2.5"/>' +
      // Bắc Bộ
      '<path d="M52 24 C74 18, 98 22, 108 38 C114 48, 102 64, 90 72 L64 70 C48 64, 40 42, 52 24 Z" fill="' + cNorth + '" stroke="#fff" stroke-width="2.2"/>' +
      // Trung Bộ & Tây Nguyên
      '<path d="M64 70 L90 72 C102 86, 118 106, 118 134 L94 142 C82 124, 72 96, 64 70 Z" fill="' + cCentral + '" stroke="#fff" stroke-width="2.2"/>' +
      // Nam Bộ
      '<path d="M94 142 L118 134 C120 156, 102 184, 78 196 C66 190, 62 172, 74 156 Z" fill="' + cSouth + '" stroke="#fff" stroke-width="2.2"/>' +
      // Hoàng Sa
      '<circle cx="148" cy="96" r="5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="158" cy="103" r="3.5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="150" y="86" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369A1">Hoàng Sa</text>' +
      // Trường Sa
      '<circle cx="152" cy="158" r="5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="162" cy="166" r="3.5" fill="' + cIslands + '" stroke="#fff" stroke-width="1.5"/>' +
      '<text x="148" y="148" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369A1">Trường Sa</text>' +
      '</svg>';
    var labelHtml = visual.label ? '<div class="vis-caption">' + escHtml(visual.label) + "</div>" : "";
    return '<div class="vis-map-wrap">' + svg + labelHtml + "</div>";
  }

  function renderMusicNotesSvg(visual) {
    var notes = Array.isArray(visual.notes) && visual.notes.length ? visual.notes : ["Đô", "Rê", "Mi"];
    var colors = ["#EF4444", "#F59E0B", "#10B981", "#0EA5E9", "#8B5CF6", "#EC4899"];
    var staff = "";
    for (var l = 0; l < 5; l++) {
      var y = 26 + l * 14;
      staff += '<line x1="16" y1="' + y + '" x2="264" y2="' + y + '" stroke="#94A3B8" stroke-width="1.8"/>';
    }
    var count = Math.min(6, notes.length);
    var noteSvg = "";
    for (var i = 0; i < count; i++) {
      var nx = 64 + i * 36;
      var ny = 76 - (i % 5) * 9;
      var col = colors[i % colors.length];
      noteSvg += '<ellipse cx="' + nx + '" cy="' + ny + '" rx="9" ry="7" fill="' + col + '"/>' +
        '<line x1="' + (nx + 8) + '" y1="' + ny + '" x2="' + (nx + 8) + '" y2="' + (ny - 26) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>' +
        '<text x="' + nx + '" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">' + escHtml(notes[i]) + "</text>";
    }
    return '<svg width="280" height="120" viewBox="0 0 280 120" role="img" aria-label="Khuông nhạc">' +
      '<rect x="4" y="4" width="272" height="112" rx="14" fill="#FFF7ED" stroke="#FED7AA" stroke-width="2"/>' +
      staff +
      '<text x="26" y="72" font-size="44" fill="#EC4899">𝄞</text>' +
      noteSvg +
      "</svg>";
  }

  function renderColorMixSvg(visual) {
    var c1 = resolveColor(visual.c1, "#EF4444");
    var c2 = resolveColor(visual.c2, "#FACC15");
    var l1 = visual.label1 || "";
    var l2 = visual.label2 || "";
    return '<div class="vis-color-mix">' +
      '<div class="vis-color-drop"><span class="vis-swatch" style="background:' + escHtml(c1) + '"></span><span>' + escHtml(l1) + "</span></div>" +
      '<span class="vis-op">+</span>' +
      '<div class="vis-color-drop"><span class="vis-swatch" style="background:' + escHtml(c2) + '"></span><span>' + escHtml(l2) + "</span></div>" +
      '<span class="vis-op">=</span>' +
      '<div class="vis-color-drop"><span class="vis-swatch is-mystery">?</span><span>Màu gì?</span></div>' +
      "</div>";
  }

  function renderQuestionVisual(visual) {
    if (!visual) return "";
    if (typeof visual === "string") {
      return '<div class="vis-card vis-emoji-scene"><div class="vis-emoji-big">' + escHtml(visual) + "</div></div>";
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
      var emojis = Array.isArray(visual.emojis) ? visual.emojis.join(" ") : (visual.emojis || "🌟");
      var cap = visual.caption ? '<div class="vis-caption">' + escHtml(visual.caption) + "</div>" : "";
      return '<div class="vis-card vis-emoji-scene"><div class="vis-emoji-big">' + escHtml(emojis) + "</div>" + cap + "</div>";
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

    // Owl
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
      '<circle cx="32" cy="32" r="30" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="3"/>' +
      '<ellipse cx="32" cy="37" rx="18" ry="19" fill="#8B5CF6"/>' +
      '<circle cx="25" cy="29" r="6" fill="#fff"/><circle cx="39" cy="29" r="6" fill="#fff"/>' +
      '<circle cx="25" cy="29" r="2.8" fill="#1E293B"/><circle cx="39" cy="29" r="2.8" fill="#1E293B"/>' +
      '<polygon points="29,34 35,34 32,40" fill="#F59E0B"/>' +
      "</svg>";
  }

  function renderStagePathSvg(count) {
    // Decorative winding path SVG connecting 4 nodes vertically/zig-zag
    var n = count || 4;
    if (n <= 1) return "";
    return '<svg class="stage-path-svg" viewBox="0 0 320 420" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M 80 45 C 260 65, 260 145, 230 160 C 160 195, 60 215, 85 270 C 110 320, 235 320, 225 385" fill="none" stroke="#CBD5E1" stroke-width="14" stroke-linecap="round"/>' +
      '<path d="M 80 45 C 260 65, 260 145, 230 160 C 160 195, 60 215, 85 270 C 110 320, 235 320, 225 385" fill="none" stroke="#38BDF8" stroke-width="6" stroke-dasharray="12 10" stroke-linecap="round"/>' +
      "</svg>";
  }

  window.DaoVisuals = {
    escHtml: escHtml,
    renderSubjectIcon: renderSubjectIcon,
    renderQuestionVisual: renderQuestionVisual,
    renderPetSvg: renderPetSvg,
    renderOwlHelperAvatar: renderOwlHelperAvatar,
    renderStagePathSvg: renderStagePathSvg
  };
})();
