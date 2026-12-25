(function () {
  "use strict";

  var PROGRESS_KEY = "dao_tri_thuc_progress_v2";
  var APP_KEY = "dao_tri_thuc_v1";
  var ISLAND_NAMES = [
    "Vịnh Rái Cá",
    "Vườn cà rốt",
    "Xưởng bóng bay",
    "Robot săn sao",
    "Suối về vườn",
    "Hạt giống bay",
    "Thỏ nhảy mây",
    "Sân khấu gấu hồng",
    "Thợ lát sàn",
    "Ngân hà phân số",
    "Sân khấu rối bóng",
    "Họa sĩ tắc kè",
    "Cầu cân cú mèo",
    "Tháp đồng hồ cát",
    "Xưởng đèn pin điện",
    "Bếp trưởng dinh dưỡng",
    "Ngã tư an toàn",
    "Bưu điện rừng xanh",
    "Thuyền trưởng gió bốn phương",
    "Khu vườn tái chế"
  ];

  var STAGE_RANGES = [
    { id: 1, label: "Chặng 1", range: "1–10", min: 1, max: 10 },
    { id: 2, label: "Chặng 2", range: "11–20", min: 11, max: 20 },
    { id: 3, label: "Chặng 3", range: "21–30", min: 21, max: 30 },
    { id: 4, label: "Chặng 4", range: "31–40", min: 31, max: 40 },
    { id: 5, label: "Chặng 5", range: "41–50", min: 41, max: 50 }
  ];

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function safeJson(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function readMissionSummary() {
    var counts = { ben: 0, thu: 0, robot: 0, vrc: 0 };
    var completedIds = [];
    try {
      for (var i = 0; i < localStorage.length; i++) {
        var k = localStorage.key(i);
        if (!k || k.indexOf("dao.missions.") !== 0) continue;
        var val = localStorage.getItem(k);
        if (!val) continue;
        var id = k.slice("dao.missions.".length);
        completedIds.push(id);
        if (id.indexOf("agy_ben_") === 0) counts.ben += 1;
        else if (id.indexOf("agy_thu_") === 0) counts.thu += 1;
        else if (id.indexOf("agy_robot_") === 0) counts.robot += 1;
        else counts.vrc += 1;
      }
    } catch (_) {}
    var coreDone = counts.ben + counts.thu + counts.robot;
    return {
      coreDone: coreDone,
      coreTotal: 60,
      bayDone: counts.vrc,
      bayTotal: 6,
      byGroup: counts,
      completedIds: completedIds.sort()
    };
  }

  function collectSnapshot(profileOverride) {
    var appState = (window.DaoState && window.DaoState.get()) || safeJson(APP_KEY, {}) || {};
    var store = safeJson(PROGRESS_KEY, { activeProfile: "be_1", profiles: {} }) || { activeProfile: "be_1", profiles: {} };
    var profilesMap = store.profiles && typeof store.profiles === "object" ? store.profiles : {};
    var profileKeys = Object.keys(profilesMap);
    if (profileKeys.length === 0) {
      profilesMap = { be_1: { name: appState.childName || "Bé 1", games: {}, skills: {} } };
      profileKeys = ["be_1"];
    }
    var activeProfileId = profileOverride && profilesMap[profileOverride]
      ? profileOverride
      : (profilesMap[store.activeProfile] ? store.activeProfile : profileKeys[0]);
    var prof = profilesMap[activeProfileId] || { name: "Bé 1", games: {} };
    var gamesMap = prof.games && typeof prof.games === "object" ? prof.games : {};

    var stageTotals = STAGE_RANGES.map(function (sr) {
      return { id: sr.id, label: sr.label, range: sr.range, cleared: 0, stars: 0, maxLevels: ISLAND_NAMES.length * 10 };
    });

    var islands = ISLAND_NAMES.map(function (name, gIdx) {
      var gRec = gamesMap[gIdx] || gamesMap[String(gIdx)] || {};
      var stages = STAGE_RANGES.map(function (sr) {
        var cleared = 0;
        var stars = 0;
        for (var n = sr.min; n <= sr.max; n++) {
          var code = "G" + String(gIdx).padStart(2, "0") + "_L" + String(n).padStart(2, "0");
          var rec = gRec[code];
          if (rec && rec.cleared) {
            cleared += 1;
            stars += Math.max(0, Math.min(3, Number(rec.stars) || 1));
          }
        }
        stageTotals[sr.id - 1].cleared += cleared;
        stageTotals[sr.id - 1].stars += stars;
        return { stage: sr.id, range: sr.range, cleared: cleared, total: 10, stars: stars };
      });
      var totalCleared = stages.reduce(function (a, b) { return a + b.cleared; }, 0);
      var totalStars = stages.reduce(function (a, b) { return a + b.stars; }, 0);
      return {
        id: gIdx,
        code: "G" + String(gIdx).padStart(2, "0"),
        name: name,
        zone: gIdx < 10 ? 1 : 2,
        totalCleared: totalCleared,
        totalLevels: 50,
        totalStars: totalStars,
        stages: stages
      };
    });

    var totalIslandsCleared = islands.reduce(function (a, b) { return a + b.totalCleared; }, 0);
    var totalIslandsStars = islands.reduce(function (a, b) { return a + b.totalStars; }, 0);

    // Lessons summary from DAO_DATA
    var lessonsDone = 0;
    var lessonsTotal = 0;
    var completedStages = appState.completedStages || {};
    var grades = (window.DAO_DATA && window.DAO_DATA.grades) || {};
    var gradeSummary = [1, 2, 3, 4, 5].map(function (gId) {
      var g = grades[gId];
      var done = 0;
      var total = 0;
      if (g && Array.isArray(g.subjects)) {
        g.subjects.forEach(function (sub) {
          (sub.stages || []).forEach(function (sg) {
            total += 1;
            if (completedStages[sg.id]) done += 1;
          });
        });
      }
      lessonsDone += done;
      lessonsTotal += total;
      return { grade: gId, done: done, total: total };
    });

    var knsDone = 0;
    var knsTotal = 0;
    ((window.DAO_DATA && window.DAO_DATA.lifeSkills) || []).forEach(function (topic) {
      (topic.levels || []).forEach(function (lv) {
        knsTotal += 1;
        if (completedStages[lv.id]) knsDone += 1;
      });
    });

    var missions = readMissionSummary();
    var now = new Date();
    return {
      generatedAt: now.toISOString(),
      generatedAtLabel: now.toLocaleString("vi-VN"),
      childName: appState.childName || prof.name || "Bé",
      currentGrade: appState.currentGrade || 1,
      starsWallet: Number(appState.stars) || 0,
      totalStarsEarned: Number(appState.totalStarsEarned) || 0,
      streak: Number(appState.streak) || 1,
      studySeconds: Number(appState.totalStudySeconds) || 0,
      activeProfileId: activeProfileId,
      activeProfileName: prof.name || activeProfileId,
      profiles: profileKeys.map(function (k) { return { id: k, name: (profilesMap[k] && profilesMap[k].name) || k }; }),
      summary: {
        islandsCleared: totalIslandsCleared,
        islandsTotal: ISLAND_NAMES.length * 50,
        islandsStars: totalIslandsStars,
        lessonsDone: lessonsDone,
        lessonsTotal: lessonsTotal,
        knsDone: knsDone,
        knsTotal: knsTotal,
        missionsCoreDone: missions.coreDone,
        missionsCoreTotal: missions.coreTotal,
        missionsBayDone: missions.bayDone,
        missionsBayTotal: missions.bayTotal
      },
      stageTotals: stageTotals,
      islands: islands,
      gradeSummary: gradeSummary,
      missions: missions
    };
  }

  function downloadBlob(content, filename, mime) {
    var blob = new Blob([content], { type: mime });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      a.remove();
      URL.revokeObjectURL(url);
    }, 200);
  }

  function safeSlug(s) {
    return String(s || "be").replace(/[^a-zA-Z0-9_-]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 24) || "be";
  }

  function dateStamp() {
    var d = new Date();
    return d.getFullYear() + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  }

  function exportJson(snap) {
    var fname = "bao-cao-5-chang-" + safeSlug(snap.childName) + "-" + dateStamp() + ".json";
    downloadBlob(JSON.stringify(snap, null, 2), fname, "application/json;charset=utf-8");
  }

  function csvCell(v) {
    var s = String(v == null ? "" : v);
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCsv(snap) {
    var lines = [];
    lines.push(["Đảo Tri Thức Tiểu Học — Báo Cáo Tiến Độ 5 Chặng", snap.childName, "Lớp " + snap.currentGrade, snap.generatedAtLabel].map(csvCell).join(","));
    lines.push(["Tổng vòng 20 đảo", snap.summary.islandsCleared + "/" + snap.summary.islandsTotal, "Chặng bài học L1-5", snap.summary.lessonsDone + "/" + snap.summary.lessonsTotal, "Kỹ năng sống", snap.summary.knsDone + "/" + snap.summary.knsTotal, "Nhiệm vụ lớp 2", snap.summary.missionsCoreDone + "/" + snap.summary.missionsCoreTotal].map(csvCell).join(","));
    lines.push("");
    lines.push(["Mã đảo", "Tên đảo", "Vùng", "Chặng 1 (1-10)", "Chặng 2 (11-20)", "Chặng 3 (21-30)", "Chặng 4 (31-40)", "Chặng 5 (41-50)", "Tổng hoàn thành", "Tổng sao"].map(csvCell).join(","));
    snap.islands.forEach(function (isl) {
      lines.push([
        isl.code,
        isl.name,
        "Vùng " + isl.zone,
        isl.stages[0].cleared + "/10",
        isl.stages[1].cleared + "/10",
        isl.stages[2].cleared + "/10",
        isl.stages[3].cleared + "/10",
        isl.stages[4].cleared + "/10",
        isl.totalCleared + "/50",
        isl.totalStars
      ].map(csvCell).join(","));
    });
    var fname = "bao-cao-5-chang-" + safeSlug(snap.childName) + "-" + dateStamp() + ".csv";
    downloadBlob("\uFEFF" + lines.join("\r\n"), fname, "text/csv;charset=utf-8");
  }

  function buildPrintableHtml(snap) {
    var rows = snap.islands.map(function (isl) {
      var cells = isl.stages.map(function (st) {
        var cls = st.cleared === 10 ? "done" : (st.cleared > 0 ? "part" : "zero");
        return '<td class="' + cls + '">' + st.cleared + '/10</td>';
      }).join("");
      return "<tr><td><b>" + esc(isl.code) + "</b></td><td>" + esc(isl.name) + "</td><td>V" + isl.zone + "</td>" + cells + "<td><b>" + isl.totalCleared + "/50</b></td><td>" + isl.totalStars + " ★</td></tr>";
    }).join("");
    return '<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>Báo cáo 5 chặng - ' + esc(snap.childName) + '</title>' +
      '<style>body{font-family:Arial,sans-serif;color:#0f172a;margin:24px;line-height:1.45}h1{margin:0 0 4px;color:#0369a1;font-size:22px}.meta{color:#475569;margin-bottom:14px;font-size:13px}.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:12px 0 18px}.kpi{border:1px solid #bae6fd;background:#f0f9ff;border-radius:10px;padding:10px;text-align:center}.kpi b{display:block;font-size:18px;color:#0369a1}table{width:100%;border-collapse:collapse;font-size:12px}th,td{border:1px solid #cbd5e1;padding:6px 8px;text-align:center}td:nth-child(2){text-align:left}th{background:#0284c7;color:#fff}.done{background:#dcfce7;font-weight:700}.part{background:#fef9c3}.zero{color:#94a3b8}.note{margin-top:14px;font-size:12px;color:#64748b}@media print{body{margin:10px}.no-print{display:none}}</style></head>' +
      '<body><button class="no-print" onclick="window.print()" style="float:right;padding:8px 14px;border-radius:8px;border:1px solid #0284c7;background:#e0f2fe;cursor:pointer">🖨️ In báo cáo</button>' +
      '<h1>Báo Cáo Tiến Độ Học Tập 5 Chặng — Đảo Tri Thức Tiểu Học</h1>' +
      '<div class="meta">Học sinh: <b>' + esc(snap.childName) + '</b> · Lớp đang học: <b>Lớp ' + snap.currentGrade + '</b> · Hồ sơ đảo: <b>' + esc(snap.activeProfileName) + '</b> · Xuất lúc: ' + esc(snap.generatedAtLabel) + '</div>' +
      '<div class="kpis">' +
      '<div class="kpi"><b>' + snap.summary.islandsCleared + '/' + snap.summary.islandsTotal + '</b>Vòng 20 đảo đã qua</div>' +
      '<div class="kpi"><b>' + snap.summary.lessonsDone + '/' + snap.summary.lessonsTotal + '</b>Chặng bài học L1–5</div>' +
      '<div class="kpi"><b>' + snap.summary.knsDone + '/' + snap.summary.knsTotal + '</b>Kỹ năng sống</div>' +
      '<div class="kpi"><b>' + snap.summary.missionsCoreDone + '/' + snap.summary.missionsCoreTotal + '</b>Nhiệm vụ lớp 2</div>' +
      '</div>' +
      '<table><thead><tr><th>Mã</th><th>Tên đảo trò chơi</th><th>Vùng</th><th>Chặng 1<br>(1–10)</th><th>Chặng 2<br>(11–20)</th><th>Chặng 3<br>(21–30)</th><th>Chặng 4<br>(31–40)</th><th>Chặng 5<br>(41–50)</th><th>Tổng</th><th>Sao</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<p class="note">Ghi chú sư phạm: Số sao và số vòng hoàn thành chỉ phản ánh quá trình luyện tập, không quy đổi thành xếp loại trình độ lớp học.</p></body></html>';
  }

  function exportHtml(snap) {
    var html = buildPrintableHtml(snap);
    var fname = "bao-cao-5-chang-" + safeSlug(snap.childName) + "-" + dateStamp() + ".html";
    var w = null;
    try {
      w = window.open("", "_blank");
    } catch (_) {}
    if (w && w.document) {
      w.document.open();
      w.document.write(html);
      w.document.close();
      w.focus();
    } else {
      downloadBlob(html, fname, "text/html;charset=utf-8");
    }
  }

  function renderReportHtml(snap, opts) {
    var options = opts || {};
    var profileSelect = "";
    if (snap.profiles.length > 1) {
      profileSelect = '<label class="pr-profile-wrap">Hồ sơ đảo: <select class="pr-profile-select" data-pr-profile>' +
        snap.profiles.map(function (pf) {
          return '<option value="' + esc(pf.id) + '"' + (pf.id === snap.activeProfileId ? " selected" : "") + '>' + esc(pf.name) + '</option>';
        }).join("") +
        "</select></label>";
    }

    var stageCards = snap.stageTotals.map(function (st) {
      var pct = Math.round((st.cleared / st.maxLevels) * 100);
      return '<div class="pr-stage-card">' +
        '<div class="pr-stage-top"><b>' + esc(st.label) + '</b><span>Vòng ' + esc(st.range) + '</span></div>' +
        '<div class="pr-stage-val">' + st.cleared + '/' + st.maxLevels + '</div>' +
        '<div class="pr-stage-bar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="pr-stage-foot">' + pct + '% · ' + st.stars + ' ★</div>' +
        '</div>';
    }).join("");

    var rowsHtml = snap.islands.map(function (isl) {
      var cells = isl.stages.map(function (st) {
        var cls = st.cleared === 10 ? "is-full" : (st.cleared > 0 ? "is-part" : "is-empty");
        return '<td class="pr-cell ' + cls + '">' + st.cleared + '/10</td>';
      }).join("");
      return '<tr>' +
        '<td class="pr-island-name"><span class="pr-code">' + esc(isl.code) + '</span> ' + esc(isl.name) + '</td>' +
        cells +
        '<td class="pr-total"><b>' + isl.totalCleared + '/50</b></td>' +
        '</tr>';
    }).join("");

    return '<div class="pr-wrap' + (options.compact ? " is-compact" : "") + '" data-pr-root>' +
      '<div class="pr-head">' +
      '<div>' +
      '<h2>📋 Báo cáo tiến độ học tập 5 chặng</h2>' +
      '<p class="pr-sub">Tổng hợp real-time cho phụ huynh: <b>' + esc(snap.childName) + '</b> · Lớp ' + snap.currentGrade + ' · ' + snap.summary.islandsCleared + '/1.000 vòng · ' + snap.summary.missionsCoreDone + '/60 nhiệm vụ lớp 2</p>' +
      '</div>' +
      '<div class="pr-actions">' +
      profileSelect +
      '<button type="button" class="btn btn-soft pr-btn" data-pr-export="json">📥 Xuất JSON</button>' +
      '<button type="button" class="btn btn-soft pr-btn" data-pr-export="csv">📊 Xuất CSV</button>' +
      '<button type="button" class="btn btn-primary pr-btn" data-pr-export="html">🖨️ In / HTML</button>' +
      '</div>' +
      '</div>' +
      '<div class="pr-kpi-strip">' +
      '<div class="pr-kpi"><b>' + snap.summary.islandsCleared + '/' + snap.summary.islandsTotal + '</b><span>20 Đảo trò chơi</span></div>' +
      '<div class="pr-kpi"><b>' + snap.summary.lessonsDone + '/' + snap.summary.lessonsTotal + '</b><span>Bài học Lớp 1–5</span></div>' +
      '<div class="pr-kpi"><b>' + snap.summary.knsDone + '/' + snap.summary.knsTotal + '</b><span>Kỹ năng sống</span></div>' +
      '<div class="pr-kpi"><b>' + snap.summary.missionsCoreDone + '/' + snap.summary.missionsCoreTotal + '</b><span>Nhiệm vụ lớp 2</span></div>' +
      '</div>' +
      '<div class="pr-stages-grid">' + stageCards + '</div>' +
      '<div class="pr-table-scroll">' +
      '<table class="pr-table">' +
      '<thead><tr><th>Đảo trò chơi (20 đảo)</th><th>C1<br><small>1–10</small></th><th>C2<br><small>11–20</small></th><th>C3<br><small>21–30</small></th><th>C4<br><small>31–40</small></th><th>C5<br><small>41–50</small></th><th>Tổng</th></tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody>' +
      '</table>' +
      '</div>' +
      '<p class="pr-note">Dữ liệu lưu cục bộ trên thiết bị, xuất tệp hoàn toàn offline. Số sao phản ánh mức độ luyện tập, không quy đổi thành trình độ lớp học.</p>' +
      '</div>';
  }

  function bindReportEvents(container, profileOverride) {
    if (!container) return;
    var root = container.querySelector("[data-pr-root]") || container;
    var snap = collectSnapshot(profileOverride);

    var sel = root.querySelector("[data-pr-profile]");
    if (sel) {
      sel.onchange = function () {
        var nextId = sel.value;
        var host = root.parentElement;
        if (!host) return;
        host.innerHTML = renderReportHtml(collectSnapshot(nextId), { compact: root.classList.contains("is-compact") });
        bindReportEvents(host, nextId);
      };
    }

    root.querySelectorAll("[data-pr-export]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio && window.DaoAudio.playClick && window.DaoAudio.playClick();
        var latest = collectSnapshot(sel ? sel.value : profileOverride);
        var kind = btn.getAttribute("data-pr-export");
        if (kind === "json") exportJson(latest);
        else if (kind === "csv") exportCsv(latest);
        else exportHtml(latest);
      };
    });
  }

  function mount(container, opts) {
    if (!container) return;
    var snap = collectSnapshot();
    container.innerHTML = renderReportHtml(snap, opts);
    bindReportEvents(container);
  }

  function openModal() {
    var existing = document.querySelector(".pr-modal-backdrop");
    if (existing) existing.remove();
    var backdrop = document.createElement("div");
    backdrop.className = "pr-modal-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-label", "Báo cáo tiến độ 5 chặng cho phụ huynh");
    backdrop.innerHTML =
      '<div class="pr-modal-card">' +
      '<button type="button" class="pr-modal-close" aria-label="Đóng">✕</button>' +
      '<div class="pr-modal-body"></div>' +
      '</div>';
    document.body.appendChild(backdrop);
    var body = backdrop.querySelector(".pr-modal-body");
    mount(body, { compact: true });
    var closeBtn = backdrop.querySelector(".pr-modal-close");
    function close() {
      backdrop.remove();
    }
    closeBtn.onclick = close;
    backdrop.onclick = function (e) {
      if (e.target === backdrop) close();
    };
    window.addEventListener("keydown", function onKey(e) {
      if (!backdrop.isConnected) {
        window.removeEventListener("keydown", onKey);
        return;
      }
      if (e.key === "Escape") close();
    });
    closeBtn.focus();
  }

  window.DaoParentReport = {
    collectSnapshot: collectSnapshot,
    renderReportHtml: renderReportHtml,
    bindReportEvents: bindReportEvents,
    mount: mount,
    openModal: openModal,
    exportJson: exportJson,
    exportCsv: exportCsv,
    exportHtml: exportHtml
  };
})();
