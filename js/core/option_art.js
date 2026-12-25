(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var FONT_STACK = "'Nunito','Segoe UI',Arial,sans-serif";

  function escXml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escAttr(str) {
    return escXml(str);
  }

  function svgToDataUri(svgBody) {
    var clean = String(svgBody || "").replace(/\s{2,}/g, " ").trim();
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(clean);
  }

  function makeSvg(w, h, vb, defs, content) {
    return '<svg xmlns="' + SVG_NS + '" width="' + w + '" height="' + h + '" viewBox="' + vb + '" fill="none">' +
      (defs ? "<defs>" + defs + "</defs>" : "") +
      content +
      "</svg>";
  }

  function hashStr(str) {
    var s = String(str || "");
    var h = 2166136261;
    for (var i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function stripTone(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  // Bảng màu khối đồ chơi 2.5D rực rỡ
  var TILE_PALETTES = [
    { top: "#FF6B8B", bot: "#E11D48", soft: "#FFE4E6", text: "#FFFFFF" },
    { top: "#38BDF8", bot: "#0284C7", soft: "#E0F2FE", text: "#FFFFFF" },
    { top: "#FBBF24", bot: "#D97706", soft: "#FEF3C7", text: "#78350F" },
    { top: "#34D399", bot: "#059669", soft: "#D1FAE5", text: "#FFFFFF" },
    { top: "#A78BFA", bot: "#7C3AED", soft: "#EDE9FE", text: "#FFFFFF" },
    { top: "#FB923C", bot: "#EA580C", soft: "#FFEDD5", text: "#FFFFFF" },
    { top: "#F472B6", bot: "#DB2777", soft: "#FCE7F3", text: "#FFFFFF" },
    { top: "#2DD4BF", bot: "#0D9488", soft: "#CCFBF1", text: "#FFFFFF" }
  ];

  var LETTER_FIXED = {
    A: 0,
    B: 1,
    C: 3,
    D: 4,
    ",": 2,
    ".": 1,
    "?": 4,
    "!": 5,
    "+": 3,
    "-": 5,
    "×": 4,
    "÷": 1
  };

  function pickTilePalette(ch, idx) {
    var up = String(ch || "").toUpperCase();
    if (LETTER_FIXED.hasOwnProperty(up)) return TILE_PALETTES[LETTER_FIXED[up]];
    var code = up.charCodeAt(0) || 0;
    return TILE_PALETTES[(code + (idx || 0)) % TILE_PALETTES.length];
  }

  // Vẽ 1 khối đồ chơi 2.5D ở tọa độ (x, y) kích thước size x size
  function drawToyBlock(x, y, size, ch, palIdx, tiltDeg) {
    var raw = String(ch == null ? "" : ch);
    var pal = pickTilePalette(raw, palIdx);
    var r = Math.max(6, Math.round(size * 0.24));
    var depth = Math.max(3, Math.round(size * 0.11));
    var cx = x + size / 2;
    var cy = y + size / 2;
    var rot = tiltDeg ? ' transform="rotate(' + tiltDeg + " " + cx.toFixed(1) + " " + cy.toFixed(1) + ')"' : "";

    var inner = "";
    if (raw === "⌫") {
      // Nút xóa lùi vector 2.5D
      var bw = size * 0.56;
      var bh = size * 0.4;
      var bx = cx - bw * 0.44;
      var by = cy - bh / 2;
      inner = '<path d="M' + (bx - size * 0.14).toFixed(1) + " " + cy.toFixed(1) +
        " L" + bx.toFixed(1) + " " + by.toFixed(1) +
        " H" + (bx + bw).toFixed(1) + " V" + (by + bh).toFixed(1) +
        " H" + bx.toFixed(1) + ' Z" fill="#FFFFFF" stroke="#B91C1C" stroke-width="1.6" stroke-linejoin="round"/>' +
        '<path d="M' + (cx - size * 0.04).toFixed(1) + " " + (cy - size * 0.1).toFixed(1) +
        " L" + (cx + size * 0.16).toFixed(1) + " " + (cy + size * 0.1).toFixed(1) +
        " M" + (cx + size * 0.16).toFixed(1) + " " + (cy - size * 0.1).toFixed(1) +
        " L" + (cx - size * 0.04).toFixed(1) + " " + (cy + size * 0.1).toFixed(1) +
        '" stroke="#E11D48" stroke-width="' + Math.max(2, size * 0.07).toFixed(1) + '" stroke-linecap="round"/>';
    } else {
      var fontSize = raw.length >= 3 ? size * 0.34 : (raw.length === 2 ? size * 0.45 : size * 0.56);
      var ty = cy + fontSize * 0.35;
      inner = '<text x="' + cx.toFixed(1) + '" y="' + (ty + 1.5).toFixed(1) + '" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="' + fontSize.toFixed(1) + '" font-weight="900" fill="rgba(15,23,42,0.22)">' + escXml(raw) + "</text>" +
        '<text x="' + cx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="' + fontSize.toFixed(1) + '" font-weight="900" fill="' + pal.text + '">' + escXml(raw) + "</text>";
    }

    return "<g" + rot + ">" +
      '<rect x="' + (x + 1).toFixed(1) + '" y="' + (y + depth + 2).toFixed(1) + '" width="' + size.toFixed(1) + '" height="' + size.toFixed(1) + '" rx="' + r + '" fill="rgba(15,23,42,0.16)"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + (y + depth).toFixed(1) + '" width="' + size.toFixed(1) + '" height="' + size.toFixed(1) + '" rx="' + r + '" fill="' + pal.bot + '"/>' +
      '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + size.toFixed(1) + '" height="' + size.toFixed(1) + '" rx="' + r + '" fill="' + pal.top + '" stroke="#FFFFFF" stroke-width="' + Math.max(2, size * 0.065).toFixed(1) + '"/>' +
      '<ellipse cx="' + (x + size * 0.34).toFixed(1) + '" cy="' + (y + size * 0.22).toFixed(1) + '" rx="' + (size * 0.22).toFixed(1) + '" ry="' + (size * 0.09).toFixed(1) + '" fill="rgba(255,255,255,0.42)" transform="rotate(-14 ' + (x + size * 0.34).toFixed(1) + " " + (y + size * 0.22).toFixed(1) + ')"/>' +
      inner +
      "</g>";
  }

  function getLetterDataUri(ch) {
    var label = String(ch == null ? "A" : ch).trim() || "A";
    var pal = pickTilePalette(label, 0);
    var defs = '<radialGradient id="lgBg" cx="35%" cy="25%" r="75%">' +
      '<stop offset="0%" stop-color="#FFFFFF"/>' +
      '<stop offset="100%" stop-color="' + pal.soft + '"/>' +
      "</radialGradient>";
    var body = '<rect x="2" y="2" width="60" height="60" rx="18" fill="url(#lgBg)"/>' +
      drawToyBlock(8, 6, 48, label, 0, -2);
    return svgToDataUri(makeSvg(64, 64, "0 0 64 64", defs, body));
  }

  function getLetterBadgeImg(letter, size) {
    var s = Number(size) || 42;
    var L = String(letter == null ? "" : letter).trim();
    var upper = L.toUpperCase();
    if (upper === "A" || upper === "B" || upper === "C" || upper === "D") {
      return '<img class="opt-letter-badge-img" src="./assets/letters/badge_' + upper + '.jpg" alt="' + escAttr(upper) + '" width="' + s + '" height="' + s + '" onerror="this.onerror=null;this.src=window.DaoOptionArt.getLetterDataUri(\'' + upper + '\')" />';
    }
    return '<img class="opt-letter-badge-img" src="' + getLetterDataUri(L) + '" alt="' + escAttr(L) + '" width="' + s + '" height="' + s + '" />';
  }

  function splitLinesMax12(text) {
    var clean = String(text == null ? "" : text).trim();
    if (!clean) return ["?"];
    var chars = Array.from(clean);
    if (chars.length <= 12) return [clean];
    var words = clean.split(/\s+/);
    if (words.length >= 2) {
      var l1 = "";
      var l2 = "";
      for (var i = 0; i < words.length; i++) {
        var next = l1 ? (l1 + " " + words[i]) : words[i];
        if (Array.from(next).length <= 12 && !l2) {
          l1 = next;
        } else {
          l2 = l2 ? (l2 + " " + words[i]) : words[i];
        }
      }
      if (l1 && l2) return [l1, Array.from(l2).slice(0, 14).join("")];
    }
    var mid = Math.ceil(chars.length / 2);
    return [chars.slice(0, mid).join(""), chars.slice(mid, mid + 14).join("")];
  }

  function renderGraphicWordImg(text, opts) {
    var raw = String(text == null ? "" : text).trim();
    var lines = splitLinesMax12(raw);
    var maxLen = 1;
    lines.forEach(function (ln) {
      var len = Array.from(ln).length;
      if (len > maxLen) maxLen = len;
    });
    var tile = maxLen <= 4 ? 36 : (maxLen <= 8 ? 30 : (maxLen <= 11 ? 25 : 22));
    if (opts && opts.tileSize) tile = Number(opts.tileSize) || tile;
    var gap = Math.max(3, Math.round(tile * 0.14));
    var spaceW = Math.round(tile * 0.45);
    var padX = 10;
    var padY = 8;

    function measureLine(ln) {
      var w = 0;
      var arr = Array.from(ln);
      for (var i = 0; i < arr.length; i++) {
        w += (arr[i] === " " ? spaceW : tile);
        if (i < arr.length - 1) w += gap;
      }
      return w;
    }

    var lineWidths = lines.map(measureLine);
    var maxW = Math.max.apply(null, lineWidths);
    var vbW = Math.max(64, Math.round(maxW + padX * 2));
    var rowGap = 7;
    var vbH = Math.round(padY * 2 + lines.length * (tile + 4) + (lines.length - 1) * rowGap);

    var blocks = "";
    var globalIdx = 0;
    for (var r = 0; r < lines.length; r++) {
      var arr = Array.from(lines[r]);
      var curX = (vbW - lineWidths[r]) / 2;
      var curY = padY + r * (tile + 4 + rowGap);
      for (var c = 0; c < arr.length; c++) {
        if (arr[c] === " ") {
          curX += spaceW + gap;
          continue;
        }
        var tilt = (globalIdx % 2 === 0 ? -2.2 : 2.2);
        blocks += drawToyBlock(curX, curY, tile, arr[c], globalIdx, tilt);
        curX += tile + gap;
        globalIdx++;
      }
    }

    var uri = svgToDataUri(makeSvg(vbW, vbH, "0 0 " + vbW + " " + vbH, "", blocks));
    return '<img class="graphic-tile-img" src="' + uri + '" alt="' + escAttr(raw) + '" />';
  }

  // ==================== BỘ ICON VECTOR 2.5D DÙNG CHUNG ====================
  var ICON = {
    apple: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="13" ry="3.5" fill="rgba(15,23,42,0.14)"/>' +
        '<path d="M24 14 C14 13, 8 21, 10 31 C12 39, 19 42, 24 40 C29 42, 36 39, 38 31 C40 21, 34 13, 24 14 Z" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>' +
        '<path d="M16 19 C13 22, 13 28, 16 32" stroke="rgba(255,255,255,0.55)" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M24 14 C24 9, 26 7, 29 6" stroke="#78350F" stroke-width="2.6" stroke-linecap="round"/>' +
        '<path d="M24 12 C28 7, 35 7, 36 12 C32 15, 27 14, 24 12 Z" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>' +
        "</g>";
    },
    carrot: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="11" ry="3.2" fill="rgba(15,23,42,0.14)"/>' +
        '<path d="M24 14 C20 6, 28 5, 25 14 M24 14 C29 7, 36 9, 27 15 M23 14 C18 9, 13 11, 21 15" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M16 17 C16 14, 32 14, 32 17 L26 41 C25 43, 23 43, 22 41 Z" fill="#F97316" stroke="#C2410C" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M19 22 H24 M21 28 H26 M22 34 H25" stroke="#FED7AA" stroke-width="2" stroke-linecap="round"/>' +
        "</g>";
    },
    star: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="12" ry="3.2" fill="rgba(15,23,42,0.14)"/>' +
        '<polygon points="24,6 29.5,17 41.5,18.8 32.8,27.2 34.8,39.2 24,33.5 13.2,39.2 15.2,27.2 6.5,18.8 18.5,17" fill="#FACC15" stroke="#D97706" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<polygon points="24,9 27.8,17.5 24,23 19.5,18" fill="rgba(255,255,255,0.48)"/>' +
        "</g>";
    },
    bird: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="12" ry="3" fill="rgba(15,23,42,0.14)"/>' +
        '<ellipse cx="24" cy="27" rx="13" ry="11" fill="#38BDF8" stroke="#0284C7" stroke-width="2"/>' +
        '<circle cx="17" cy="21" r="8" fill="#0EA5E9" stroke="#0284C7" stroke-width="2"/>' +
        '<path d="M23 26 C31 23, 36 28, 30 33 C25 35, 21 31, 23 26 Z" fill="#BAE6FD"/>' +
        '<polygon points="9,20 4,22 10,24" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>' +
        '<circle cx="15" cy="19" r="2" fill="#0F172A"/>' +
        '<path d="M21 38 V42 M27 38 V42" stroke="#D97706" stroke-width="2" stroke-linecap="round"/>' +
        "</g>";
    },
    balloon: function (x, y, s, col) {
      var c = col || "#EC4899";
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<path d="M24 34 Q27 39 22 44" stroke="#64748B" stroke-width="2" stroke-linecap="round"/>' +
        '<ellipse cx="24" cy="20" rx="12" ry="14" fill="' + c + '" stroke="#FFFFFF" stroke-width="2"/>' +
        '<polygon points="24,33 21,36 27,36" fill="' + c + '"/>' +
        '<ellipse cx="19" cy="14" rx="3.2" ry="5" fill="rgba(255,255,255,0.45)" transform="rotate(-18 19 14)"/>' +
        "</g>";
    },
    crayon: function (x, y, s, col) {
      var c = col || "#3B82F6";
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<g transform="rotate(-28 24 24)">' +
        '<rect x="18" y="13" width="12" height="26" rx="2" fill="' + c + '" stroke="#1E293B" stroke-width="1.8"/>' +
        '<polygon points="18,13 24,4 30,13" fill="' + c + '" stroke="#1E293B" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<rect x="18" y="18" width="12" height="4" fill="rgba(255,255,255,0.6)"/>' +
        '<rect x="18" y="30" width="12" height="4" fill="rgba(15,23,42,0.2)"/>' +
        "</g></g>";
    },
    flower: function (x, y, s, col) {
      var c = col || "#F43F5E";
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<path d="M24 24 V43" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M24 35 C30 31, 35 33, 33 38 C29 39, 25 38, 24 35 Z" fill="#22C55E"/>' +
        '<circle cx="24" cy="13" r="6" fill="' + c + '"/>' +
        '<circle cx="32" cy="19" r="6" fill="' + c + '"/>' +
        '<circle cx="29" cy="28" r="6" fill="' + c + '"/>' +
        '<circle cx="19" cy="28" r="6" fill="' + c + '"/>' +
        '<circle cx="16" cy="19" r="6" fill="' + c + '"/>' +
        '<circle cx="24" cy="21" r="5.5" fill="#FACC15" stroke="#FFFFFF" stroke-width="1.8"/>' +
        "</g>";
    },
    tree: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="12" ry="3" fill="rgba(15,23,42,0.14)"/>' +
        '<rect x="20" y="28" width="8" height="14" rx="2" fill="#92400E"/>' +
        '<circle cx="17" cy="23" r="9" fill="#16A34A"/>' +
        '<circle cx="31" cy="23" r="9" fill="#15803D"/>' +
        '<circle cx="24" cy="16" r="11" fill="#22C55E"/>' +
        '<circle cx="21" cy="13" r="4" fill="rgba(255,255,255,0.28)"/>' +
        "</g>";
    },
    fish: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="42" rx="12" ry="3" fill="rgba(15,23,42,0.12)"/>' +
        '<polygon points="34,24 44,16 44,32" fill="#F97316" stroke="#C2410C" stroke-width="1.8" stroke-linejoin="round"/>' +
        '<ellipse cx="22" cy="24" rx="14" ry="10" fill="#FB923C" stroke="#C2410C" stroke-width="2"/>' +
        '<path d="M18 16 C20 21, 20 27, 18 32" stroke="#FEF3C7" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="14" cy="22" r="2.2" fill="#0F172A"/>' +
        '<circle cx="13.4" cy="21.4" r="0.8" fill="#FFFFFF"/>' +
        "</g>";
    },
    duck: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="42" rx="12" ry="3" fill="rgba(15,23,42,0.12)"/>' +
        '<ellipse cx="26" cy="30" rx="12" ry="9" fill="#FACC15" stroke="#CA8A04" stroke-width="2"/>' +
        '<circle cx="19" cy="19" r="8" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/>' +
        '<path d="M11 20 L5 21.5 L11 23" fill="#F97316" stroke="#C2410C" stroke-width="1.5" stroke-linejoin="round"/>' +
        '<circle cx="17" cy="17.5" r="1.8" fill="#0F172A"/>' +
        "</g>";
    },
    frog: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="42" rx="13" ry="3" fill="rgba(15,23,42,0.12)"/>' +
        '<ellipse cx="24" cy="30" rx="14" ry="10" fill="#22C55E" stroke="#15803D" stroke-width="2"/>' +
        '<circle cx="17" cy="18" r="5" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>' +
        '<circle cx="31" cy="18" r="5" fill="#4ADE80" stroke="#15803D" stroke-width="1.8"/>' +
        '<circle cx="17" cy="18" r="2.5" fill="#0F172A"/><circle cx="31" cy="18" r="2.5" fill="#0F172A"/>' +
        '<path d="M18 30 Q24 35 30 30" stroke="#14532D" stroke-width="2" stroke-linecap="round"/>' +
        "</g>";
    },
    book: function (x, y, s, col) {
      var c = col || "#3B82F6";
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="15" ry="3.2" fill="rgba(15,23,42,0.14)"/>' +
        '<path d="M7 14 C14 11, 20 12, 24 15 C28 12, 34 11, 41 14 V37 C34 34, 28 35, 24 38 C20 35, 14 34, 7 37 Z" fill="' + c + '" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M10 16 C15 14, 20 15, 24 17 V35 C20 33, 15 32, 10 34 Z" fill="#FFFFFF"/>' +
        '<path d="M38 16 C33 14, 28 15, 24 17 V35 C28 33, 33 32, 38 34 Z" fill="#F1F5F9"/>' +
        '<path d="M13 21 H20 M13 26 H20 M28 21 H35 M28 26 H35" stroke="#94A3B8" stroke-width="1.8" stroke-linecap="round"/>' +
        "</g>";
    },
    ball: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="13" ry="3.2" fill="rgba(15,23,42,0.15)"/>' +
        '<circle cx="24" cy="24" r="15" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.4"/>' +
        '<polygon points="24,16 30,21 28,28 20,28 18,21" fill="#0F766E"/>' +
        '<path d="M24 16 V9 M30 21 L37 18 M28 28 L33 35 M20 28 L15 35 M18 21 L11 18" stroke="#0F766E" stroke-width="2" stroke-linecap="round"/>' +
        "</g>";
    },
    cake: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<ellipse cx="24" cy="43" rx="14" ry="3.2" fill="rgba(15,23,42,0.14)"/>' +
        '<rect x="11" y="23" width="26" height="16" rx="4" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>' +
        '<path d="M11 24 C15 28, 19 22, 24 25 C29 28, 33 22, 37 24 V20 C37 18, 35 17, 33 17 H15 C13 17, 11 18, 11 20 Z" fill="#F472B6" stroke="#DB2777" stroke-width="1.6"/>' +
        '<circle cx="24" cy="14" r="3.5" fill="#EF4444"/>' +
        "</g>";
    },
    sun: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<circle cx="24" cy="24" r="10" fill="#FACC15" stroke="#F59E0B" stroke-width="2.2"/>' +
        '<path d="M24 5 V10 M24 38 V43 M5 24 H10 M38 24 H43 M10 10 L14 14 M34 34 L38 38 M38 10 L34 14 M14 34 L10 38" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>' +
        '<circle cx="21" cy="22" r="1.4" fill="#78350F"/><circle cx="27" cy="22" r="1.4" fill="#78350F"/>' +
        '<path d="M21 26 Q24 28.5 27 26" stroke="#78350F" stroke-width="1.6" stroke-linecap="round"/>' +
        "</g>";
    },
    moon: function (x, y, s) {
      return '<g transform="translate(' + x + " " + y + ") scale(" + s + ')">' +
        '<path d="M29 10 C19 11, 13 20, 15 30 C17 37, 25 41, 33 38 C25 37, 21 30, 22 22 C23 16, 26 12, 29 10 Z" fill="#FDE047" stroke="#CA8A04" stroke-width="2" stroke-linejoin="round"/>' +
        '<polygon points="35,13 36.6,16.5 40.5,17 37.5,19.5 38.3,23.2 35,21.2 31.7,23.2 32.5,19.5 29.5,17 33.4,16.5" fill="#FACC15"/>' +
        "</g>";
    }
  };

  function iconByEmoji(emoji) {
    var e = String(emoji || "");
    if (e.indexOf("🍎") !== -1) return ICON.apple;
    if (e.indexOf("🥕") !== -1) return ICON.carrot;
    if (e.indexOf("🐦") !== -1) return ICON.bird;
    if (e.indexOf("⭐") !== -1 || e.indexOf("🌟") !== -1) return ICON.star;
    if (e.indexOf("🎈") !== -1) return ICON.balloon;
    if (e.indexOf("🖍") !== -1 || e.indexOf("✏") !== -1) return ICON.crayon;
    if (e.indexOf("🌺") !== -1 || e.indexOf("🌸") !== -1 || e.indexOf("🌻") !== -1) return ICON.flower;
    if (e.indexOf("🐟") !== -1 || e.indexOf("🐠") !== -1) return ICON.fish;
    if (e.indexOf("🦆") !== -1) return ICON.duck;
    if (e.indexOf("🐸") !== -1) return ICON.frog;
    if (e.indexOf("📖") !== -1 || e.indexOf("📚") !== -1 || e.indexOf("📘") !== -1) return ICON.book;
    if (e.indexOf("⚽") !== -1) return ICON.ball;
    if (e.indexOf("🍰") !== -1 || e.indexOf("🧁") !== -1 || e.indexOf("🍪") !== -1) return ICON.cake;
    if (e.indexOf("🌳") !== -1 || e.indexOf("🪴") !== -1) return ICON.tree;
    if (e.indexOf("☀") !== -1) return ICON.sun;
    if (e.indexOf("🌙") !== -1) return ICON.moon;
    return ICON.star;
  }

  function iconByKeyword(normText) {
    if (/\b(tao|apple)\b/.test(normText)) return ICON.apple;
    if (/\b(ca rot|carrot)\b/.test(normText)) return ICON.carrot;
    if (/\b(sao|star)\b/.test(normText)) return ICON.star;
    if (/\b(chim|bird)\b/.test(normText)) return ICON.bird;
    if (/\b(bong bay|balloon)\b/.test(normText)) return ICON.balloon;
    if (/\b(but|crayon|pencil)\b/.test(normText)) return ICON.crayon;
    if (/\b(hoa|flower|phuong)\b/.test(normText)) return ICON.flower;
    if (/\b(ca|fish)\b/.test(normText) && !/\bca chep\b/.test(normText)) return ICON.fish;
    if (/\b(vit|duck)\b/.test(normText)) return ICON.duck;
    if (/\b(ech|frog)\b/.test(normText)) return ICON.frog;
    if (/\b(sach|vo|quyen|book)\b/.test(normText)) return ICON.book;
    if (/\b(bong|ball)\b/.test(normText)) return ICON.ball;
    if (/\b(banh|cake)\b/.test(normText)) return ICON.cake;
    if (/\b(cay|tree|tre)\b/.test(normText)) return ICON.tree;
    return null;
  }

  // ==================== BỘ NỀN PASTEL 2.5D THEO OPTION IDX ====================
  var OPT_SCENES = [
    { top: "#EFF6FF", bot: "#DBEAFE", hill: "#BFDBFE", accent: "#3B82F6", badge: "#1D4ED8" },
    { top: "#FFF1F2", bot: "#FFE4E6", hill: "#FECDD3", accent: "#F43F5E", badge: "#BE123C" },
    { top: "#FFFBEB", bot: "#FEF3C7", hill: "#FDE68A", accent: "#F59E0B", badge: "#B45309" },
    { top: "#ECFDF5", bot: "#D1FAE5", hill: "#A7F3D0", accent: "#10B981", badge: "#047857" }
  ];

  function buildOptionBackdrop(idx) {
    var sc = OPT_SCENES[(Number(idx) || 0) % OPT_SCENES.length];
    var shift = ((Number(idx) || 0) % 4) * 16;
    var defs = '<linearGradient id="optBg" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + sc.top + '"/>' +
      '<stop offset="100%" stop-color="' + sc.bot + '"/>' +
      "</linearGradient>";
    var bg = '<rect x="0" y="0" width="240" height="148" rx="18" fill="url(#optBg)"/>' +
      '<circle cx="' + (34 + shift) + '" cy="26" r="18" fill="rgba(255,255,255,0.65)"/>' +
      '<circle cx="' + (206 - shift) + '" cy="32" r="22" fill="rgba(255,255,255,0.55)"/>' +
      '<path d="M0 118 Q68 ' + (98 + (idx % 2) * 10) + " 130 116 T240 110 V148 H0 Z" + '" fill="' + sc.hill + '" opacity="0.68"/>' +
      '<rect x="6" y="6" width="228" height="136" rx="14" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>';
    return { defs: defs, bg: bg, sc: sc };
  }

  // ==================== PARSER & TRÌNH VẼ CHUYÊN ĐỀ ====================

  // 1. Đồng hồ kim 2.5D
  function parseClockTime(text, prompt) {
    var norm = stripTone(text);
    var m = norm.match(/(\d{1,2})\s*gio\s*(\d{1,2})?/);
    if (m) {
      var h = parseInt(m[1], 10);
      var min = m[2] ? parseInt(m[2], 10) : 0;
      if (norm.indexOf("ruoi") !== -1) min = 30;
      return { hour: h, minute: min, label: String(h) + ":" + (min < 10 ? "0" + min : min) };
    }
    var enWords = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12 };
    var pNorm = stripTone(prompt);
    if (/\b(clock|time|gio|o'clock|thirty|fifteen)\b/.test(norm + " " + pNorm)) {
      var hm = norm.match(/\b(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/);
      if (hm) {
        var eh = enWords[hm[1]];
        var em = 0;
        if (norm.indexOf("thirty") !== -1) em = 30;
        else if (norm.indexOf("fifteen") !== -1) em = 15;
        else if (norm.indexOf("forty-five") !== -1) em = 45;
        return { hour: eh, minute: em, label: eh + ":" + (em < 10 ? "0" + em : em) };
      }
    }
    return null;
  }

  function drawClockScene(clock, sc) {
    var cx = 104, cy = 74, r = 52;
    var hAng = ((clock.hour % 12) * 30) + (clock.minute * 0.5);
    var mAng = clock.minute * 6;
    var ticks = "";
    for (var i = 0; i < 12; i++) {
      var a = (i * 30 - 90) * Math.PI / 180;
      var x1 = cx + Math.cos(a) * 40;
      var y1 = cy + Math.sin(a) * 40;
      var x2 = cx + Math.cos(a) * 45;
      var y2 = cy + Math.sin(a) * 45;
      ticks += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + (i % 3 === 0 ? "#0F172A" : "#94A3B8") + '" stroke-width="' + (i % 3 === 0 ? "2.8" : "1.8") + '" stroke-linecap="round"/>';
    }
    var card = '<ellipse cx="104" cy="132" rx="44" ry="7" fill="rgba(15,23,42,0.14)"/>' +
      '<circle cx="104" cy="78" r="' + r + '" fill="#0284C7"/>' +
      '<circle cx="104" cy="74" r="' + r + '" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3.5"/>' +
      '<circle cx="104" cy="74" r="46" fill="#FFFFFF"/>' +
      ticks +
      '<text x="104" y="40" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="10" font-weight="900" fill="#1E293B">12</text>' +
      '<text x="140" y="78" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="10" font-weight="900" fill="#1E293B">3</text>' +
      '<text x="104" y="114" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="10" font-weight="900" fill="#1E293B">6</text>' +
      '<text x="68" y="78" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="10" font-weight="900" fill="#1E293B">9</text>' +
      '<g transform="rotate(' + hAng.toFixed(1) + " " + cx + " " + cy + ')">' +
      '<line x1="104" y1="77" x2="104" y2="50" stroke="#1E293B" stroke-width="4.8" stroke-linecap="round"/>' +
      "</g>" +
      '<g transform="rotate(' + mAng.toFixed(1) + " " + cx + " " + cy + ')">' +
      '<line x1="104" y1="79" x2="104" y2="38" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>' +
      "</g>" +
      '<circle cx="104" cy="74" r="4.5" fill="#FACC15" stroke="#1E293B" stroke-width="1.8"/>' +
      // Khối giờ số ở góc phải
      drawToyBlock(168, 48, 52, clock.label, 2, 3);
    return card;
  }

  // 2. Phân số & Phần trăm 2.5D
  function parseFractionOrPercent(text) {
    var s = String(text || "").trim();
    var pm = s.match(/(\d+(?:[.,]\d+)?)\s*%/);
    if (pm) {
      var val = parseFloat(pm[1].replace(",", "."));
      return { kind: "percent", pct: Math.max(0, Math.min(100, val)), label: pm[1] + "%" };
    }
    var fm = s.match(/\b(\d+)\s*\/\s*(\d+)\b/);
    if (fm && !/\d{1,2}\/\d{1,2}\/\d{2,4}/.test(s) && s.indexOf("20/11") === -1 && s.indexOf("30/4") === -1 && s.indexOf("2/4") === -1 || (fm && parseInt(fm[2], 10) <= 25 && s.indexOf("nhịp") === -1)) {
      var num = parseInt(fm[1], 10);
      var den = parseInt(fm[2], 10);
      if (den > 0 && den <= 25 && s.indexOf("20/11") === -1) {
        return { kind: "fraction", num: num, den: den, label: num + "/" + den };
      }
    }
    return null;
  }

  function drawFractionScene(fr, sc) {
    if (fr.kind === "percent") {
      var cx = 92, cy = 74, r = 46;
      var angle = (fr.pct / 100) * 360;
      var rad = (angle - 90) * Math.PI / 180;
      var x2 = cx + r * Math.cos(rad);
      var y2 = cy + r * Math.sin(rad);
      var large = angle > 180 ? 1 : 0;
      var slice = fr.pct >= 100
        ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + sc.accent + '"/>'
        : '<path d="M ' + cx + " " + cy + " L " + cx + " " + (cy - r) + " A " + r + " " + r + " 0 " + large + " 1 " + x2.toFixed(1) + " " + y2.toFixed(1) + ' Z" fill="' + sc.accent + '" stroke="#FFFFFF" stroke-width="2.5"/>';
      return '<ellipse cx="92" cy="128" rx="42" ry="7" fill="rgba(15,23,42,0.14)"/>' +
        '<circle cx="92" cy="78" r="48" fill="#94A3B8"/>' +
        '<circle cx="92" cy="74" r="48" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="3"/>' +
        '<circle cx="92" cy="74" r="46" fill="#E2E8F0"/>' +
        slice +
        '<circle cx="92" cy="74" r="18" fill="#FFFFFF"/>' +
        drawToyBlock(158, 46, 56, fr.label, 1, 3);
    }

    var den = Math.max(1, Math.min(12, fr.den));
    var num = Math.max(0, fr.num);
    var cx2 = 90, cy2 = 74, r2 = 46;
    var slices = "";
    if (den === 1) {
      slices = '<circle cx="' + cx2 + '" cy="' + cy2 + '" r="' + r2 + '" fill="' + sc.accent + '" stroke="#FFFFFF" stroke-width="2.5"/>';
    } else {
      for (var k = 0; k < den; k++) {
        var a1 = (k * 2 * Math.PI / den) - Math.PI / 2;
        var a2 = ((k + 1) * 2 * Math.PI / den) - Math.PI / 2;
        var p1x = cx2 + r2 * Math.cos(a1);
        var p1y = cy2 + r2 * Math.sin(a1);
        var p2x = cx2 + r2 * Math.cos(a2);
        var p2y = cy2 + r2 * Math.sin(a2);
        var la = (a2 - a1) > Math.PI ? 1 : 0;
        slices += '<path d="M ' + cx2 + " " + cy2 + " L " + p1x.toFixed(1) + " " + p1y.toFixed(1) + " A " + r2 + " " + r2 + " 0 " + la + " 1 " + p2x.toFixed(1) + " " + p2y.toFixed(1) + ' Z" fill="' + (k < num ? sc.accent : "#F1F5F9") + '" stroke="#FFFFFF" stroke-width="2.5" stroke-linejoin="round"/>';
      }
    }
    return '<ellipse cx="90" cy="128" rx="42" ry="7" fill="rgba(15,23,42,0.14)"/>' +
      '<circle cx="90" cy="78" r="48" fill="#CBD5E1"/>' +
      slices +
      drawToyBlock(158, 46, 56, fr.label, 4, -3);
  }

  // 3. Hình học 2.5D có độ dày & mắt cười đáng yêu
  function drawCuteEyes(cx, cy) {
    return '<circle cx="' + (cx - 10) + '" cy="' + cy + '" r="3" fill="#0F172A"/>' +
      '<circle cx="' + (cx + 10) + '" cy="' + cy + '" r="3" fill="#0F172A"/>' +
      '<circle cx="' + (cx - 9) + '" cy="' + (cy - 1) + '" r="1" fill="#FFFFFF"/>' +
      '<circle cx="' + (cx + 11) + '" cy="' + (cy - 1) + '" r="1" fill="#FFFFFF"/>' +
      '<path d="M' + (cx - 5) + " " + (cy + 6) + " Q" + cx + " " + (cy + 11) + " " + (cx + 5) + " " + (cy + 6) + '" stroke="#0F172A" stroke-width="2" stroke-linecap="round"/>';
  }

  function detectGeometry(normText, normPrompt) {
    var combo = normText;
    if (/ban kinh|duong kinh/.test(normPrompt) && /\d+\s*cm/.test(normText)) return "radius_diameter";
    if (/lap phuong|rubik/.test(combo)) return "cube";
    if (/hinh tru|tru tron/.test(combo)) return "cylinder";
    if (/tam giac/.test(combo)) return "triangle";
    if (/chu nhat/.test(combo)) return "rectangle";
    if (/hinh vuong/.test(combo)) return "square";
    if (/hinh thang/.test(combo)) return "trapezoid";
    if (/hinh thoi/.test(combo)) return "rhombus";
    if (/hinh tron/.test(combo)) return "circle";
    if (/goc vuong/.test(combo)) return "right_angle";
    if (/goc nhon/.test(combo)) return "acute_angle";
    if (/goc tu/.test(combo)) return "obtuse_angle";
    if (/goc bet/.test(combo)) return "straight_angle";
    if (/song song/.test(combo)) return "parallel";
    if (/vuong goc/.test(combo)) return "perpendicular";
    if (/ngoi sao/.test(combo) && /hinh/.test(combo)) return "star_shape";
    return null;
  }

  function drawGeometryScene(kind, text, sc) {
    var shadow = '<ellipse cx="120" cy="126" rx="52" ry="8" fill="rgba(15,23,42,0.14)"/>';
    var face = "";
    switch (kind) {
      case "circle":
        face = shadow +
          '<circle cx="120" cy="76" r="46" fill="#0284C7"/>' +
          '<circle cx="120" cy="69" r="46" fill="#38BDF8" stroke="#FFFFFF" stroke-width="4"/>' +
          '<ellipse cx="102" cy="46" rx="14" ry="6" fill="rgba(255,255,255,0.4)" transform="rotate(-22 102 46)"/>' +
          drawCuteEyes(120, 68);
        break;
      case "square":
        face = shadow +
          '<rect x="76" y="33" width="88" height="88" rx="12" fill="#D97706"/>' +
          '<rect x="76" y="25" width="88" height="88" rx="12" fill="#FBBF24" stroke="#FFFFFF" stroke-width="4"/>' +
          drawCuteEyes(120, 68);
        break;
      case "rectangle":
        face = shadow +
          '<rect x="46" y="42" width="148" height="76" rx="12" fill="#059669"/>' +
          '<rect x="46" y="34" width="148" height="76" rx="12" fill="#34D399" stroke="#FFFFFF" stroke-width="4"/>' +
          drawCuteEyes(120, 70);
        break;
      case "triangle":
        face = shadow +
          '<polygon points="120,25 174,116 66,116" fill="#EA580C" stroke="#EA580C" stroke-width="6" stroke-linejoin="round"/>' +
          '<polygon points="120,18 174,109 66,109" fill="#FB923C" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>' +
          drawCuteEyes(120, 82);
        break;
      case "trapezoid":
        face = shadow +
          '<polygon points="84,36 156,36 184,114 56,114" fill="#7C3AED" stroke="#7C3AED" stroke-width="5" stroke-linejoin="round"/>' +
          '<polygon points="84,29 156,29 184,107 56,107" fill="#A78BFA" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>' +
          drawCuteEyes(120, 70);
        break;
      case "rhombus":
        face = shadow +
          '<polygon points="120,24 172,74 120,122 68,74" fill="#DB2777"/>' +
          '<polygon points="120,18 172,68 120,116 68,68" fill="#F472B6" stroke="#FFFFFF" stroke-width="4" stroke-linejoin="round"/>' +
          drawCuteEyes(120, 68);
        break;
      case "cube":
        face = shadow +
          '<polygon points="74,50 126,50 126,114 74,114" fill="#3B82F6" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
          '<polygon points="74,50 104,28 156,28 126,50" fill="#93C5FD" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
          '<polygon points="126,50 156,28 156,92 126,114" fill="#1D4ED8" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
          drawCuteEyes(100, 82);
        break;
      case "cylinder":
        face = shadow +
          '<path d="M80 42 V104 A40 14 0 0 0 160 104 V42 Z" fill="#0EA5E9" stroke="#FFFFFF" stroke-width="3.5"/>' +
          '<ellipse cx="120" cy="42" rx="40" ry="14" fill="#7DD3FC" stroke="#FFFFFF" stroke-width="3.5"/>' +
          drawCuteEyes(120, 78);
        break;
      case "right_angle":
        face = '<path d="M82 32 V108 H162" stroke="#1D4ED8" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<rect x="82" y="84" width="24" height="24" fill="rgba(239,68,68,0.28)" stroke="#EF4444" stroke-width="3"/>';
        break;
      case "acute_angle":
        face = '<path d="M150 38 L78 106 H168" stroke="#059669" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M110 106 A32 32 0 0 0 101 84" stroke="#F59E0B" stroke-width="4" fill="none"/>';
        break;
      case "obtuse_angle":
        face = '<path d="M62 42 L114 106 H180" stroke="#7C3AED" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
          '<path d="M144 106 A30 30 0 0 0 96 82" stroke="#F59E0B" stroke-width="4" fill="none"/>';
        break;
      case "straight_angle":
        face = '<line x1="46" y1="82" x2="194" y2="82" stroke="#0EA5E9" stroke-width="8" stroke-linecap="round"/>' +
          '<circle cx="120" cy="82" r="7" fill="#EF4444" stroke="#FFFFFF" stroke-width="2.5"/>' +
          '<path d="M90 82 A30 30 0 0 1 150 82" stroke="#F59E0B" stroke-width="4" fill="none"/>';
        break;
      case "parallel":
        face = '<line x1="54" y1="54" x2="186" y2="54" stroke="#3B82F6" stroke-width="8" stroke-linecap="round"/>' +
          '<line x1="54" y1="94" x2="186" y2="94" stroke="#10B981" stroke-width="8" stroke-linecap="round"/>';
        break;
      case "perpendicular":
        face = '<line x1="56" y1="98" x2="184" y2="98" stroke="#3B82F6" stroke-width="8" stroke-linecap="round"/>' +
          '<line x1="120" y1="30" x2="120" y2="118" stroke="#EC4899" stroke-width="8" stroke-linecap="round"/>' +
          '<rect x="120" y="78" width="20" height="20" fill="rgba(245,158,11,0.3)" stroke="#F59E0B" stroke-width="3"/>';
        break;
      case "radius_diameter":
        face = shadow +
          '<circle cx="94" cy="74" r="44" fill="#E0F2FE" stroke="#0284C7" stroke-width="4"/>' +
          '<line x1="50" y1="74" x2="138" y2="74" stroke="#EF4444" stroke-width="4" stroke-linecap="round"/>' +
          '<circle cx="94" cy="74" r="5" fill="#0F172A"/>' +
          drawToyBlock(154, 48, 56, String(text || "").replace(/\s+/g, ""), 0, 2);
        break;
      default:
        face = ICON.star(76, 30, 1.85);
    }
    return face;
  }

  // 4. Đếm số & đồ vật
  var EN_NUMS = {
    one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
    eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20
  };

  function parseCountOption(text, prompt) {
    var norm = stripTone(text);
    var pNorm = stripTone(prompt);
    var m = norm.match(/^(\d+(?:\s+\d+)*)\s*(.*)$/);
    var num = null;
    var tail = "";
    if (m && !/gio|cm|m2|m3|km|%|\/|dong/.test(norm)) {
      num = parseInt(m[1].replace(/\s+/g, ""), 10);
      tail = m[2] || "";
    } else {
      var words = norm.split(/\s+/);
      if (words.length <= 2 && EN_NUMS.hasOwnProperty(words[0])) {
        num = EN_NUMS[words[0]];
        tail = words.slice(1).join(" ");
      }
    }
    if (num == null || isNaN(num)) return null;
    var iconFn = iconByKeyword(tail) || iconByKeyword(pNorm);
    if (!iconFn && num <= 20 && (/dem|bao nhieu|may|count|star|bong bay|tao|ca rot/.test(pNorm) || EN_NUMS.hasOwnProperty(norm))) {
      iconFn = /sao|star/.test(pNorm) ? ICON.star : (/bong bay/.test(pNorm) ? ICON.balloon : ICON.apple);
    }
    if (!iconFn && num >= 100) {
      // Số lớn lớp 3-4 như "9 876" -> vẽ bảng số 2.5D
      return { num: num, raw: text, iconFn: null };
    }
    if (!iconFn && num <= 100) {
      return { num: num, raw: text, iconFn: null };
    }
    return { num: num, raw: text, iconFn: iconFn };
  }

  function drawCountScene(info) {
    if (!info.iconFn || info.num > 12) {
      // Vẽ cụm thẻ số + đồ vật đại diện
      var tiles = renderNumericCluster(String(info.raw).trim(), 20, 42);
      if (info.iconFn) {
        return info.iconFn(28, 30, 1.55) + info.iconFn(64, 54, 1.25) + drawToyBlock(136, 40, 62, String(info.num), 1, 3);
      }
      return tiles;
    }
    var n = Math.max(1, Math.min(10, info.num));
    var cols = n <= 3 ? n : (n <= 6 ? 3 : (n <= 8 ? 4 : 5));
    var rows = Math.ceil(n / cols);
    var scale = n <= 3 ? 1.15 : (n <= 6 ? 0.92 : 0.76);
    var itemSize = 48 * scale;
    var gapX = n <= 4 ? 10 : 5;
    var gapY = 6;
    var areaW = 166;
    var totalW = cols * itemSize + (cols - 1) * gapX;
    var totalH = rows * itemSize + (rows - 1) * gapY;
    var startX = 14 + (areaW - totalW) / 2;
    var startY = (148 - totalH) / 2;
    var out = "";
    for (var i = 0; i < n; i++) {
      var r = Math.floor(i / cols);
      var c = i % cols;
      var ix = startX + c * (itemSize + gapX);
      var iy = startY + r * (itemSize + gapY);
      out += info.iconFn(ix.toFixed(1), iy.toFixed(1), scale.toFixed(2));
    }
    out += drawToyBlock(182, 48, 44, String(info.num), info.num, 3);
    return out;
  }

  function renderNumericCluster(raw, x, y) {
    var clean = String(raw || "").trim();
    var chars = Array.from(clean).slice(0, 8);
    var tile = chars.length <= 3 ? 44 : (chars.length <= 5 ? 36 : 28);
    var gap = 4;
    var totalW = chars.length * tile + (chars.length - 1) * gap;
    var startX = Math.max(12, (240 - totalW) / 2);
    var curY = (148 - tile) / 2;
    var res = "";
    for (var i = 0; i < chars.length; i++) {
      if (chars[i] === " ") continue;
      res += drawToyBlock(startX + i * (tile + gap), curY, tile, chars[i], i, (i % 2 === 0 ? -3 : 3));
    }
    return res;
  }

  // 5. Dấu câu
  function parsePunctuation(text) {
    var norm = stripTone(text);
    if (/dau cham hoi|hoi cham|\(\?\)/.test(norm)) return { sym: "?", name: "HỎI" };
    if (/dau cham than|cam than|\(!\)/.test(norm)) return { sym: "!", name: "THAN" };
    if (/dau phay|\(,\)/.test(norm)) return { sym: ",", name: "PHẨY" };
    if (/dau gach ngang|\(-\)/.test(norm)) return { sym: "-", name: "GẠCH" };
    if (/dau hai cham/.test(norm)) return { sym: ":", name: "HAI CHẤM" };
    if (/dau cham\b|\(\.\)/.test(norm)) return { sym: ".", name: "CHẤM" };
    return null;
  }

  function drawPunctuationScene(p, idx) {
    return '<rect x="34" y="24" width="114" height="98" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>' +
      '<line x1="48" y1="52" x2="132" y2="52" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="48" y1="74" x2="120" y2="74" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>' +
      '<line x1="48" y1="96" x2="96" y2="96" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>' +
      drawToyBlock(134, 34, 68, p.sym, idx, -4) +
      ICON.crayon(28, 78, 1.0, "#F59E0B");
  }

  // 6. Màu sắc 2.5D
  var COLOR_WORDS = [
    { re: /\b(do|red)\b/, hex: "#EF4444", dark: "#B91C1C" },
    { re: /\b(vang|yellow)\b/, hex: "#FACC15", dark: "#CA8A04" },
    { re: /\b(xanh la|xanh luc|green)\b/, hex: "#22C55E", dark: "#15803D" },
    { re: /\b(xanh duong|xanh lam|blue)\b/, hex: "#3B82F6", dark: "#1D4ED8" },
    { re: /\b(da cam|mau cam|orange)\b/, hex: "#F97316", dark: "#C2410C" },
    { re: /\b(tim|purple)\b/, hex: "#8B5CF6", dark: "#6D28D9" },
    { re: /\b(hong|pink)\b/, hex: "#F472B6", dark: "#DB2777" },
    { re: /\b(nau|brown)\b/, hex: "#92400E", dark: "#78350F" },
    { re: /\b(den|black)\b/, hex: "#1E293B", dark: "#0F172A" },
    { re: /\b(trang|white)\b/, hex: "#FFFFFF", dark: "#CBD5E1" },
    { re: /\b(xam|gray|grey)\b/, hex: "#94A3B8", dark: "#475569" }
  ];

  function detectColors(normText) {
    var found = [];
    for (var i = 0; i < COLOR_WORDS.length; i++) {
      if (COLOR_WORDS[i].re.test(normText)) found.push(COLOR_WORDS[i]);
    }
    return found;
  }

  function drawPaintPot(cx, cy, hex, dark) {
    return '<ellipse cx="' + cx + '" cy="' + (cy + 36) + '" rx="26" ry="6" fill="rgba(15,23,42,0.14)"/>' +
      '<path d="M' + (cx - 26) + " " + (cy + 32) + " Q" + (cx - 8) + " " + (cy + 24) + " " + (cx + 12) + " " + (cy + 33) + " T" + (cx + 38) + " " + (cy + 31) + '" stroke="' + hex + '" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="' + (cx - 22) + '" y="' + (cy - 10) + '" width="44" height="42" rx="10" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2.5"/>' +
      '<rect x="' + (cx - 22) + '" y="' + (cy - 12) + '" width="44" height="12" rx="6" fill="' + hex + '" stroke="' + dark + '" stroke-width="2"/>' +
      '<path d="M' + (cx - 10) + " " + (cy - 1) + " V" + (cy + 14) + " C" + (cx - 10) + " " + (cy + 18) + " " + (cx - 4) + " " + (cy + 18) + " " + (cx - 4) + " " + (cy + 13) + " V" + (cy - 1) + ' Z" fill="' + hex + '"/>' +
      '<g transform="rotate(28 ' + (cx + 12) + " " + (cy - 18) + ')">' +
      '<rect x="' + (cx + 8) + '" y="' + (cy - 44) + '" width="7" height="32" rx="3" fill="#D97706"/>' +
      '<path d="M' + (cx + 6) + " " + (cy - 14) + " H" + (cx + 17) + " L" + (cx + 12) + " " + (cy - 2) + ' Z" fill="' + hex + '" stroke="' + dark + '" stroke-width="1.2"/>' +
      "</g>";
  }

  function drawColorScene(colors) {
    if (colors.length === 1) {
      return drawPaintPot(116, 78, colors[0].hex, colors[0].dark);
    }
    var n = Math.min(3, colors.length);
    var spacing = 64;
    var startX = 120 - ((n - 1) * spacing) / 2;
    var out = "";
    for (var i = 0; i < n; i++) {
      var cx = startX + i * spacing;
      out += '<ellipse cx="' + cx + '" cy="112" rx="22" ry="5" fill="rgba(15,23,42,0.14)"/>' +
        '<path d="M' + cx + " 34 C" + (cx - 24) + " 66, " + (cx - 22) + " 106, " + cx + " 106 C" + (cx + 22) + " 106, " + (cx + 24) + " 66, " + cx + ' 34 Z" fill="' + colors[i].hex + '" stroke="' + colors[i].dark + '" stroke-width="3"/>' +
        '<ellipse cx="' + (cx - 6) + '" cy="72" rx="4" ry="10" fill="rgba(255,255,255,0.42)" transform="rotate(-14 ' + (cx - 6) + ' 72)"/>';
    }
    return out;
  }

  // 7. Âm nhạc 2.5D
  function drawMusicScene(text, idx) {
    var norm = stripTone(text);
    var lines = "";
    for (var l = 0; l < 5; l++) {
      var y = 42 + l * 14;
      lines += '<line x1="22" y1="' + y + '" x2="218" y2="' + y + '" stroke="#94A3B8" stroke-width="2"/>';
    }
    var notes = [];
    var allNames = ["do", "re", "mi", "pha", "fa", "son", "la", "si"];
    var showNames = ["Đô", "Rê", "Mi", "Pha", "Fa", "Son", "La", "Si"];
    for (var i = 0; i < allNames.length; i++) {
      if (new RegExp("\\b" + allNames[i] + "\\b").test(norm)) {
        notes.push({ lbl: showNames[i], pos: i % 6 });
      }
    }
    if (notes.length === 0) notes = [{ lbl: "♪", pos: 1 }, { lbl: "♫", pos: 3 }];
    var cols = ["#EF4444", "#F59E0B", "#10B981", "#0EA5E9", "#8B5CF6", "#EC4899"];
    var nSvg = "";
    var cnt = Math.min(4, notes.length);
    for (var j = 0; j < cnt; j++) {
      var nx = 76 + j * 40;
      var ny = 94 - notes[j].pos * 8;
      var c = cols[(j + idx) % cols.length];
      nSvg += '<ellipse cx="' + nx + '" cy="' + ny + '" rx="10" ry="7.5" fill="' + c + '" stroke="#FFFFFF" stroke-width="2"/>' +
        '<line x1="' + (nx + 9) + '" y1="' + ny + '" x2="' + (nx + 9) + '" y2="' + (ny - 28) + '" stroke="' + c + '" stroke-width="3.5" stroke-linecap="round"/>';
    }
    // Khóa nhạc cách điệu bằng path vector (không dùng ký tự Unicode)
    var clef = '<path d="M44 96 C52 96, 54 84, 46 82 C38 80, 36 90, 44 92 C52 93, 52 72, 46 56 C43 46, 48 36, 52 44 C55 52, 34 68, 36 84 C37 96, 46 106, 44 114 C42 119, 36 118, 36 113" stroke="#EC4899" stroke-width="3.5" stroke-linecap="round" fill="none"/>';
    return '<rect x="14" y="26" width="212" height="96" rx="14" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="2.5"/>' +
      lines + clef + nSvg;
  }

  // 8. Thư viện icon ngữ cảnh đa dạng cho 50+ chủ đề
  function drawSubjectScene(theme, text, ctx, idx) {
    var norm = stripTone(text);
    var pNorm = stripTone(ctx.prompt || "");
    var sc = OPT_SCENES[(idx || 0) % OPT_SCENES.length];

    // Giao thông & Biển báo & An toàn đường thủy
    if (/den do|dung lai/.test(norm)) {
      return drawTrafficLight("red");
    }
    if (/den xanh/.test(norm)) {
      return drawTrafficLight("green");
    }
    if (/den vang/.test(norm)) {
      return drawTrafficLight("yellow");
    }
    if (/vach ke|via he|sang duong|di sat mep/.test(norm)) {
      return '<rect x="26" y="42" width="188" height="72" rx="12" fill="#475569"/>' +
        '<rect x="44" y="54" width="22" height="48" rx="4" fill="#FFFFFF"/>' +
        '<rect x="82" y="54" width="22" height="48" rx="4" fill="#FFFFFF"/>' +
        '<rect x="120" y="54" width="22" height="48" rx="4" fill="#FFFFFF"/>' +
        '<rect x="158" y="54" width="22" height="48" rx="4" fill="#FFFFFF"/>' +
        drawCutePerson(120, 44, "#38BDF8");
    }
    if (/mu bao hiem|xe dap|phanh xe|xe may|xe buyt|xe tai/.test(norm)) {
      return '<ellipse cx="120" cy="118" rx="58" ry="8" fill="rgba(15,23,42,0.14)"/>' +
        '<rect x="52" y="48" width="136" height="56" rx="16" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3"/>' +
        '<rect x="66" y="58" width="26" height="20" rx="4" fill="#E0F2FE"/>' +
        '<rect x="100" y="58" width="26" height="20" rx="4" fill="#E0F2FE"/>' +
        '<rect x="134" y="58" width="38" height="20" rx="4" fill="#E0F2FE"/>' +
        '<circle cx="82" cy="108" r="14" fill="#1E293B" stroke="#FFFFFF" stroke-width="3"/>' +
        '<circle cx="158" cy="108" r="14" fill="#1E293B" stroke="#FFFFFF" stroke-width="3"/>';
    }
    if (/bien hieu lenh|bien bao/.test(norm)) {
      return '<rect x="116" y="84" width="8" height="46" rx="3" fill="#64748B"/>' +
        '<circle cx="120" cy="56" r="38" fill="#0284C7" stroke="#FFFFFF" stroke-width="4"/>' +
        '<path d="M104 56 H136 M124 44 L138 56 L124 68" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    if (/ao phao|be boi|thuyen|tau hoa|duong sat|thanh chan/.test(norm)) {
      return '<path d="M22 108 Q60 96 98 108 T174 108 T218 108 V136 H22 Z" fill="#38BDF8" opacity="0.65"/>' +
        '<path d="M62 84 H178 L162 110 H78 Z" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
        '<rect x="100" y="54" width="40" height="30" rx="8" fill="#EF4444" stroke="#FFFFFF" stroke-width="3"/>' +
        '<rect x="106" y="64" width="28" height="6" rx="2" fill="#FACC15"/>';
    }

    // Y tế, Răng, Rửa tay, Phòng cháy, Điện
    if (/danh rang|sau rang|nha si/.test(norm)) {
      return '<ellipse cx="120" cy="122" rx="42" ry="7" fill="rgba(15,23,42,0.12)"/>' +
        '<path d="M88 44 C82 32, 108 26, 120 38 C132 26, 158 32, 152 44 C148 64, 150 96, 138 104 C130 108, 126 84, 120 84 C114 84, 110 108, 102 104 C90 96, 92 64, 88 44 Z" fill="#FFFFFF" stroke="#38BDF8" stroke-width="3.5"/>' +
        '<rect x="134" y="68" width="66" height="10" rx="5" fill="#0EA5E9" transform="rotate(-18 134 68)"/>' +
        ICON.star(62, 26, 0.7);
    }
    if (/rua tay|xa phong|vi khuan/.test(norm)) {
      return '<circle cx="88" cy="52" r="14" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<circle cx="114" cy="40" r="10" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<circle cx="152" cy="50" r="12" fill="#BAE6FD" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<rect x="80" y="66" width="80" height="44" rx="18" fill="#FDBA74" stroke="#FFFFFF" stroke-width="3"/>' +
        '<path d="M104 92 C110 78, 130 78, 136 92" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>';
    }
    if (/114|khoi|chay|o cam|dien|day ho/.test(norm)) {
      return '<rect x="74" y="34" width="92" height="82" rx="16" fill="#FEE2E2" stroke="#EF4444" stroke-width="3.5"/>' +
        '<path d="M124 44 L104 74 H122 L114 104 L142 68 H122 Z" fill="#F59E0B" stroke="#B45309" stroke-width="2" stroke-linejoin="round"/>';
    }

    // Tin học, Mật khẩu, Bàn phím, Cây thư mục, Scratch, AI
    if (/f va j|ban phim/.test(norm) || (/ban phim/.test(pNorm) && /^[a-z]\s+va\s+[a-z]/.test(norm))) {
      return '<rect x="30" y="42" width="180" height="68" rx="14" fill="#334155" stroke="#FFFFFF" stroke-width="3"/>' +
        drawToyBlock(54, 54, 42, norm.charAt(0).toUpperCase(), 1, 0) +
        '<rect x="104" y="66" width="32" height="24" rx="6" fill="#64748B"/>' +
        drawToyBlock(144, 54, 42, norm.slice(-1).toUpperCase(), 3, 0);
    }
    if (/thu muc/.test(norm)) {
      return '<path d="M52 44 H96 L108 56 H184 V114 H52 Z" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M68 64 H104 L112 72 H168 V106 H68 Z" fill="#FDE047" stroke="#D97706" stroke-width="2" stroke-linejoin="round"/>';
    }
    if (/mat khau|rongxanh|123456|password|tenminh|bao mat|lua dao|phishing|thong tin ca nhan/.test(norm)) {
      return '<path d="M120 26 L168 44 V78 C168 104, 146 122, 120 130 C94 122, 72 104, 72 78 V44 Z" fill="#6366F1" stroke="#FFFFFF" stroke-width="3.5" stroke-linejoin="round"/>' +
        '<rect x="102" y="66" width="36" height="30" rx="8" fill="#FACC15" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<path d="M109 66 V58 C109 50, 131 50, 131 58 V66" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>';
    }
    if (/lap lai|re nhanh|scratch|khoi lenh|go loi|debug|xoay phai|di chuyen/.test(norm)) {
      return '<rect x="46" y="34" width="148" height="32" rx="10" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<rect x="64" y="66" width="130" height="30" rx="10" fill="#3B82F6" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<rect x="64" y="96" width="110" height="24" rx="8" fill="#10B981" stroke="#FFFFFF" stroke-width="2.5"/>';
    }
    if (/may tinh|man hinh|lung thang|den hoc|ai|tri tue nhan tao|tim kiem|tu khoa|slide|trinh chieu/.test(norm)) {
      return '<rect x="52" y="32" width="136" height="80" rx="12" fill="#4F46E5" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<rect x="64" y="44" width="112" height="56" rx="6" fill="#E0E7FF"/>' +
        '<path d="M98 112 L92 126 H148 L142 112 Z" fill="#4338CA"/>' +
        ICON.star(100, 52, 0.85);
    }
    if (/co-le|tua-vit|lap ghep/.test(norm)) {
      return '<rect x="64" y="42" width="112" height="68" rx="14" fill="#FEF3C7" stroke="#F59E0B" stroke-width="3"/>' +
        '<path d="M88 94 L138 48" stroke="#475569" stroke-width="10" stroke-linecap="round"/>' +
        '<circle cx="142" cy="46" r="14" fill="#94A3B8" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<circle cx="142" cy="46" r="6" fill="#FEF3C7"/>';
    }

    // Lịch sử - Địa lí Việt Nam
    if (/hoang sa|truong sa|bac bo|tay nguyen|nam bo|song hong|van lang|dien bien|30\/4|thang long|quoc ca|quoc ky|chau a|trai dat/.test(norm)) {
      return '<rect x="56" y="28" width="128" height="84" rx="10" fill="#EF4444" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<polygon points="120,44 126,62 145,62 130,73 135,91 120,80 105,91 110,73 95,62 114,62" fill="#FACC15"/>' +
        '<rect x="50" y="24" width="8" height="106" rx="4" fill="#78350F"/>';
    }
    if (/trong dong|dong son/.test(norm)) {
      return '<ellipse cx="120" cy="114" rx="54" ry="12" fill="#B45309"/>' +
        '<path d="M72 56 H168 L158 110 H82 Z" fill="#D97706" stroke="#FEF3C7" stroke-width="3"/>' +
        '<ellipse cx="120" cy="56" rx="48" ry="14" fill="#F59E0B" stroke="#FEF3C7" stroke-width="3"/>' +
        '<circle cx="120" cy="56" r="10" fill="#FEF3C7"/>';
    }

    // Khoa học, Tự nhiên, Thời tiết, Vũ trụ, Môi trường
    if (/binh minh|mat troi moc|huong dong|nang|sunny|xuan/.test(norm)) {
      return ICON.sun(76, 28, 1.8);
    }
    if (/hoang hon|chieu toi/.test(norm)) {
      return '<path d="M22 96 H218 V136 H22 Z" fill="#0284C7" opacity="0.5"/>' +
        '<circle cx="120" cy="86" r="34" fill="#F97316" stroke="#FDE047" stroke-width="4"/>' +
        '<rect x="22" y="96" width="196" height="40" fill="#0EA5E9" opacity="0.65"/>';
    }
    if (/mua|bao|rainy|stormy/.test(norm)) {
      return '<path d="M74 78 C58 78, 52 60, 68 54 C72 36, 98 32, 112 44 C128 34, 158 44, 156 64 C170 68, 166 84, 150 84 H74 Z" fill="#94A3B8" stroke="#FFFFFF" stroke-width="3"/>' +
        '<line x1="86" y1="94" x2="78" y2="112" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="116" y1="94" x2="108" y2="112" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round"/>' +
        '<line x1="146" y1="94" x2="138" y2="112" stroke="#0EA5E9" stroke-width="4" stroke-linecap="round"/>';
    }
    if (/tuyet|snowy|dong/.test(norm) && !/dong ho|dong y|dong doi|dong vat|dong bang/.test(norm)) {
      return '<circle cx="120" cy="74" r="40" fill="#E0F2FE" stroke="#FFFFFF" stroke-width="3"/>' +
        '<path d="M120 42 V106 M88 74 H152 M97 51 L143 97 M143 51 L97 97" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>';
    }
    if (/mat trang|trang tron/.test(norm)) {
      return ICON.moon(76, 26, 1.85);
    }
    if (/thung rac|phan loai rac|tai che|chai nhua|3r|reduce|reuse|trong cay|rung/.test(norm)) {
      return ICON.tree(52, 34, 1.5) +
        '<rect x="130" y="54" width="46" height="58" rx="8" fill="#10B981" stroke="#FFFFFF" stroke-width="3"/>' +
        '<rect x="124" y="46" width="58" height="10" rx="5" fill="#047857" stroke="#FFFFFF" stroke-width="2"/>';
    }
    if (/o-xi|khong khi|nuoc tinh khiet|voi nuoc|tiet kiem nuoc|pheu|giay loc/.test(norm)) {
      return '<path d="M120 28 C92 64, 82 86, 82 98 A38 34 0 0 0 158 98 C158 86, 148 64, 120 28 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<ellipse cx="106" cy="92" rx="6" ry="12" fill="rgba(255,255,255,0.45)" transform="rotate(-14 106 92)"/>';
    }

    // Tiếng Anh từ vựng & đồ vật
    if (/good morning|good night|goodbye|thank you|sorry/.test(norm)) {
      return (/night/.test(norm) ? ICON.moon(42, 32, 1.5) : ICON.sun(42, 32, 1.5)) +
        drawToyBlock(122, 46, 56, /thank/.test(norm) ? "♥" : "HI", idx, 4);
    }
    if (/shoes|giay/.test(norm)) {
      return '<path d="M52 96 H122 L106 62 H74 L64 82 Z" fill="#EF4444" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M116 104 H186 L170 70 H138 L128 90 Z" fill="#3B82F6" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>';
    }
    if (/teddy|gau bong/.test(norm)) {
      return '<circle cx="88" cy="48" r="14" fill="#B45309"/><circle cx="152" cy="48" r="14" fill="#B45309"/>' +
        '<circle cx="120" cy="76" r="34" fill="#D97706" stroke="#FFFFFF" stroke-width="3"/>' +
        '<ellipse cx="120" cy="86" rx="14" ry="11" fill="#FDE68A"/>' +
        drawCuteEyes(120, 68);
    }
    if (/kite|dieu/.test(norm)) {
      return '<polygon points="120,24 162,62 120,104 78,62" fill="#EC4899" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<line x1="120" y1="24" x2="120" y2="104" stroke="#FDE047" stroke-width="2.5"/>' +
        '<line x1="78" y1="62" x2="162" y2="62" stroke="#FDE047" stroke-width="2.5"/>' +
        '<path d="M120 104 Q134 118 118 130" stroke="#64748B" stroke-width="2.5" fill="none"/>';
    }
    if (/plane|may bay/.test(norm)) {
      return '<path d="M44 76 L194 58 L168 82 L100 90 Z" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>' +
        '<polygon points="104,70 132,36 146,66" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.5"/>';
    }
    if (/puzzle|xep hinh/.test(norm)) {
      return drawToyBlock(68, 42, 48, "P", 0, -4) + drawToyBlock(122, 46, 48, "Z", 3, 4);
    }

    // Sách, học tập, đạo đức, tiết kiệm, hộp màu, bạn bè
    if (/lon dat|tiet kiem|tien/.test(norm)) {
      return '<ellipse cx="120" cy="82" rx="44" ry="30" fill="#F472B6" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<circle cx="164" cy="82" r="10" fill="#FBCFE8" stroke="#DB2777" stroke-width="2"/>' +
        '<rect x="110" y="48" width="20" height="5" rx="2" fill="#78350F"/>' +
        '<circle cx="120" cy="36" r="11" fill="#FACC15" stroke="#D97706" stroke-width="2"/>';
    }
    if (/thuoc ke|cm|do chieu dai/.test(norm)) {
      return '<rect x="34" y="54" width="172" height="36" rx="8" fill="#FBBF24" stroke="#FFFFFF" stroke-width="3"/>' +
        '<path d="M54 54 V70 M74 54 V64 M94 54 V70 M114 54 V64 M134 54 V70 M154 54 V64 M174 54 V70" stroke="#78350F" stroke-width="2.5" stroke-linecap="round"/>';
    }
    if (/can nang|kg|qua dua/.test(norm)) {
      return '<rect x="74" y="64" width="92" height="48" rx="12" fill="#10B981" stroke="#FFFFFF" stroke-width="3"/>' +
        '<rect x="92" y="42" width="56" height="22" rx="6" fill="#34D399" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<circle cx="120" cy="88" r="14" fill="#FFFFFF"/>';
    }

    // Kiểm tra xem có icon vật thể đơn lẻ không
    var kwIcon = iconByKeyword(norm);
    if (kwIcon) {
      return kwIcon(46, 30, 1.55) + drawToyBlock(136, 48, 48, firstAlpha(text), idx, 4);
    }

    // Chính tả / từ vựng ngắn (<= 16 ký tự, không chứa số dài): vẽ khung + khối chữ cái 2.5D!
    if (String(text || "").trim().length <= 16 && !/\d{4,}/.test(norm)) {
      return renderWordCardInsideScene(text, sc, idx);
    }

    // Fallback thông minh theo subjectId + biến thể theo optionIdx
    return drawSubjectFallback(theme, text, idx, sc);
  }

  function firstAlpha(text) {
    var m = String(text || "").trim().match(/[A-Za-zÀ-ỹ0-9]/);
    return m ? m[0].toUpperCase() : "?";
  }

  function drawTrafficLight(active) {
    return '<rect x="92" y="20" width="56" height="108" rx="16" fill="#1E293B" stroke="#FFFFFF" stroke-width="3"/>' +
      '<circle cx="120" cy="44" r="12" fill="' + (active === "red" ? "#EF4444" : "#475569") + '"/>' +
      '<circle cx="120" cy="74" r="12" fill="' + (active === "yellow" ? "#FACC15" : "#475569") + '"/>' +
      '<circle cx="120" cy="104" r="12" fill="' + (active === "green" ? "#22C55E" : "#475569") + '"/>';
  }

  function drawCutePerson(cx, cy, shirtCol) {
    return '<circle cx="' + cx + '" cy="' + cy + '" r="14" fill="#FDE68A" stroke="#FFFFFF" stroke-width="2.5"/>' +
      '<path d="M' + (cx - 18) + " " + (cy + 42) + " C" + (cx - 18) + " " + (cy + 16) + ", " + (cx + 18) + " " + (cy + 16) + ", " + (cx + 18) + " " + (cy + 42) + ' Z" fill="' + shirtCol + '" stroke="#FFFFFF" stroke-width="2.5"/>' +
      '<circle cx="' + (cx - 4) + '" cy="' + (cy - 1) + '" r="1.8" fill="#0F172A"/>' +
      '<circle cx="' + (cx + 4) + '" cy="' + (cy - 1) + '" r="1.8" fill="#0F172A"/>' +
      '<path d="M' + (cx - 4) + " " + (cy + 5) + " Q" + cx + " " + (cy + 8) + " " + (cx + 4) + " " + (cy + 5) + '" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round"/>';
  }

  function renderWordCardInsideScene(text, sc, idx) {
    var clean = String(text || "").trim();
    var chars = Array.from(clean).filter(function (c) { return c !== " "; });
    var show = chars.slice(0, 6);
    var tile = show.length <= 3 ? 42 : (show.length <= 5 ? 32 : 26);
    var gap = 4;
    var w = show.length * tile + (show.length - 1) * gap;
    var startX = (240 - w) / 2;
    var y = (148 - tile) / 2;
    var blocks = "";
    for (var i = 0; i < show.length; i++) {
      blocks += drawToyBlock(startX + i * (tile + gap), y, tile, show[i], idx + i, (i % 2 === 0 ? -3 : 3));
    }
    return '<rect x="18" y="34" width="204" height="80" rx="16" fill="rgba(255,255,255,0.68)" stroke="#FFFFFF" stroke-width="2.5"/>' +
      blocks;
  }

  function drawSubjectFallback(subId, text, idx, sc) {
    var s = String(subId || "").toLowerCase();
    var key = firstAlpha(text);
    var variant = (Number(idx) || 0) % 4;
    var leftMode = variant % 2 === 0;
    var blockX = leftMode ? 148 : 34;
    var artX = leftMode ? 38 : 114;

    var sceneArt = "";
    if (s === "toan") {
      sceneArt = '<rect x="' + artX + '" y="32" width="84" height="80" rx="14" fill="#1E293B" stroke="#F59E0B" stroke-width="4"/>' +
        '<path d="M' + (artX + 20) + " 56 H" + (artX + 40) + " M" + (artX + 30) + " 46 V66 M" + (artX + 52) + " 56 H" + (artX + 68) + '" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M' + (artX + 22) + " 84 L" + (artX + 38) + " 96 M" + (artX + 38) + " 84 L" + (artX + 22) + ' 96" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>';
    } else if (s === "tieng_viet" || s === "tieng_anh") {
      sceneArt = ICON.book(artX + 10, 30, 1.55, sc.accent);
    } else if (s === "tnxh" || s === "khoa_hoc") {
      sceneArt = ICON.tree(artX + 6, 30, 1.45) + ICON.sun(artX + 46, 22, 0.9);
    } else if (s === "nghe_thuat") {
      sceneArt = drawPaintPot(artX + 44, 78, sc.accent, sc.badge);
    } else if (s === "tin_hoc_cong_nghe") {
      sceneArt = '<rect x="' + artX + '" y="34" width="86" height="62" rx="12" fill="#4F46E5" stroke="#FFFFFF" stroke-width="3"/>' +
        '<rect x="' + (artX + 10) + '" y="44" width="66" height="42" rx="6" fill="#E0E7FF"/>' +
        '<rect x="' + (artX + 24) + '" y="96" width="38" height="10" rx="4" fill="#4338CA"/>';
    } else if (s === "the_chat") {
      sceneArt = ICON.ball(artX + 12, 34, 1.55);
    } else if (s === "lich_su_dia_li") {
      sceneArt = '<circle cx="' + (artX + 44) + '" cy="72" r="36" fill="#38BDF8" stroke="#FFFFFF" stroke-width="3"/>' +
        '<path d="M' + (artX + 26) + " 54 Q" + (artX + 44) + " 44 " + (artX + 62) + " 62 T" + (artX + 44) + ' 92 Z" fill="#22C55E"/>';
    } else {
      // dao_duc, hdtn, lifeskills
      sceneArt = drawCutePerson(artX + 44, 54, sc.accent);
    }

    return sceneArt + drawToyBlock(blockX, 46, 56, key, idx, leftMode ? 4 : -4);
  }

  function renderOptionArt(optionText, ctx) {
    var text = String(optionText == null ? "" : optionText).trim();
    var c = ctx || {};
    var idx = Number(c.optionIdx) || 0;
    var bd = buildOptionBackdrop(idx);
    var norm = stripTone(text);
    var pNorm = stripTone(c.prompt || "");

    var fg = "";
    var isTraffic = /\bden\s+(do|xanh|vang)\b/.test(norm);
    var clock = isTraffic ? null : parseClockTime(text, c.prompt);
    var frac = (isTraffic || clock) ? null : parseFractionOrPercent(text);
    var geom = (isTraffic || clock || frac) ? null : detectGeometry(norm, pNorm);
    var cnt = (isTraffic || clock || frac || geom) ? null : parseCountOption(text, c.prompt);
    var punct = (isTraffic || clock || frac || geom || cnt) ? null : parsePunctuation(text);
    var cols = (isTraffic || clock || frac || geom || cnt || punct) ? [] : detectColors(norm);

    if (isTraffic) {
      fg = drawTrafficLight(/den\s+do/.test(norm) ? "red" : (/den\s+xanh/.test(norm) ? "green" : "yellow"));
    } else if (clock) {
      fg = drawClockScene(clock, bd.sc);
    } else if (frac) {
      fg = drawFractionScene(frac, bd.sc);
    } else if (geom) {
      fg = drawGeometryScene(geom, text, bd.sc);
    } else if (cnt) {
      fg = drawCountScene(cnt);
    } else if (punct) {
      fg = drawPunctuationScene(punct, idx);
    } else if (cols.length > 0 && norm.length < 48) {
      fg = drawColorScene(cols);
    } else if (/\b(do|re|mi|pha|fa|son|la|si|not nhac|khuong nhac|nhip 2\/4|nhip 3\/4|lang den)\b/.test(norm) && (c.subjectId === "nghe_thuat" || /nhac|not/.test(pNorm))) {
      fg = drawMusicScene(text, idx);
    } else {
      fg = drawSubjectScene(c.subjectId, text, c, idx);
    }

    var uri = svgToDataUri(makeSvg(240, 148, "0 0 240 148", bd.defs, bd.bg + fg));
    return '<img class="opt-art-img" src="' + uri + '" alt="' + escAttr(text) + '" />';
  }

  // ==================== HERO BANNER CHO CÂU HỎI KHÔNG CÓ q.visual ====================
  var SUB_BANNER_PALETTES = {
    toan: { sky1: "#DBEAFE", sky2: "#BFDBFE", ground: "#93C5FD", accent: "#2563EB", tag: "TOÁN HỌC" },
    tieng_viet: { sky1: "#FFE4E6", sky2: "#FECDD3", ground: "#FDA4AF", accent: "#E11D48", tag: "TIẾNG VIỆT" },
    tieng_anh: { sky1: "#E0F2FE", sky2: "#BAE6FD", ground: "#7DD3FC", accent: "#0284C7", tag: "ENGLISH" },
    tnxh: { sky1: "#D1FAE5", sky2: "#A7F3D0", ground: "#6EE7B7", accent: "#059669", tag: "TỰ NHIÊN & XÃ HỘI" },
    khoa_hoc: { sky1: "#CFFAFE", sky2: "#A5F3FC", ground: "#67E8F9", accent: "#0891B2", tag: "KHOA HỌC" },
    lich_su_dia_li: { sky1: "#FEF3C7", sky2: "#FDE68A", ground: "#FCD34D", accent: "#D97706", tag: "LỊCH SỬ & ĐỊA LÍ" },
    tin_hoc_cong_nghe: { sky1: "#E0E7FF", sky2: "#C7D2FE", ground: "#A5B4FC", accent: "#4F46E5", tag: "TIN HỌC & CÔNG NGHỆ" },
    dao_duc: { sky1: "#FEF3C7", sky2: "#FDE68A", ground: "#FDBA74", accent: "#EA580C", tag: "ĐẠO ĐỨC" },
    nghe_thuat: { sky1: "#FCE7F3", sky2: "#FBCFE8", ground: "#F9A8D4", accent: "#DB2777", tag: "NGHỆ THUẬT" },
    the_chat: { sky1: "#CCFBF1", sky2: "#99F6E4", ground: "#5EEAD4", accent: "#0D9488", tag: "THỂ CHẤT" },
    hdtn: { sky1: "#EDE9FE", sky2: "#DDD6FE", ground: "#C4B5FD", accent: "#7C3AED", tag: "TRẢI NGHIỆM" },
    lifeskills: { sky1: "#D1FAE5", sky2: "#A7F3D0", ground: "#6EE7B7", accent: "#047857", tag: "KỸ NĂNG SỐNG" }
  };

  function renderQuestionHeroBanner(q, ctx) {
    var c = ctx || {};
    var subId = String(c.subjectId || "toan").toLowerCase();
    var pal = SUB_BANNER_PALETTES[subId] || SUB_BANNER_PALETTES.toan;
    var norm = stripTone((q && q.prompt ? q.prompt : "") + " " + (q && q.story ? q.story : ""));

    var defs = '<linearGradient id="hbSky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="' + pal.sky1 + '"/>' +
      '<stop offset="100%" stop-color="' + pal.sky2 + '"/>' +
      "</linearGradient>";

    var bg = '<rect x="0" y="0" width="460" height="168" rx="20" fill="url(#hbSky)"/>' +
      '<circle cx="72" cy="36" r="24" fill="rgba(255,255,255,0.65)"/>' +
      '<circle cx="388" cy="40" r="30" fill="rgba(255,255,255,0.52)"/>' +
      '<path d="M0 126 Q115 104 230 124 T460 118 V168 H0 Z" fill="' + pal.ground + '" opacity="0.58"/>' +
      '<rect x="6" y="6" width="448" height="156" rx="16" stroke="rgba(255,255,255,0.88)" stroke-width="2.5"/>';

    // Bối cảnh trung tâm dựa theo ngữ cảnh câu hỏi
    var center = "";
    if (/giao thong|duong|xe|vach ke|den tin hieu|thuyen|tau/.test(norm)) {
      center = '<rect x="118" y="102" width="224" height="36" rx="10" fill="#475569"/>' +
        '<rect x="148" y="110" width="26" height="20" rx="3" fill="#FFFFFF"/>' +
        '<rect x="194" y="110" width="26" height="20" rx="3" fill="#FFFFFF"/>' +
        '<rect x="240" y="110" width="26" height="20" rx="3" fill="#FFFFFF"/>' +
        '<rect x="286" y="110" width="26" height="20" rx="3" fill="#FFFFFF"/>' +
        '<rect x="336" y="34" width="32" height="68" rx="10" fill="#1E293B" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<circle cx="352" cy="50" r="6" fill="#EF4444"/><circle cx="352" cy="68" r="6" fill="#FACC15"/><circle cx="352" cy="86" r="6" fill="#22C55E"/>' +
        drawCutePerson(214, 64, pal.accent);
    } else if (/mang|internet|mat khau|ai|may tinh|ban phim|scratch|phan mem|tin gia|luu tru/.test(norm)) {
      center = '<rect x="150" y="36" width="160" height="94" rx="14" fill="#4F46E5" stroke="#FFFFFF" stroke-width="3.5"/>' +
        '<rect x="164" y="48" width="132" height="68" rx="8" fill="#EEF2FF"/>' +
        '<path d="M230 56 L254 66 V84 C254 98, 243 107, 230 112 C217 107, 206 98, 206 84 V66 Z" fill="#10B981" stroke="#FFFFFF" stroke-width="2.5"/>' +
        '<rect x="206" y="130" width="48" height="10" rx="4" fill="#4338CA"/>';
    } else if (/truong|lop|thay|co giao|thu vien|ban hoc|sach/.test(norm)) {
      center = '<rect x="128" y="42" width="204" height="86" rx="12" fill="#065F46" stroke="#D97706" stroke-width="6"/>' +
        '<path d="M156 72 H260 M156 92 H234" stroke="#A7F3D0" stroke-width="4" stroke-linecap="round"/>' +
        ICON.book(276, 56, 1.2, "#F59E0B") +
        drawCutePerson(112, 74, pal.accent);
    } else if (/rac|moi truong|cay|rung|cong vien|hoa|vuon|nang|mua|bien|ca/.test(norm)) {
      center = ICON.tree(118, 46, 1.65) + ICON.flower(208, 76, 1.3, "#F43F5E") + ICON.sun(296, 26, 1.25);
    } else if (/the duc|chay|bong|boi|nhay day|suc khoe|rang|rua tay/.test(norm)) {
      center = ICON.ball(196, 56, 1.6) + drawCutePerson(146, 68, pal.accent) + ICON.star(290, 46, 1.1);
    } else if (subId === "toan") {
      center = drawToyBlock(136, 54, 48, "+", 3, -4) + drawToyBlock(206, 50, 52, "=", 1, 3) + drawToyBlock(280, 54, 48, "?", 0, -3);
    } else if (subId === "tieng_viet" || subId === "tieng_anh") {
      center = ICON.book(144, 52, 1.5, pal.accent) + drawToyBlock(244, 52, 48, "A", 0, -3) + drawToyBlock(300, 56, 44, "B", 1, 4);
    } else {
      center = drawCutePerson(176, 66, pal.accent) + ICON.book(236, 56, 1.35, "#F59E0B") + ICON.star(306, 50, 1.05);
    }

    var badge = '<rect x="18" y="16" width="144" height="26" rx="13" fill="' + pal.accent + '"/>' +
      '<text x="90" y="33" text-anchor="middle" font-family="' + FONT_STACK + '" font-size="11" font-weight="900" fill="#FFFFFF">' + escXml(pal.tag) + "</text>";

    var uri = svgToDataUri(makeSvg(460, 168, "0 0 460 168", defs, bg + center + badge));
    return '<div class="vis-hero-banner"><img class="vis-hero-img" src="' + uri + '" alt="Minh họa câu hỏi" /></div>';
  }

  // ==================== CẢNH NỀN SÂN KHẤU THEO MÔN HỌC ====================
  function getSubjectSceneImage(subjectId) {
    var s = String(subjectId || "").toLowerCase();
    if (s === "toan") return "./assets/scenes/scene_math.jpg";
    if (s === "tieng_viet") return "./assets/scenes/scene_language.jpg";
    if (s === "tieng_anh") return "./assets/scenes/scene_english.jpg";
    if (s === "tnxh" || s === "khoa_hoc" || s === "lich_su_dia_li") return "./assets/scenes/scene_nature_science.jpg";
    if (s === "tin_hoc_cong_nghe" || s === "nghe_thuat") return "./assets/scenes/scene_tech_art.jpg";
    if (s === "dao_duc") return "./assets/scenes/scene_ethics.jpg";
    if (s === "the_chat") return "./assets/scenes/scene_pe.jpg";
    if (s === "hdtn") return "./assets/scenes/scene_experience.jpg";
    return "./assets/scenes/scene_life_ethics.jpg";
  }

  window.DaoOptionArt = {
    getLetterBadgeImg: getLetterBadgeImg,
    getLetterDataUri: getLetterDataUri,
    renderGraphicWordImg: renderGraphicWordImg,
    renderOptionArt: renderOptionArt,
    renderQuestionHeroBanner: renderQuestionHeroBanner,
    getSubjectSceneImage: getSubjectSceneImage,
    _iconByEmoji: iconByEmoji,
    _svgToDataUri: svgToDataUri,
    _makeSvg: makeSvg
  };
})();
