(function () {
  "use strict";

  var EYE_CARE_INTERVAL_SEC = 20 * 60; // 20 phút học theo quy tắc bảo vệ mắt 20-20-20

  var ui = {
    view: "welcome",      // "welcome" | "placement" | "main"
    tab: "map",           // "map" | "lifeskills" | "pets" | "badges" | "parent"
    mapView: "world",     // "world" | "grade" | "subject"
    browseGrade: 1,
    selectedSubjectId: null,
    knsGrade: 1,
    parentChartGrade: 1,
    isPlaying: false,
    placement: {
      idx: 0,
      answers: [],
      chosenIdx: null,
      finished: false
    },
    backupCodeCache: "",
    resetConfirmArmed: false,
    sessionStudySeconds: 0,
    eyeCareSnoozedAt: 0
  };

  function esc(str) {
    return window.DaoVisuals ? window.DaoVisuals.escHtml(str) : String(str == null ? "" : str);
  }

  function getData() {
    return window.DAO_DATA || { grades: {}, lifeSkills: [], meta: {} };
  }

  function showToast(msg, type) {
    var root = document.getElementById("toast-root");
    if (!root) return;
    var el = document.createElement("div");
    el.className = "toast-item " + (type ? "is-" + type : "");
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-fading");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 300);
    }, 2800);
  }

  function showModal(title, bodyHtml, actionsHtml) {
    var root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = '<div class="modal-backdrop" id="modal-backdrop">' +
      '<div class="modal-dialog" role="dialog" aria-modal="true">' +
      '<div class="modal-header">' +
      '<h3>' + esc(title) + '</h3>' +
      '<button type="button" class="modal-close-btn" id="modal-close-x" aria-label="Đóng">✕</button>' +
      "</div>" +
      '<div class="modal-body">' + bodyHtml + "</div>" +
      (actionsHtml ? '<div class="modal-actions">' + actionsHtml + "</div>" : "") +
      "</div>" +
      "</div>";

    var closeX = document.getElementById("modal-close-x");
    var backdrop = document.getElementById("modal-backdrop");
    if (closeX) closeX.onclick = closeModal;
    if (backdrop) {
      backdrop.onclick = function (e) {
        if (e.target === backdrop) closeModal();
      };
    }
  }

  function closeModal() {
    var root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  }

  function showEyeCareReminder() {
    window.DaoAudio.playUnlock();
    showModal(
      "👀 Giờ nghỉ bảo vệ đôi mắt!",
      '<div class="eye-care-box">' +
      '<div class="eye-care-emoji">🌿👀✨</div>' +
      "<p>Bé đã học tập rất chăm chỉ suốt <b>20 phút</b> rồi đấy!</p>" +
      "<p>Hãy áp dụng quy tắc <b>20-20-20</b>: Nhìn ra xa khoảng 6 mét (nhìn cây xanh hoặc bầu trời) trong <b>20 giây</b> và chớp mắt thư giãn trước khi học tiếp nhé.</p>" +
      "</div>",
      '<button type="button" class="btn btn-primary" id="btn-eyecare-ok">Bé đã nghỉ mắt, học tiếp! 🌟</button>'
    );
    var okBtn = document.getElementById("btn-eyecare-ok");
    if (okBtn) {
      okBtn.onclick = function () {
        window.DaoAudio.playClick();
        ui.eyeCareSnoozedAt = ui.sessionStudySeconds;
        closeModal();
      };
    }
  }

  function startStudyTimer() {
    setInterval(function () {
      var st = window.DaoState.get();
      if (!st.profileCreated || document.hidden) return;
      ui.sessionStudySeconds += 1;
      if (ui.sessionStudySeconds % 10 === 0) {
        window.DaoState.recordStudySeconds(10);
      }
      if (ui.sessionStudySeconds - ui.eyeCareSnoozedAt >= EYE_CARE_INTERVAL_SEC) {
        ui.eyeCareSnoozedAt = ui.sessionStudySeconds;
        showEyeCareReminder();
      }
      var timerEl = document.getElementById("parent-session-timer");
      if (timerEl) {
        timerEl.textContent = formatStudyTime(ui.sessionStudySeconds);
      }
    }, 1000);
  }

  function formatStudyTime(totalSec) {
    var s = Math.max(0, Math.floor(totalSec || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var rem = s % 60;
    if (h > 0) return h + " giờ " + m + " phút";
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function getGradeProgress(gradeId) {
    var grades = getData().grades || {};
    var g = grades[gradeId];
    var st = window.DaoState.get();
    var total = 0;
    var done = 0;
    if (g && Array.isArray(g.subjects)) {
      g.subjects.forEach(function (sub) {
        (sub.stages || []).forEach(function (stage) {
          total += 1;
          if (st.completedStages[stage.id]) done += 1;
        });
      });
    }
    return {
      done: done,
      total: total,
      percent: total > 0 ? Math.round((done / total) * 100) : 0
    };
  }

  function renderTopBar() {
    var bar = document.getElementById("top-bar");
    if (!bar) return;
    var st = window.DaoState.get();
    if (ui.view !== "main" || ui.isPlaying) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    var petInfo = window.DaoState.getPetInfo(st.activePet);

    bar.innerHTML = '<div class="topbar-inner">' +
      '<div class="topbar-profile" id="btn-topbar-profile" role="button" tabindex="0" title="Đổi hồ sơ hoặc lớp">' +
      '<div class="topbar-pet-mini">' + window.DaoVisuals.renderPetSvg(st.activePet, petInfo.level) + "</div>" +
      '<div class="topbar-user">' +
      '<div class="topbar-name">' + esc(st.childName || "Bạn nhỏ") + "</div>" +
      '<div class="topbar-grade">' + (ui.tab==="personal"?"Cá nhân":"Lớp "+st.currentGrade) + " • Cấp " + petInfo.level + "</div>" +
      "</div>" +
      "</div>" +
      '<div class="topbar-pills">' +
      '<div class="stat-pill is-stars" title="Sao Tri Thức hiện có">⭐ <span>' + st.stars + "</span></div>" +
      '<div class="stat-pill is-streak" title="Chuỗi ngày học liên tiếp">🔥 <span>' + st.streak + " ngày</span></div>" +
      '<button type="button" class="icon-toggle-btn' + (st.autoRead ? " is-on" : "") + '" id="btn-toggle-autoread" title="Tự động đọc câu hỏi" aria-label="Bật tắt tự động đọc">' +
      (st.autoRead ? "🗣️" : "🤫") +
      "</button>" +
      '<button type="button" class="icon-toggle-btn' + (st.soundOn ? " is-on" : "") + '" id="btn-toggle-sound" title="Âm thanh" aria-label="Bật tắt âm thanh">' +
      (st.soundOn ? "🔊" : "🔇") +
      "</button>" +
      "</div>" +
      "</div>";

    var profBtn = document.getElementById("btn-topbar-profile");
    if (profBtn) {
      profBtn.onclick = function () {
        window.DaoAudio.playClick();
        ui.tab = "parent";
        render();
      };
    }
    var soundBtn = document.getElementById("btn-toggle-sound");
    if (soundBtn) {
      soundBtn.onclick = function () {
        var on = window.DaoState.toggleSetting("soundOn");
        if (on) window.DaoAudio.playClick();
        else window.DaoAudio.stopSpeech();
        showToast(on ? "Đã bật âm thanh 🔊" : "Đã tắt âm thanh 🔇");
        renderTopBar();
      };
    }
    var autoBtn = document.getElementById("btn-toggle-autoread");
    if (autoBtn) {
      autoBtn.onclick = function () {
        window.DaoAudio.playClick();
        var on = window.DaoState.toggleSetting("autoRead");
        showToast(on ? "Đã bật tự động đọc câu hỏi 🗣️" : "Đã tắt tự động đọc câu hỏi");
        renderTopBar();
      };
    }
  }

  function renderBottomNav() {
    var nav = document.getElementById("bottom-nav");
    if (!nav) return;
    if (ui.view !== "main" || ui.isPlaying) {
      nav.classList.add("hidden");
      return;
    }
    nav.classList.remove("hidden");

    var tabs = [
      { id: "map", icon: "🏝️", label: "Bản đồ" },
      { id: "park", icon: "🎮", label: "Sân chơi" },
      { id: "lifeskills", icon: "🛡️", label: "Kỹ năng" },
      { id: "pets", icon: "🐾", label: "Thú cưng" },
      { id: "badges", icon: "🏅", label: "Huy hiệu" },
      { id: "parent", icon: "👨‍👩‍👧", label: "Phụ huynh" }
    ];

    nav.innerHTML = tabs.map(function (t) {
      var active = ui.tab === t.id;
      return '<button type="button" class="nav-tab-btn' + (active ? " is-active" : "") + '" data-nav-tab="' + t.id + '">' +
        '<span class="nav-tab-icon">' + t.icon + "</span>" +
        '<span class="nav-tab-label">' + t.label + "</span>" +
        "</button>";
    }).join("");

    nav.querySelectorAll("[data-nav-tab]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        var nextTab = btn.getAttribute("data-nav-tab");
        window.DaoAudio.stopSpeech();
        ui.tab = nextTab;
        if (nextTab === "park") ui.parkFilter=0;
        if (nextTab === "map") {
          ui.mapView = "world";
          ui.selectedSubjectId = null;
        }
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

var probes = [
  [
    [
      ["Cộng trong phạm vi 10", "Sóc có 3 hạt. Mẹ cho thêm 2 hạt. Sóc có tất cả mấy hạt?", ["1", "5", "6", "4"], 1, "Đếm thêm hai từ 3 được 4 rồi 5."],
      ["Chục và đơn vị", "Số nào gồm 4 chục và 6 đơn vị?", ["64", "10", "40", "46"], 3, "Bốn chục là 40. Thêm 6 đơn vị được 46."]
    ],
    [
      ["Trừ có nhớ", "Giỏ có 32 quả cam. Bé lấy ra 8 quả. Trong giỏ còn mấy quả?", ["24", "26", "34", "40"], 0, "Bớt 2 để còn 30, rồi bớt 6 nữa thì còn 24."],
      ["Bảng chia 5", "Chia đều 20 nhãn dán cho 5 bạn. Mỗi bạn được mấy nhãn?", ["3", "5", "4", "15"], 2, "Vì 4 × 5 = 20 nên mỗi bạn được 4 nhãn."]
    ],
    [
      ["Bảng nhân 7", "Có 7 hộp, mỗi hộp 6 viên bi. Tất cả có bao nhiêu viên bi?", ["36", "42", "13", "48"], 1, "Lấy 6 viên mỗi hộp nhân với 7 hộp được 42 viên."],
      ["Diện tích hình chữ nhật", "Tấm bìa hình chữ nhật dài 8 cm, rộng 3 cm. Diện tích là bao nhiêu?", ["11 cm²", "22 cm²", "24 cm²", "16 cm²"], 2, "Nhân chiều dài với chiều rộng được 8 × 3 = 24 cm²."]
    ],
    [
      ["Giá trị theo vị trí", "Trong số 3 725 018, chữ số 7 có giá trị bao nhiêu?", ["700 000", "7 000", "70 000", "7 000 000"], 0, "Chữ số 7 đứng ở hàng trăm nghìn."],
      ["Phân số bằng nhau", "Phân số nào bằng 3/4?", ["3/8", "4/5", "5/6", "6/8"], 3, "Nhân cả tử số và mẫu số của 3/4 với 2 được 6/8."]
    ],
    [
      ["So sánh số thập phân", "Dải ruy băng nào dài nhất?", ["1,08 m", "1,18 m", "1,8 m", "1,78 m"], 2, "Viết 1,8 thành 1,80. Số này lớn nhất trong bốn số."],
      ["Tỉ số phần trăm", "Có 40 cây, trong đó có 10 cây xoài. Cây xoài chiếm bao nhiêu phần trăm?", ["10%", "25%", "30%", "40%"], 1, "10 chia 40 bằng 0,25, tức 25%."]
    ]
  ],
  [
    [
      ["Nhận biết âm đầu", "Tiếng nào bắt đầu bằng âm m?", ["cá", "bà", "đỏ", "mẹ"], 3, "Chữ m đứng đầu tiếng mẹ."],
      ["Đọc hiểu câu", "Bé Na cho mèo ăn cá. Bé Na cho con gì ăn?", ["Con mèo", "Con gà", "Con cá", "Con bò"], 0, "Mèo được ăn. Cá là thức ăn."]
    ],
    [
      ["Từ chỉ hoạt động", "Trong câu “Chú thỏ nhảy qua suối”, từ nào chỉ hoạt động của thỏ?", ["chú", "thỏ", "nhảy", "suối"], 2, "Nhảy cho biết chú thỏ làm gì."],
      ["Dấu câu", "Điền dấu nào vào cuối câu “Bạn đang đọc sách gì…” để hỏi bạn?", ["Dấu phẩy", "Dấu chấm hỏi", "Dấu chấm", "Dấu hai chấm"], 1, "Câu hỏi kết thúc bằng dấu chấm hỏi."]
    ],
    [
      ["Hình ảnh so sánh", "“Mặt hồ trong như tấm gương.” Mặt hồ được so sánh với gì?", ["Tấm gương", "Mặt trời", "Dòng sông", "Bầu trời"], 0, "Từ như nối hình ảnh mặt hồ với tấm gương."],
      ["Câu khiến", "Câu nào dùng để đề nghị bạn giúp mình?", ["Bạn đang vẽ gì?", "Bức tranh đẹp quá!", "Mai đang vẽ.", "Bạn đưa giúp mình bút nhé!"], 3, "Cụm từ đưa giúp mình thể hiện lời đề nghị."]
    ],
    [
      ["Nhận biết tính từ", "Trong câu “Bông hoa tím biếc đung đưa trong gió”, từ nào chỉ đặc điểm?", ["bông hoa", "tím biếc", "đung đưa", "gió"], 1, "Tím biếc cho biết màu sắc của bông hoa."],
      ["Nhân hóa", "Câu nào tả cây tre bằng một hoạt động của con người?", ["Tre mọc thành bụi.", "Lá tre mỏng và dài.", "Tre thì thầm kể chuyện.", "Thân tre thẳng tắp."], 2, "Kể chuyện là hoạt động của con người được dùng để tả cây tre."]
    ],
    [
      ["Từ đồng nghĩa", "Từ nào có thể thay cho “chăm chỉ” trong câu “Lan chăm chỉ luyện đàn” mà ít làm thay đổi nghĩa nhất?", ["vội vàng", "lặng lẽ", "thỉnh thoảng", "siêng năng"], 3, "Siêng năng và chăm chỉ đều chỉ sự chịu khó, bền bỉ."],
      ["Quan hệ giữa các vế câu", "Hai vế trong câu “Tuy trời mưa nhưng sân trường vẫn đông vui” có quan hệ gì?", ["Tương phản", "Nguyên nhân và kết quả", "Điều kiện và kết quả", "Tăng tiến"], 0, "Cặp từ tuy… nhưng… nối hai ý trái với điều thường dự đoán."]
    ]
  ],
  [
    [
      ["Bộ phận của cây", "Phần nào của cây đậu thường nằm dưới đất?", ["Lá", "Hoa", "Rễ", "Quả"], 2, "Rễ cây đậu mọc dưới đất và giữ cây đứng vững."],
      ["Giác quan", "Em dùng bộ phận nào để nghe tiếng chim hót?", ["Mũi", "Tai", "Mắt", "Lưỡi"], 1, "Tai giúp em nghe âm thanh."]
    ],
    [
      ["Môi trường sống", "Con vật nào sống dưới nước suốt đời?", ["Gà", "Thỏ", "Mèo", "Cá chép"], 3, "Cá chép sống trong nước và thở bằng mang."],
      ["Cơ quan hô hấp", "Khi em hít vào, không khí đi qua khí quản để đến đâu?", ["Phổi", "Dạ dày", "Tim", "Ruột non"], 0, "Không khí theo đường hô hấp đến hai lá phổi."]
    ],
    [
      ["Cơ quan tuần hoàn", "Bộ phận nào co bóp để đẩy máu đi khắp cơ thể?", ["Phổi", "Dạ dày", "Tim", "Não"], 2, "Tim co bóp, đẩy máu vào các mạch máu."],
      ["Trái Đất và bầu trời", "Hiện tượng nào tạo ra ngày và đêm luân phiên trên Trái Đất?", ["Mây che Mặt Trời", "Trái Đất tự quay quanh trục", "Mặt Trăng tròn dần", "Gió làm mây di chuyển"], 1, "Khi Trái Đất tự quay, nơi em ở lần lượt được chiếu sáng rồi khuất ánh sáng Mặt Trời."]
    ],
    [
      ["Sự chuyển thể của nước", "Bên ngoài cốc nước đá khô ráo bỗng có giọt nước. Cốc không rò. Giọt nước chủ yếu từ đâu?", ["Hơi nước trong không khí", "Nước thấm qua thành cốc", "Đá xuyên qua cốc", "Không khí biến thành đá"], 0, "Hơi nước gặp thành cốc lạnh và ngưng tụ thành giọt."],
      ["Chuỗi thức ăn", "Sâu ăn lá cải, chim ăn sâu. Chuỗi nào đi từ thức ăn đến con vật ăn thức ăn đó?", ["Chim → sâu → cải", "Cải → chim → sâu", "Sâu → cải → chim", "Cải → sâu → chim"], 3, "Lá cải nuôi sâu, còn sâu là thức ăn của chim."]
    ],
    [
      ["Sự biến đổi của chất", "Trường hợp nào tạo ra chất mới?", ["Đá lạnh tan", "Đinh sắt bị gỉ", "Giấy bị xé nhỏ", "Nước đóng băng"], 1, "Gỉ sắt là chất mới. Những ví dụ còn lại chỉ thay đổi hình dạng hoặc trạng thái."],
      ["Sinh sản của thực vật", "Ở cây đậu, sau khi thụ tinh, bộ phận nào của hoa phát triển thành quả?", ["Cánh hoa", "Bao phấn", "Bầu nhụy", "Đầu nhụy"], 2, "Bầu nhụy phát triển thành quả, còn noãn đã thụ tinh phát triển thành hạt."]
    ]
  ]
];

  // Lộ trình độc lập theo từng mạch. Chỉ dùng cấp lớp của học liệu làm mốc.
  var strands = ["Toán", "Tiếng Việt", "Khám phá tự nhiên"];
  var symbols = ["🧮","📚","🌱"];
  var links = [[[0,2],[0,2],[0,3],[0,2],[0,1]],[[0,3],[0,2],[1,2],[0,1],[0,1]],[[2,3],[2,3],[2,3],[0,3],[0,2]]];
  function personalEntry() {
    return '<button type="button" class="btn compass-entry" data-personal>🧭 Cá nhân · Học theo sức em</button>';
  }
  function personalState() {
    var p = window.DaoState.get().individual;
    return p && p.version === 1 && Array.isArray(p.answers) && Array.isArray(p.history) &&
      Array.isArray(p.paths) && (p.paths.length === 0 || (p.paths.length === 3 && p.paths.every(function(x){
        return x && Number.isInteger(x.grade) && x.grade>=1 && x.grade<=5 && [0,1,2,3].includes(x.step);
      }))) ? p : null;
  }
  function persistPersonal(p) {
    // Lưu cùng hồ sơ để mã sao lưu và thao tác đặt lại bao gồm cả lộ trình.
    var st=window.DaoState.get();
    st.individual=p;
    window.DaoState.setChildName(st.childName || "Nhà Thám Hiểm Nhí");
  }
  function showPersonal() {Family.stop();
    ui.view="main"; ui.tab="personal"; ui.isPlaying=false;
    render();
    window.scrollTo(0,0);
  }
  function routeLesson(m,path) {
    var g=getData().grades[path.grade];
    var key=["toan","tieng_viet",path.grade<=3?"tnxh":"khoa_hoc"][m];
    var sub=g.subjects.find(function(s){return s.id===key;});
    return {grade:g,sub:sub,stage:sub.stages[path.step]};
  }

  // Hai câu ở mỗi mốc. Chỉ thăm dò mức cao hơn khi cả hai câu đều đúng.
  function scanTrack(answers,m) {
    var grade=3, best=0, seen=[];
    var rows=answers.filter(function(a){return a.m===m;});
    for (;;) {
      var round=rows.filter(function(a){return a.g===grade;});
      if(round.length<2) return {m:m,g:grade,i:round.length};
      var hits=round.filter(function(a){return a.ok;}).length;
      seen.push(grade);
      if(hits===2) best=Math.max(best,grade);
      var next=grade+(hits===2?1:-1);
      if(next<1 || next>5 || seen.includes(next)) break;
      grade=next;
    }
    var start=Math.max(1,best);
    var weak=rows.find(function(a){return !a.ok && a.g===start+1;});
    if(weak && rows.some(function(a){return a.g===weak.g && a.ok;})) start=weak.g;
    weak=rows.find(function(a){return !a.ok && a.g===start;});
    return {grade:start,step:weak?links[m][start-1][weak.i]:0,best:best,run:0};
  }
  function getScan(answers) {
    return strands.map(function(_,m){return scanTrack(answers,m);});
  }
  function questionFor(a){return probes[a.m][a.g-1][a.i];}
  function references(){
    return '<details class="trail-info"><summary>Cách đánh giá và tài liệu tham chiếu</summary>'+
      '<p>Mỗi mạch bắt đầu bằng hai câu ở mốc lớp 3. Đúng cả hai thì thử lên một mốc, còn lại thử xuống. Dừng khi gặp lại mốc cũ hoặc đến giới hạn. Bắt đầu ở mốc cao nhất đúng cả hai, hoặc ôn ở mốc kế nếu đúng một câu. Nếu chưa có mốc vững, bắt đầu từ lớp 1.</p>'+
      '<p>Hai chặng khác nhau liên tiếp đạt từ 80% trong cùng mạch sẽ mở bài khó hơn. Hai lần liên tiếp dưới 50% sẽ quay về nền tảng trước đó. Các kết quả khác giữ mốc để luyện thêm. Giới hạn là lớp 1–5. Sau mỗi chặng, ứng dụng luân phiên ba mạch.</p>'+
      '<p>Mốc lớp mô tả nội dung bài đã thử. Khảo sát ngắn chưa đo đầy đủ khả năng nghe, nói, viết, thực hành hay toàn bộ các môn. Đây là quy tắc gợi ý của ứng dụng, không phải bài thi chuẩn hóa hoặc kết luận xếp lớp của nhà trường.</p>'+
      '<p>Tham chiếu Bộ GDĐT · <a target="_blank" rel="noopener" href="https://moet.gov.vn/content/vanban/Lists/VBPQ/Attachments/1483/vbhn-ttu-322018-202021-132022-ttbgddt.pdf">Chương trình GDPT 2018</a> · <a target="_blank" rel="noopener" href="https://vanban.chinhphu.vn/default.aspx?docid=215347&amp;pageid=27160">Sửa đổi năm 2025</a> · <a target="_blank" rel="noopener" href="https://vanban.chinhphu.vn/?docid=201006&amp;pageid=27160">Thông tư 27/2020 về đánh giá học sinh tiểu học</a>.</p></details>';
  }
  function startPersonal(m,p,main) {
    var path=p.paths[m], lesson=routeLesson(m,path), stage=lesson.stage;
    ui.isPlaying=true;
    renderTopBar(); renderBottomNav(); window.scrollTo(0,0);
    window.DaoGameEngine.startStage({
      container:main,title:"Cá nhân · "+stage.title,subjectId:lesson.sub.id,subjectName:lesson.sub.name,
      gradeId:path.grade,mascot:lesson.grade.mascot,mascotName:lesson.grade.mascotName,
      themeColor:lesson.sub.color,rewardStars:stage.rewardStars,questions:stage.questions,
      onExit:showPersonal,
      onComplete:function(correct,total,results){
        var fraction=correct/total, before=path.grade;
        var row={m:m,grade:before,step:path.step,correct:correct,total:total,results:results};
        var direction=fraction>=.8?1:fraction<.5?-1:0;
        path.run=direction===0?0:(path.run*direction>0?path.run+direction:direction);
        if(Math.abs(path.run)>=2){
          path.grade=Math.min(5,Math.max(1,before+direction));path.run=0;
        }
        path.step=path.grade!==before?0:fraction<.5?path.step:(path.step+1)%4;
        p.turn=(m+1)%3;
        p.history.push(row);
        var reward=window.DaoState.completeStage(stage.id,correct,total,stage.rewardStars);
        var note=path.grade>before?"Sẵn sàng thử sức ở mốc cao hơn!":path.grade<before?"Cùng củng cố nền tảng nhé!":
          fraction<.5?"Cùng ôn lại bài này nhé!":fraction>=.8?"Em làm tốt chủ đề này!":"Em đang tiến bộ. Cùng luyện thêm nhé!";
        reward.trail='<div class="trail-result"><strong>'+strands[m]+' · Nội dung lớp '+before+' · '+correct+'/'+total+'</strong><p>'+note+
          ' Lần tới với môn này, em sẽ học bài lớp '+path.grade+' · '+esc(routeLesson(m,path).stage.title)+'.</p></div>';
        return reward;
      }
    });
  }

  // Mật mã số cho phép tự tạo kết quả. Bến thuyền dùng cho nhiệm vụ đọc và quan sát.
  function missionBoard(options) {
    var numeric=options.every(function(v){return /^[0-9 ]+(?: cm²?| bạn|%)?$/.test(v);});
    if(numeric){
      var unit=options[0].replace(/[0-9 ]/g,"");
      return '<div class="voyage-code"><b>🔐 Ghép số mở rương</b><div class="voyage-screen"><output aria-live="polite">?</output> '+esc(unit)+'</div>'+
        '<div class="voyage-pad">'+Array.from("1234567890").map(function(k){return '<button type="button" data-digit="'+k+'">'+k+'</button>';}).join("")+'</div>'+
        '<button class="btn btn-soft" data-erase>⌫ Xóa</button> <button class="btn btn-primary" data-send disabled>Mở rương</button></div>';
    }
    return '<div class="voyage-sea"><b>Đưa thuyền tới bến có lời giải</b>'+
      '<div class="voyage-ports">'+options.map(function(v,i){return '<button type="button" data-port="'+i+'" aria-pressed="'+(i===0)+'"><span>'+["🐚","🐬","🐠","🐢"][i]+'</span>'+esc(v)+'</button>';}).join("")+'</div>'+
      '<div class="voyage-wave"><span>⛵</span></div>'+
      '<div class="voyage-dock"><button class="btn btn-soft" aria-label="Sang trái" data-sail="-1">◀</button>'+
      '<button class="btn btn-primary" data-send>⚓ Cập bến</button>'+
      '<button class="btn btn-soft" aria-label="Sang phải" data-sail="1">▶</button></div></div>';
  }
  function playMission(main,options,submit){
    var board=main.querySelector(".voyage-code,.voyage-sea");
    if(!board)return;
    var display=board.querySelector("output"), send=board.querySelector("[data-send]"), code="", port=0;
    function digit(value){
      if(value==="erase") code=code.slice(0,-1);
      else if(code.length<8)code+=value;
      display.textContent=code||"?";
      send.disabled=!code;
    }
    function sail(i){
      port=(i+options.length)%options.length;
      board.querySelectorAll("[data-port]").forEach(function(el,j){el.setAttribute("aria-pressed",String(j===port));});
      board.querySelector(".voyage-wave span").style.left=((port+.5)*100/options.length)+"%";
    }
    board.onclick=function(e){
      var btn=e.target.closest("button");
      if(!btn)return;
      if(btn===send){
        var idx=display?options.findIndex(function(v){return Number(v.replace(/[^0-9]/g,""))===Number(code);}):port;
        submit(idx);
      }else if(btn.hasAttribute("data-digit"))digit(btn.dataset.digit);
      else if(btn.hasAttribute("data-erase"))digit("erase");
      else if(btn.hasAttribute("data-port"))sail(Number(btn.dataset.port));
      else if(btn.hasAttribute("data-sail"))sail(port+Number(btn.dataset.sail));
    };
    board.onkeydown=function(e){
      if(display&&/^[0-9]$/.test(e.key))digit(e.key);
      else if(display&&e.key==="Backspace")digit("erase");
      else if(!display&&e.key==="ArrowLeft")sail(port-1);
      else if(!display&&e.key==="ArrowRight")sail(port+1);
      else return;
      e.preventDefault();
    };
  }

  function renderPersonal(main) {
    var p=personalState();
    function page(body){
      main.innerHTML='<section class="trail"><div class="trail-top"><button class="btn btn-soft" id="leave-trail">← Bản đồ</button><strong>🧭 Cá nhân</strong></div>'+body+references()+'</section>';
      main.querySelector("#leave-trail").onclick=function(){document.querySelector('[data-nav-tab="map"]').click();};
    }
    function begin(){
      var fresh={version:1,answers:[],history:[],paths:[],turn:0};
      persistPersonal(fresh);showPersonal();
    }
    if(!p){
      page('<div class="trail-banner"><h1>Hành trình của riêng em</h1><p>Mỗi môn có một điểm xuất phát riêng. Không cần chọn lớp trước!</p></div>'+
        '<div class="trail-panel"><h2>Khám phá điểm mạnh</h2><p>12–18 câu ngắn về Toán, Tiếng Việt và thế giới tự nhiên. Câu sau sẽ dễ hơn hoặc khó hơn tùy cách em trả lời.</p>'+
        '<p>Không tính giờ, không trừ sao. Em có thể nghỉ rồi quay lại.</p><button class="btn btn-primary" id="begin-scan">Bắt đầu khám phá →</button></div>');
      main.querySelector("#begin-scan").onclick=begin;
      return;
    }
    if(!p.paths.length){
      var tracks=getScan(p.answers), cursor=tracks.find(function(x){return x.i!==undefined;});
      if(!cursor){p.paths=tracks;persistPersonal(p);showPersonal();return;}
      var item=questionFor(cursor);
      page('<div class="trail-panel"><div class="trail-step">'+symbols[cursor.m]+' '+strands[cursor.m]+' · Phần '+(cursor.m+1)+'/3 · Câu '+(p.answers.length+1)+'</div>'+
        '<h2>'+esc(item[1])+'</h2>'+missionBoard(item[2])+
        '<button class="btn btn-soft" data-probe="-1">Em chưa biết</button></div>');
      main.querySelector('.trail-panel h2').after(Family.btn('probe'+probes.flat(2).indexOf(item),'🔊 Đọc đề'));
      playMission(main,item[2],answer);
      main.querySelector("[data-probe]").onclick=function(){answer(-1);};
      function answer(idx){
        cursor.ok=idx===item[3];
        p.answers.push(cursor);persistPersonal(p);showPersonal();
      }
      return;
    }
    var turn=p.turn, next=routeLesson(turn,p.paths[turn]);
    var last=p.history[p.history.length-1];
    var report=last?'<div class="trail-result"><strong>Chặng '+p.history.length+' · '+strands[last.m]+' · Lớp '+last.grade+' · '+last.correct+'/'+last.total+' câu đúng</strong><p>'+esc(routeLesson(last.m,last).stage.title)+'</p></div>':'';
    page('<div class="trail-banner"><h1>'+ (last?"Chặng tiếp theo":"Đã tìm được điểm xuất phát!")+'</h1><p>'+symbols[turn]+' '+strands[turn]+' · '+esc(next.stage.title)+'</p>'+
      '<button class="btn lesson-jump" data-start="'+turn+'">Chơi chặng '+(p.history.length+1)+' →</button></div>'+report+
      '<h2>Bản đồ kiến thức của em</h2><div class="trail-list">'+p.paths.map(function(path,m){
        var rows=p.history.filter(function(r){return r.m===m;});
        var prev=rows[rows.length-1];
        var summary=prev?'Gần nhất · lớp '+prev.grade+' · '+prev.correct+'/'+prev.total+' câu đúng':path.best?'Khảo sát · đúng 2/2 ở mốc lớp '+path.best:'Cần thêm bài để xác định mức';
        return '<article><h3>'+symbols[m]+' '+strands[m]+'</h3><p>'+summary+'</p><strong>Đang luyện · lớp '+path.grade+'</strong><div class="trail-scale">'+[1,2,3,4,5].map(function(k){return '<span class="'+(k===path.grade?"here":"")+'">'+k+'</span>';}).join("")+'</div><p>'+esc(routeLesson(m,path).stage.title)+'</p><button class="btn btn-soft" data-start="'+m+'">Học môn này →</button></article>';
      }).join("")+'</div><p>Mốc lớp chỉ áp dụng cho nội dung đã thử. Mỗi môn tiến bộ theo nhịp riêng.</p>'+
      '<details class="trail-info"><summary>Xem kết quả từng chặng và bài cần ôn</summary>'+p.history.slice().reverse().map(function(r){
        var s=routeLesson(r.m,r).stage;
        return '<p><b>'+strands[r.m]+' · Lớp '+r.grade+' · '+r.correct+'/'+r.total+'</b> '+esc(s.title)+'</p>'+r.results.map(function(ok,i){return ok?"":'<p>Ôn thêm · '+esc(s.questions[i].prompt)+'</p>';}).join("");
      }).join("")+'<h3>Khảo sát ban đầu</h3>'+p.answers.map(function(a){
        var q=questionFor(a);
        return '<p>'+symbols[a.m]+' Lớp '+a.g+' · '+esc(q[0])+(a.ok?' ✓':' · Ôn thêm<br>'+esc(q[1])+' '+esc(q[4]))+'</p>';
      }).join("")+'</details><details class="trail-info"><summary>Khảo sát lại</summary><p>Thay lộ trình và lịch sử Cá nhân bằng kết quả mới. Sao và tiến độ các lớp được giữ nguyên.</p><button class="btn btn-soft" id="redo-scan">Xác nhận khảo sát lại</button></details>');
    main.querySelectorAll("[data-start]").forEach(function(b){b.onclick=function(){startPersonal(Number(b.dataset.start),p,main);};});
    main.querySelector("#redo-scan").onclick=begin;
  }


  document.addEventListener("click",function(event){
    if(!event.target.closest("[data-personal]")) return;
    var st=window.DaoState.get();
    if(!st.profileCreated){
      var input=document.getElementById("input-child-name");
      window.DaoState.setupProfile(input ? input.value : "",st.currentGrade);
    }
    showPersonal();
  });

  function renderWelcomeView(main) {
    var grades = getData().grades || {};
    var st = window.DaoState.get();
    var gradeCards = [1, 2, 3, 4, 5].map(function (gId) {
      var g = grades[gId] || { id: gId, shortName: "Lớp " + gId, mascotName: "Bạn nhỏ", themeColor: "#0EA5E9", mascot: "" };
      var fallbacks = ["🐰", "🐿️", "🦊", "🐼", "🐉"];
      return '<button type="button" class="welcome-grade-card" data-pick-grade="' + gId + '" style="--card-accent:' + esc(g.themeColor || "#0EA5E9") + '">' +
        '<div class="welcome-mascot-wrap">' +
        (g.mascot
          ? '<img src="' + esc(g.mascot) + '" alt="' + esc(g.mascotName) + '" class="welcome-mascot-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
            '<div class="welcome-mascot-fallback" style="display:none;">' + fallbacks[gId - 1] + "</div>"
          : '<div class="welcome-mascot-fallback">' + fallbacks[gId - 1] + "</div>") +
        "</div>" +
        '<div class="welcome-grade-title">' + esc(g.shortName || ("Lớp " + gId)) + "</div>" +
        '<div class="welcome-grade-sub">' + esc(g.mascotName || "") + "</div>" +
        "</button>";
    }).join("");

    main.innerHTML = '<section class="welcome-screen">' +
      '<div class="welcome-hero-card">' +
      '<div class="welcome-badge"><img src="./assets/mascots/mascot_cu_meo.jpg" alt=""> Bác Cú chào em!</div>' +
      '<h1 class="welcome-title">Đảo Tri Thức Tiểu Học</h1>' +
      '<p class="welcome-subtitle">Chọn lớp để cùng Bác Cú khám phá các đảo và kiếm sao nuôi thú cưng nhé!</p>' +
      '<div class="welcome-name-box">' +
      '<label for="input-child-name" class="welcome-label">Bác Cú gọi em là gì? (Có thể bỏ qua)</label>' +
      '<input type="text" id="input-child-name" class="text-input" maxlength="32" placeholder="Ví dụ: Bông, Bin, Minh Anh..." value="' + esc(st.childName || "") + '" />' +
      "</div>" +
      personalEntry() +
      '<div class="welcome-placement-cta">' +
      '<button type="button" class="btn btn-accent btn-large" id="btn-start-placement">🧭 Xếp lớp nhanh · 5 câu</button>' +
      '<div class="welcome-report-row">' +
      '<button type="button" class="btn-report-pill" id="btn-open-parent-report">📊 Báo cáo tiến độ 5 chặng</button>' +
      '<a class="btn-report-pill" href="./missions/" style="text-decoration:none;">🚀 60 Nhiệm vụ lớp 2</a>' +
      "</div>" +
      '<div class="welcome-or">Em đang học lớp mấy?</div>' +
      "</div>" +
      '<div class="welcome-grade-grid">' + gradeCards + "</div>" +
      "</div>" +
      "</section>";

    var reportBtn = document.getElementById("btn-open-parent-report");
    if (reportBtn) {
      reportBtn.onclick = function () {
        window.DaoAudio.playClick();
        if (window.DaoParentReport) window.DaoParentReport.openModal();
      };
    }

    var nameInput = document.getElementById("input-child-name");
    var placementBtn = document.getElementById("btn-start-placement");
    if (placementBtn) {
      placementBtn.onclick = function () {
        window.DaoAudio.playClick();
        var val = nameInput ? nameInput.value.trim() : "";
        if (val) window.DaoState.setChildName(val);
        ui.placement = { idx: 0, answers: [], chosenIdx: null, finished: false };
        ui.view = "placement";
        render();
      };
    }

    main.querySelectorAll("[data-pick-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playUnlock();
        var gId = parseInt(btn.getAttribute("data-pick-grade"), 10);
        var val = nameInput ? nameInput.value.trim() : "";
        window.DaoState.setupProfile(val, gId);
        ui.browseGrade = gId;
        ui.knsGrade = gId;
        ui.parentChartGrade = gId;
        ui.view = "main";
        ui.tab = "map";
        ui.mapView = "grade";
        render();
      };
    });
  }

  function renderPlacementView(main) {
    var quiz = (getData().meta && getData().meta.placementQuiz) || [];
    if (quiz.length === 0) {
      ui.view = "welcome";
      render();
      return;
    }

    if (ui.placement.finished) {
      var correctCount = 0;
      var highestRightGrade = 1;
      ui.placement.answers.forEach(function (ans, i) {
        if (ans && ans.correct) {
          correctCount += 1;
          var gl = Number(quiz[i].gradeLevel) || (i + 1);
          if (gl > highestRightGrade) highestRightGrade = gl;
        }
      });
      var suggestedGrade = correctCount === 0 ? 1 : Math.min(5, Math.max(1, highestRightGrade));

      main.innerHTML = '<section class="welcome-screen">' +
        '<div class="welcome-hero-card placement-result-card">' +
        '<div class="placement-icon">🎓</div>' +
        '<h2 class="welcome-title">Kết quả Xếp lớp cho bé</h2>' +
        '<p class="welcome-subtitle">Bé trả lời đúng <b>' + correctCount + "/" + quiz.length + '</b> câu thử sức!</p>' +
        '<div class="placement-suggest-box">' +
        '<div>Đảo gợi ý phù hợp nhất:</div>' +
        '<div class="placement-suggest-grade">🏝️ Lớp ' + suggestedGrade + "</div>" +
        "</div>" +
        '<div class="summary-actions">' +
        '<button type="button" class="btn btn-soft" id="btn-place-back">Chọn lớp khác</button>' +
        '<button type="button" class="btn btn-primary" id="btn-place-go">Vào học Lớp ' + suggestedGrade + " ngay 🚀</button>" +
        "</div>" +
        "</div>" +
        "</section>";

      document.getElementById("btn-place-back").onclick = function () {
        window.DaoAudio.playClick();
        ui.view = "welcome";
        render();
      };
      document.getElementById("btn-place-go").onclick = function () {
        window.DaoAudio.playUnlock();
        window.DaoState.setupProfile(window.DaoState.get().childName, suggestedGrade);
        ui.browseGrade = suggestedGrade;
        ui.knsGrade = suggestedGrade;
        ui.parentChartGrade = suggestedGrade;
        ui.view = "main";
        ui.tab = "map";
        ui.mapView = "grade";
        render();
      };
      return;
    }

    var q = quiz[ui.placement.idx];
    var chosen = ui.placement.chosenIdx;
    var answered = chosen !== null;
    var pGrade = q.gradeLevel || (ui.placement.idx + 1);
    var optsHtml = answered ? '<div class="voyage-answer">🗝️ '+esc(q.options[q.answer])+'</div>' : missionBoard(q.options);
    var feedbackHtml = "";
    if (answered) {
      var ok = chosen === q.answer;
      feedbackHtml = '<div class="feedback-banner ' + (ok ? "is-correct" : "is-wrong") + '">' +
        '<div class="feedback-head">' + (ok ? "Tuyệt vời! 🌟" : "Ghi nhớ nhé! 💡") + "</div>" +
        '<div class="feedback-explain">' + esc(q.explain || "") + "</div>" +
        '<button type="button" class="btn btn-primary" id="btn-pq-next">' +
        (ui.placement.idx >= quiz.length - 1 ? "Xem kết quả xếp lớp 🎓" : "Câu tiếp theo →") +
        "</button>" +
        "</div>";
    }

    main.innerHTML = '<section class="welcome-screen">' +
      '<div class="question-card placement-card">' +
      '<div class="play-topbar">' +
      '<button type="button" class="btn btn-soft" id="btn-pq-exit">← Quay lại</button>' +
      '<div class="play-progress-text">Bài kiểm tra xếp lớp • Câu ' + (ui.placement.idx + 1) + "/" + quiz.length + "</div>" +
      '<span class="grade-chip">Thử sức Lớp ' + pGrade + "</span>" +
      "</div>" +
      '<h2 class="question-prompt">' + esc(q.prompt) + "</h2>" +
      '<div class="placement-speak-row">' +
      '<button type="button" class="btn-speak btn-pq-speak' + (window.DaoAudio && window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking() ? " is-speaking" : "") + '" id="btn-pq-speak" aria-label="Đọc câu hỏi">' +
      '<span>🔊</span><span class="btn-speak-label">' + (window.DaoAudio && window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking() ? "Đang đọc..." : "Đọc câu hỏi") + "</span>" +
      "</button>" +
      "</div>" +
      optsHtml +
      feedbackHtml +
      "</div>" +
      "</section>";

    var pqSpeakBtn = document.getElementById("btn-pq-speak");
    if (pqSpeakBtn) {
      pqSpeakBtn.onclick = function () {
        window.DaoAudio.playClick();
        if (window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking()) {
          window.DaoAudio.stopSpeech();
          return;
        }
        window.DaoAudio.speak(q.prompt || "", q.lang || "vi", {
          subjectId: "toan",
          gradeId: pGrade,
          role: "question",
          force: true
        });
      };
    }

    document.getElementById("btn-pq-exit").onclick = function () {
      window.DaoAudio.playClick();
      window.DaoAudio.stopSpeech();
      ui.view = "welcome";
      render();
    };

    playMission(main,q.options,function(idx){
        if (ui.placement.chosenIdx !== null) return;
        ui.placement.chosenIdx = idx;
        var ok = idx === q.answer;
        if (ok) window.DaoAudio.playCorrect();
        else window.DaoAudio.playWrong();
        ui.placement.answers[ui.placement.idx] = { correct: ok, gradeLevel: q.gradeLevel };
        render();
    });

    var nextBtn = document.getElementById("btn-pq-next");
    if (nextBtn) {
      nextBtn.onclick = function () {
        window.DaoAudio.playClick();
        window.DaoAudio.stopSpeech();
        if (ui.placement.idx < quiz.length - 1) {
          ui.placement.idx += 1;
          ui.placement.chosenIdx = null;
        } else {
          ui.placement.finished = true;
        }
        render();
      };
    }
  }

  // Tiếp tục môn vừa học, chỉ chọn chặng đã được mở.
  function nextLesson(grade, st) {
    var options = [];
    (grade && grade.subjects || []).forEach(function (sub) {
      var latest = "";
      var next = -1;
      (sub.stages || []).forEach(function (stage, index) {
        var done = st.completedStages[stage.id];
        if (done && done.completedAt > latest) latest = done.completedAt;
        if (!done && next < 0 && window.DaoState.isStageUnlocked(sub, index)) next = index;
      });
      if (next >= 0) options.push({ subject: sub, index: next, latest: latest });
    });
    return options.sort(function (a, b) { return b.latest.localeCompare(a.latest); })[0];
  }

  function lessonShortcut(lesson, gradeId) {
    if (!lesson) return "";
    return '<button type="button" class="btn lesson-jump" id="btn-continue-my-grade">' +
      '<strong>Học tiếp ngay →</strong><span>Lớp ' + gradeId + ' · ' +
      esc(lesson.subject.name) + ' · Chặng ' + (lesson.index + 1) + '</span></button>';
  }

  function resumeLesson(main, lesson, gradeId) {
    ui.browseGrade = gradeId;
    ui.selectedSubjectId = lesson.subject.id;
    ui.mapView = "subject";
    renderSubjectStagesView(main, lesson.index);
  }

  function enableCardKeys(main) {
    main.querySelectorAll(".island-card, .subject-card").forEach(function (card) {
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.onkeydown = function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          card.click();
        }
      };
    });
  }

  // Sân chơi luyện tự do dùng chung câu hỏi nhưng không gọi completeStage.
  function renderPark(main) {Family.stop();
    var data=getData(), available={};
    Object.values(data.grades).forEach(function(g){
      g.subjects.forEach(function(s){
        s.stages.forEach(function(t){available[t.id]={stage:t,sub:s,g:g};});
      });
    });
    data.lifeSkills.forEach(function(s){
      s.levels.forEach(function(t){available[t.id]={stage:t,sub:{id:"lifeskills",name:s.name,color:s.color},g:data.grades[t.grade]};});
    });
    var games=[
      ["Màu sắc","Tô khinh khí cầu","Tìm ba màu cơ bản","air","g1_nt_s1:0 g3_nghe_thuat_s2:2"],
      ["Màu sắc","Phù thủy pha màu","Rót, pha rồi tìm màu giống nhau","jars","g1_nt_s1:2 g1_nt_s3:0 g1_nt_s4:0 g2_nt_s1:1"],
      ["Màu sắc","Hai miền sắc màu","Tách gam nóng và gam lạnh","☀️ ❄️","g2_nt_s1:0 g3_nghe_thuat_s2:1 g5_nghe_thuat_s2:1"],
      ["Màu sắc","Cánh bướm đổi màu","Thử các cặp màu tương phản","🦋","g4_nghe_thuat_s2:0"],
      ["Màu sắc","Nắng vàng","Học tên màu tiếng Anh","🌻","g1_ta_s2:1 g1_ta_s2:2"],
      ["Màu sắc","Họa sĩ thiên nhiên","Ghép cảnh vật với bảng màu","🏞️","g2_nt_s1:2"],
      ["Âm nhạc & tạo hình","Phím đàn vui","Chơi một đoạn nhạc ngắn","🎹","g1_nt_s2:0 g2_nt_s2:0 g3_nghe_thuat_s1:0 g3_nghe_thuat_s1:2 g4_nghe_thuat_s1:0 g5_nghe_thuat_s1:0"],
      ["Âm nhạc & tạo hình","Đội trống nhí","Gõ phách và tập nghỉ","🥁","g4_nghe_thuat_s1:2 g4_nghe_thuat_s3:1 g5_nghe_thuat_s1:2"],
      ["Âm nhạc & tạo hình","Nốt dài, nốt ngắn","Thử độ dài của từng nốt","🎼","g3_nghe_thuat_s1:1 g5_nghe_thuat_s1:1"],
      ["Âm nhạc & tạo hình","Xưởng hoa văn","In họa tiết và dệt đối xứng","🌸","g2_nt_s3:0 g3_nghe_thuat_s3:1 g4_nghe_thuat_s3:2"],
      ["Âm nhạc & tạo hình","Vẽ phối cảnh","Trồng cây gần và xa","🌳","g5_nghe_thuat_s2:2"],
      ["Toán","Đồng hồ của em","Đọc kim và đặt giờ","🕣","g1_toan_s4:0 g2_toan_s4:0 g2_toan_s4:1 g3_toan_s2:1"],
      ["Toán","Thỏ hái táo","Thu hoạch và đếm quả","🍎","g1_toan_s1:0"],
      ["Toán","Cắt giấy màu","Chia dải giấy và tô phân số","✂️","g4_toan_s3:0 g4_toan_s4:0"],
      ["Toán","Thám tử hình học","Khám phá cạnh và kích thước","📐","g1_toan_s2:1 g5_toan_s3:0 g5_toan_s4:0"],
      ["Ngôn ngữ & đời sống","Nối âm đầu","Tìm tranh cho b, m, c, đ","🔤","g1_tv_s1:0"],
      ["Ngôn ngữ & đời sống","Chào buổi sáng","Ghép lời chào cô giáo","🌤️","g1_ta_s1:0"],
      ["Ngôn ngữ & đời sống","Phố nhỏ","Thắp đèn và ghép biển báo","🚦","kns_giao_thong_g1:0 kns_giao_thong_g3:0 kns_giao_thong_g3:1"],
      ["Ngôn ngữ & đời sống","Đèn cảm xúc","Tập dừng, nghĩ và hành động","💛","kns_cam_xuc_ung_xu_g3:0"],
      ["Ngôn ngữ & đời sống","Trạm xanh","Đưa rác về đúng thùng","♻️","g1_hdtn_s3:0"]
    ];
    function lessons(game){
      return game[4].split(" ").map(function(ref){
        var parts=ref.split(":"),item=available[parts[0]];
        if(item && item.stage.questions[parts[1]])return {info:item,q:item.stage.questions[parts[1]]};
      }).filter(Boolean);
    }
    var categories=["Tất cả"].concat(Array.from(new Set(games.map(function(g){return g[0];}))));
    var filter=ui.parkFilter || 0;
    main.innerHTML='<section class="park"><header class="park-hero"><div><h1>Sân chơi khám phá</h1>'+
      '<p>Chơi thử theo sở thích. Điểm và lộ trình của em vẫn được giữ nguyên.</p>'+
      '<a class="btn btn-primary" href="./10-dao/">🎮 Chơi 20 đảo</a><a class="btn btn-primary" href="./missions/">🏝️ Đảo nhiệm vụ</a><button class="btn" id="artist">🎨 Tô tranh tự do</button></div>'+window.DaoGameEngine.balloon()+'</header>'+
      '<div class="park-tabs">'+categories.map(function(name,i){return '<button class="btn" data-area="'+i+'" aria-pressed="'+(filter===i)+'">'+name+'</button>';}).join("")+'</div>'+
      '<div class="park-cards">'+games.map(function(g,i){
        var set=lessons(g);
        if(!set.length || filter && g[0]!==categories[filter])return "";
        var art=g[3]==="air"?window.DaoGameEngine.balloon():g[3]==="jars"?["Đỏ","Vàng","Xanh lam"].map(window.DaoGameEngine.paintJar).join(""):g[3];
        return '<button type="button" data-park="'+i+'"><span class="park-icon" aria-hidden="true">'+art+'</span><strong>'+g[1]+'</strong><span>'+g[2]+'</span><small>'+set.length+' thử thách　▶</small></button>';
      }).join("")+'</div></section>';
    var info=main.querySelector('.park-hero p');
      info.textContent=Family.enabled?'Con có '+Family.balance()+' ⭐ · Màn đầu miễn phí. Học bài để mở thêm màn từ 1 ⭐.':'Con có thể chơi tất cả các màn.';
      info.after(Family.btn(10,'🔊 Nghe'));
      var artButton=main.querySelector('#artist');
      artButton.onclick=function(){openStudio(main);};
    main.querySelectorAll("[data-area]").forEach(function(b){b.onclick=function(){
      ui.parkFilter=Number(b.dataset.area); renderPark(main);
    };});
    main.querySelectorAll("[data-park]").forEach(function(b){
      b.onclick=function(){Family.stop();
      var game=games[Number(b.dataset.park)],set=lessons(game),prevY=window.scrollY;
      ui.isPlaying=true;renderTopBar();renderBottomNav();window.scrollTo(0,0);
      function leave(){ui.isPlaying=false;render();window.scrollTo(0,prevY);}
      function play(index){
        const key=index?'park-'+b.dataset.park+'-'+index:null
        if(Family.locked(key))return Family.ask(key,()=>play(index),leave)
        var item=set[index],sub=item.info.sub,g=item.info.g;
        window.DaoGameEngine.startStage({
          container:main,gradeId:g.id,title:game[1]+" · "+(index+1)+"/"+set.length,subjectId:sub.id,
          subjectName:sub.name,mascot:g.mascot,mascotName:g.mascotName,themeColor:sub.color,
          questions:[item.q],practice:true,practiceIndex:index,practiceCount:set.length,onExit:leave,
          onAdvance:function(){if(index+1<set.length)play(index+1);else leave();},
          lastPractice:index+1===set.length
        });
      }
      play(0);
    };});
  }

  function openStudio(main){
    var colors=["Đỏ","Cam","Vàng","Xanh lá","Xanh ngọc","Xanh lam","Tím","Hồng","Nâu","Trắng"];
    var pieces=[
      ["Bầu trời","M0 0H600V320H0Z"],["Mặt trời","M537 61a37 37 0 1 1-74 0a37 37 0 1 1 74 0"],
      ["Mây trái","M32 91Q7 60 55 55Q81 6 111 53Q162 46 142 91Z"],["Mây phải","M323 83Q293 50 345 48Q371 5 395 47Q438 48 425 83Z"],
      ["Núi xa","M0 184L130 104L256 195L417 111L600 202V300H0Z"],
      ["Biển","M0 208Q120 183 252 205T600 191V320H0Z"],
      ["Đảo","M0 224Q120 170 260 247Q287 274 0 284Z"],
      ["Thân cây","M90 224Q107 177 83 137L99 132Q130 183 113 225Z"],
      ["Lá cây","M90 140Q43 154 23 177Q19 118 72 121Q83 72 103 117Q165 84 157 150Q123 130 105 142Q160 146 158 189Q112 176 90 140Z"],
      ["Thuyền","M345 237H526L492 277H378Z"],
      ["Buồm lớn","M430 114V222H336Z"],["Buồm nhỏ","M446 144V222H514Z"],
      ["Khinh khí cầu","M201 110C116 5 324 -12 249 110L237 131H213Z"],
      ["Sọc bóng","M223 26Q186 47 220 130H232Q258 48 223 26Z"],
      ["Giỏ mây","M204 145H246L241 169H210Z"]
    ];
    Family.stop();var undo=[],chosen=0;
    main.innerHTML='<section class="park paint-book"><button class="btn btn-soft" id="studio-back">← Sân chơi</button><h1>Đảo trong mơ</h1>'+
      '<p>Chọn màu rồi chạm từng vùng tranh. Em có thể tô lại bao nhiêu lần cũng được.</p>'+
      '<svg class="canvas-kids" viewBox="0 0 600 320" stroke="#224566" stroke-width="3" stroke-linejoin="round">'+
      pieces.map(function(item,i){return '<path role="button" tabindex="0" aria-label="'+item[0]+'" data-patch="'+i+'" fill="#fffdf6" d="'+item[1]+'"/>';}).join("")+
      '<path fill="none" pointer-events="none" d="M213 132L216 144M237 132L234 144M26 300q18 8 36 0t36 0M300 288q18 8 36 0t36 0M487 294q18 8 36 0t36 0M167 227q16 6 32 0"/></svg>'+
      '<div class="book-row">'+colors.map(function(n,i){return '<button data-brush="'+i+'" aria-pressed="'+(!i)+'">'+window.DaoGameEngine.paintJar(n)+n+'</button>';}).join("")+'</div>'+
      '<div class="paint-foot"><button id="back-color" class="btn btn-soft" disabled>↶ Hoàn tác</button><output></output></div></section>';
    main.querySelector('#studio-back').after(Family.btn(12,'🔊 Cách tô'));
    window.scrollTo(0,0);
    var back=main.querySelector("#back-color"), patches=main.querySelectorAll("[data-patch]"), brushes=main.querySelectorAll("[data-brush]");
    function update(){
      back.disabled=!undo.length;
      var count=Array.from(patches).filter(function(el){return el.getAttribute("fill")!=="#fffdf6";}).length;
      main.querySelector("output").textContent=count===patches.length?"🌟 Tranh đã đủ màu!":count+"/"+patches.length+" vùng";
    }
    main.querySelector("#studio-back").onclick=function(){renderPark(main);window.scrollTo(0,0);};
    brushes.forEach(function(b,i){b.onclick=function(){
      window.DaoAudio.sayPiece(colors[i], "nghe_thuat");
      chosen=i;brushes.forEach(function(other,j){other.setAttribute("aria-pressed",String(j===i));});
    };});
    patches.forEach(function(el){
      function apply(){
        var before=el.getAttribute("fill"), after=window.DaoGameEngine.paintInk(colors[chosen]);
        if(before===after)return;
        undo.push([el,before]);el.setAttribute("fill",after);update();
      }
      el.onclick=apply;
      el.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();apply();}};
    });
    back.onclick=function(){var prior=undo.pop();if(prior)prior[0].setAttribute("fill",prior[1]);update();};
    update();
  }


  function renderMapTab(main) {
    if (ui.mapView === "subject") {
      renderSubjectStagesView(main);
      return;
    }
    if (ui.mapView === "grade") {
      renderGradeSubjectsView(main);
      return;
    }

    // World Map View
    var st = window.DaoState.get();
    var grades = getData().grades || {};
    var lesson = nextLesson(grades[st.currentGrade], st);
    var fallbacks = ["🐰", "🐿️", "🦊", "🐼", "🐉"];

    var islandsHtml = [1, 2, 3, 4, 5].map(function (gId) {
      var g = grades[gId] || { id: gId, name: "Đảo Lớp " + gId, shortName: "Lớp " + gId, mascotName: "Linh vật", themeColor: "#0EA5E9", tagline: "Khám phá tri thức lớp " + gId };
      var prog = getGradeProgress(gId);
      var isCurrent = st.currentGrade === gId;
      return '<article class="island-card' + (isCurrent ? " is-current" : "") + '" data-open-grade="' + gId + '" style="--island-color:' + esc(g.themeColor || "#0EA5E9") + '">' +
        (isCurrent ? '<span class="island-current-tag">Lớp của bé</span>' : "") +
        '<div class="island-card-top">' +
        '<div class="island-avatar-box">' +
        (g.mascot
          ? '<img src="' + esc(g.mascot) + '" alt="' + esc(g.mascotName) + '" class="island-avatar-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
            '<div class="island-avatar-fallback" style="display:none;">' + fallbacks[gId - 1] + "</div>"
          : '<div class="island-avatar-fallback">' + fallbacks[gId - 1] + "</div>") +
        "</div>" +
        '<div class="island-info">' +
        '<div class="island-short">' + esc(g.shortName || ("Lớp " + gId)) + " • " + esc(g.mascotName || "") + "</div>" +
        '<h3 class="island-name">' + esc(g.name) + "</h3>" +
        '<p class="island-tagline">' + esc(g.tagline || "") + "</p>" +
        "</div>" +
        "</div>" +
        '<div class="island-progress-row">' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + prog.percent + '%"></div></div>' +
        '<span class="progress-text">' + prog.done + "/" + prog.total + " chặng (" + prog.percent + "%)</span>" +
        "</div>" +
        '<div class="island-card-foot">' +
        '<span class="island-subj-count">' + ((g.subjects && g.subjects.length) || 0) + " môn học</span>" +
        '<span class="island-enter-pill">Khám phá đảo →</span>' +
        "</div>" +
        "</article>";
    }).join("");

    // Đảo Kỹ Năng Sống
    var knsIslandHtml = '<article class="island-card is-kns" id="btn-open-kns-island" style="--island-color:#F97316">' +
      '<div class="island-card-top">' +
      '<div class="island-avatar-box"><div class="island-avatar-fallback">🛡️</div></div>' +
      '<div class="island-info">' +
      '<div class="island-short">Kỹ năng thực tế</div>' +
      '<h3 class="island-name">Đảo Kỹ Năng Sống &amp; Công Dân Số</h3>' +
      '<p class="island-tagline">Cùng học cách giao tiếp, bảo vệ mình và dùng mạng an toàn.</p>' +
      "</div>" +
      "</div>" +
      '<div class="island-card-foot">' +
      '<span class="island-subj-count">6 chuyên đề × 5 cấp độ</span>' +
      '<span class="island-enter-pill">Vào đảo ngay →</span>' +
      "</div>" +
      "</article>";

    main.innerHTML = '<section class="page-section">' +
      personalEntry() +
      '<div class="world-hero-banner">' +
      '<img src="./assets/mascots/island_world_bg.jpg" alt="Bản đồ quần đảo Đảo Tri Thức" class="world-hero-bg" onerror="this.style.display=\'none\';" />' +
      '<div class="world-hero-overlay">' +
      '<div class="world-hero-content">' +
      '<span class="hero-pill">🗺️ Quần đảo Tri Thức</span>' +
      '<h1>Xin chào ' + esc(st.childName || "nhà thám hiểm") + '!</h1>' +
      "<p>Chọn một đảo để khám phá và kiếm sao nhé!</p>" +
      '<div class="hero-actions"><a class="btn btn-primary" href="./10-dao/">🎮 Chơi 20 đảo</a><a class="btn btn-primary" href="./missions/">🏝️ Đảo nhiệm vụ</a>' +
      (lessonShortcut(lesson, st.currentGrade) ||
        '<button type="button" class="btn btn-primary" id="btn-continue-my-grade">Ôn tập Lớp ' + st.currentGrade + "</button>") +
      (st.freeExplore ? '<span class="free-explore-badge">🔓 Đang bật Mở khóa Tự do</span>' : "") +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="section-head-row">' +
      '<h2>🏝️ 5 Đảo Học Tập &amp; Đảo Kỹ Năng Sống</h2>' +
      "</div>" +
      '<div class="islands-grid">' + islandsHtml + knsIslandHtml + "</div>" +
      "</section>";

    enableCardKeys(main);
    var contBtn = document.getElementById("btn-continue-my-grade");
    if (contBtn) {
      contBtn.onclick = function () {
        if (lesson) return resumeLesson(main, lesson, st.currentGrade);
        window.DaoAudio.playClick();
        ui.browseGrade = st.currentGrade;
        ui.mapView = "grade";
        render();
      };
    }

    main.querySelectorAll("[data-open-grade]").forEach(function (card) {
      card.onclick = function () {
        window.DaoAudio.playClick();
        ui.browseGrade = parseInt(card.getAttribute("data-open-grade"), 10);
        ui.mapView = "grade";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    var knsCard = document.getElementById("btn-open-kns-island");
    if (knsCard) {
      knsCard.onclick = function () {
        window.DaoAudio.playClick();
        ui.tab = "lifeskills";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }
  }

  // Luyện riêng, không ghi điểm hoặc thay đổi tiến độ chặng.
  function openReef(rounds) {
    var box = document.createElement("dialog");
    box.className = "reef";
    box.setAttribute("aria-labelledby", "reef-title");
    document.body.appendChild(box);
    var timer, current = 0;
    box.onclose = function () { clearTimeout(timer); box.remove(); };
    function mix(items) {
      var arr = items.slice();
      for (var i = arr.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
      }
      return arr;
    }
    function play() {
      clearTimeout(timer);
      var round = rounds[current], q = round.question;
      var ids = q.pairs.map(function (_, i) { return i; });
      var selected = null, found = 0, busy = false;
      function column(side, icon) {
        return '<div class="reef-col">' + mix(ids).map(function (id, index) {
          return '<button class="reef-card" type="button" data-side="' + side + '" data-pair="' + id + '">' +
            icon + ' ' + (index + 1) + '</button>';
        }).join("") + '</div>';
      }
      box.innerHTML = '<div class="reef-head"><h2 id="reef-title">🐚 ' + esc(round.subject) + '</h2>' +
        '<button type="button" class="btn btn-soft" aria-label="Đóng trò chơi">✕</button></div>' +
        '<p>' + esc(q.prompt) + '</p><div class="reef-hint" role="status"></div>' +
        '<div class="reef-board">' + column("left", "🐚") + column("right", "🪸") + '</div>' +
        '<button type="button" class="btn reef-next">Đổi bộ thẻ ↻</button>';
      box.querySelector(".reef-head button").onclick = function () { box.close(); };
      box.querySelector('.reef-head').after(Family.btn(16,'🔊 Cách chơi'));
      box.onclose=Family.stop
      var next = box.querySelector(".reef-next");
      const nextIndex=(current+1)%rounds.length
      const key=nextIndex?'reef-'+ui.browseGrade+'-'+nextIndex:null
      Family.mark(next,key)
      next.onclick = function () { if(Family.locked(key))return Family.ask(key,()=>next.click());current=nextIndex; play(); box.scrollTop = 0; box.querySelector(".reef-card").focus({preventScroll:true}); };
      var hint = box.querySelector(".reef-hint");
      function say(message) { hint.textContent = found + "/" + ids.length + " · " + message; }
      say("Lật một thẻ xanh và một thẻ tím nhé!");
      box.querySelectorAll(".reef-card").forEach(function (card) {
        var back = card.textContent;
        card.onclick = function () {
          if (busy || card === selected) return;
          if (selected && selected.dataset.side === card.dataset.side) {
            say("Thử thẻ bên kia nhé!");
            return;
          }
          card.classList.add("reef-open");
          card.textContent = q.pairs[card.dataset.pair][card.dataset.side];
          if (/màu/i.test(q.prompt) && card.dataset.side==="right") card.insertAdjacentHTML("afterbegin",window.DaoGameEngine.samplesFor(card.textContent));
          if (!selected) { selected = card; say("Tìm bạn ở cột bên kia!"); return; }
          if (selected.dataset.pair === card.dataset.pair) {
            found++;
            [card,selected].forEach(function (el) {
              el.disabled = true;
              el.prepend("✓ ");
            });
            selected = null;
            say("Đúng rồi! Tìm tiếp nào.");
            if (found === ids.length) {
              say("🎉 Em đã tìm đủ các cặp!");
              next.textContent = "Chơi tiếp →";
              next.focus();
            }
          } else {
            busy = true;
            say("Nhớ vị trí hai thẻ để thử lại nhé!");
            timer = setTimeout(function () {
              [card,selected].forEach(function (el) {
                el.classList.remove("reef-open");
                el.textContent = el.dataset.back;
              });
              selected = null;
              busy = false;
              say("Lật một thẻ xanh và một thẻ tím nhé!");
            }, 1700);
          }
        };
        card.dataset.back = back;
      });
    }
    play();
    box.showModal();
  }

  function renderGradeSubjectsView(main) {
    var grades = getData().grades || {};
    var st = window.DaoState.get();
    var g = grades[ui.browseGrade];

    if (!g) {
      main.innerHTML = '<div class="empty-card"><p>Không tìm thấy dữ liệu Lớp ' + ui.browseGrade + '.</p><button type="button" class="btn btn-primary" id="btn-back-world">Quay lại Bản Đồ Đảo</button></div>';
      document.getElementById("btn-back-world").onclick = function () { ui.mapView = "world"; render(); };
      return;
    }

    var lesson = nextLesson(g, st);
    var rounds = [];
    g.subjects.forEach(function (sub) {
      sub.stages.forEach(function (stage) {
        stage.questions.forEach(function (q) {
          if (q.type !== "drag_match" || !q.pairs || q.pairs.length < 2) return;
          var distinct = ["left", "right"].every(function (side) {
            return new Set(q.pairs.map(function (pair) { return pair[side]; })).size === q.pairs.length;
          });
          if (distinct) rounds.push({ subject: sub.name, question: q });
        });
      });
    });
    var gradeTabs = [1, 2, 3, 4, 5].map(function (num) {
      return '<button type="button" class="grade-switch-pill' + (num === ui.browseGrade ? " is-active" : "") + '" data-switch-grade="' + num + '">Lớp ' + num + "</button>";
    }).join("");

    var subjectsHtml = (g.subjects || []).map(function (sub) {
      var stages = sub.stages || [];
      var doneCount = 0;
      stages.forEach(function (sg) {
        if (st.completedStages[sg.id]) doneCount += 1;
      });
      var isMandatory = sub.mandatory !== false;
      return '<article class="subject-card" data-open-subject="' + esc(sub.id) + '" style="--sub-color:' + esc(sub.color || "#3B82F6") + '">' +
        '<div class="subject-card-head">' +
        '<div class="subject-icon-box">' + window.DaoVisuals.renderSubjectIcon(sub.icon, 52) + "</div>" +
        '<span class="mandatory-tag ' + (isMandatory ? "is-mandatory" : "is-optional") + '">' +
        (isMandatory ? "Bắt buộc" : "Tự chọn") +
        "</span>" +
        "</div>" +
        '<h3 class="subject-name">' + esc(sub.name) + "</h3>" +
        '<p class="subject-desc">' + esc(sub.description || "Khám phá 4 chặng thử thách tương tác thú vị.") + "</p>" +
        '<div class="subject-foot">' +
        '<div class="stage-dots">' +
        stages.map(function (sg) {
          var ok = Boolean(st.completedStages[sg.id]);
          return '<span class="stage-dot' + (ok ? " is-done" : "") + (sg.isBoss ? " is-boss" : "") + '" title="' + esc(sg.title) + '">' + (sg.isBoss ? "👑" : (ok ? "✓" : sg.stageNum)) + "</span>";
        }).join("") +
        "</div>" +
        '<span class="subject-prog-txt">' + doneCount + "/" + stages.length + " chặng</span>" +
        "</div>" +
        "</article>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="subpage-header">' +
      '<button type="button" class="btn btn-soft" id="btn-back-world">← Bản đồ 5 đảo</button>' +
      '<div class="grade-switch-bar">' + gradeTabs + "</div>" +
      "</div>" +
      '<div class="grade-banner" style="--island-color:' + esc(g.themeColor || "#0EA5E9") + ';--island-soft:' + esc(g.bgSoft || "#F0F9FF") + '">' +
      '<div class="grade-banner-mascot">' +
      (g.mascot
        ? '<img src="' + esc(g.mascot) + '" alt="' + esc(g.mascotName) + '" onerror="this.style.display=\'none\';" />'
        : "") +
      "</div>" +
      '<div class="grade-banner-info">' +
      '<h1>' + esc(g.name) + "</h1>" +
      '<p class="grade-banner-meta">' +
      '<span class="grade-banner-tagline">' + esc(g.tagline || "") + "</span>" +
      '<span class="grade-banner-companion">Linh vật đồng hành: <b>' + esc(g.mascotName || "") + "</b></span>" +
      "</p>" +
      "</div>" +
      "</div>" +
      personalEntry() +
      '<div class="grade-jump reef-actions">' + lessonShortcut(lesson, ui.browseGrade) +
      (rounds.length ? '<button type="button" class="btn reef-play" id="reef-play"><strong>🐚 Lật thẻ tìm cặp</strong><span>Chơi cùng ' + esc(g.mascotName) + '</span></button>' : "") +
      "</div>" +
      '<div class="subjects-grid">' + subjectsHtml + "</div>" +
      "</section>";

    document.getElementById("btn-back-world").onclick = function () {
      window.DaoAudio.playClick();
      ui.mapView = "world";
      render();
    };

    enableCardKeys(main);
    var reefPlay = main.querySelector("#reef-play");
    if (reefPlay) {reefPlay.onclick = function () { openReef(rounds); };}
    if (lesson) {
      document.getElementById("btn-continue-my-grade").onclick = function () {
        resumeLesson(main, lesson, ui.browseGrade);
      };
    }
    main.querySelectorAll("[data-switch-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        ui.browseGrade = parseInt(btn.getAttribute("data-switch-grade"), 10);
        render();
      };
    });

    main.querySelectorAll("[data-open-subject]").forEach(function (card) {
      card.onclick = function () {
        window.DaoAudio.playClick();
        ui.selectedSubjectId = card.getAttribute("data-open-subject");
        ui.mapView = "subject";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  function renderSubjectStagesView(main, resumeIndex) {
    var grades = getData().grades || {};
    var g = grades[ui.browseGrade];
    var st = window.DaoState.get();
    var sub = null;
    if (g && Array.isArray(g.subjects)) {
      for (var i = 0; i < g.subjects.length; i++) {
        if (g.subjects[i].id === ui.selectedSubjectId) {
          sub = g.subjects[i];
          break;
        }
      }
    }
    if (!sub) {
      ui.mapView = "grade";
      render();
      return;
    }

    var stages = sub.stages || [];
    var bossStageIdx = -1;
    stages.forEach(function (sg, idx) {
      if (sg.isBoss) bossStageIdx = idx;
    });

    if (typeof resumeIndex === "number" && window.DaoState.isStageUnlocked(sub, resumeIndex)) {
      launchStageByIdx(resumeIndex);
      return;
    }

    var nodesHtml = stages.map(function (sg, idx) {
      var unlocked = window.DaoState.isStageUnlocked(sub, idx);
      var completed = st.completedStages[sg.id];
      var bestStars = st.stageStars[sg.id] || 0;
      var alignCls = idx % 2 === 0 ? "is-left" : "is-right";
      var statusCls = completed ? "is-done" : unlocked ? "is-open" : "is-locked";

      return '<div class="stage-node-row ' + alignCls + '">' +
        '<div class="stage-node-card ' + statusCls + (sg.isBoss ? " is-boss-node" : "") + '" style="--sub-color:' + esc(sub.color || "#3B82F6") + '">' +
        '<div class="stage-node-badge">' + (sg.isBoss ? "👑 BOSS" : "Chặng " + sg.stageNum) + "</div>" +
        '<div class="stage-node-meta">' + esc(sg.semester || "") + " • ⭐ +" + (sg.rewardStars || 30) + "</div>" +
        '<h3 class="stage-node-title">' + esc(sg.title) + "</h3>" +
        '<div class="stage-node-foot">' +
        (completed
          ? '<span class="stage-done-pill">Đã chinh phục · ' + bestStars + " ⭐</span>"
          : unlocked
            ? '<span class="stage-ready-pill">🔥 Đang mở</span>'
            : '<span class="stage-lock-pill">🔒 Sắp mở · Xong chặng trước nhé!</span>') +
        '<button type="button" class="btn ' + (sg.isBoss ? "btn-accent" : "btn-primary") + ' btn-play-stage" data-play-stage-idx="' + idx + '"' + (unlocked ? "" : " disabled") + ">" +
        (completed ? "Ôn tập lại 🔄" : sg.isBoss ? "Đấu Boss Tổng Kết ⚔️" : "Học tiếp ngay ▶") +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>";
    }).join("");

    var bossBtnHtml = "";
    if (bossStageIdx >= 0) {
      var bossUnlocked = window.DaoState.isStageUnlocked(sub, bossStageIdx);
      bossBtnHtml = '<button type="button" class="btn btn-accent" id="btn-quick-boss"' + (bossUnlocked ? "" : " disabled") + ">👑 Chơi Boss Tổng Kết</button>";
    }

    main.innerHTML = '<section class="page-section">' +
      '<div class="subpage-header">' +
      '<button type="button" class="btn btn-soft" id="btn-back-subjects">← Danh sách môn Lớp ' + ui.browseGrade + "</button>" +
      bossBtnHtml +
      "</div>" +
      '<div class="subject-hero-banner" style="--sub-color:' + esc(sub.color || "#3B82F6") + '">' +
      '<div class="subject-hero-icon">' + window.DaoVisuals.renderSubjectIcon(sub.icon, 60) + "</div>" +
      '<div>' +
      '<div class="subject-hero-tags">' +
      '<span class="grade-chip">' + esc(g.shortName || ("Lớp " + ui.browseGrade)) + "</span>" +
      '<span class="mandatory-tag ' + (sub.mandatory !== false ? "is-mandatory" : "is-optional") + '">' + (sub.mandatory !== false ? "Môn Bắt buộc" : "Môn Tự chọn") + "</span>" +
      "</div>" +
      "<h1>" + esc(sub.name) + "</h1>" +
      "<p>" + esc(sub.description || "") + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="winding-map-container">' +
      window.DaoVisuals.renderStagePathSvg(stages.length) +
      '<div class="stage-nodes-list">' + nodesHtml + "</div>" +
      "</div>" +
      "</section>";

    document.getElementById("btn-back-subjects").onclick = function () {
      window.DaoAudio.playClick();
      ui.mapView = "grade";
      render();
    };

    function launchStageByIdx(idx) {
      var sg = stages[idx];
      if (!sg) return;
      window.DaoAudio.playClick();
      window.scrollTo(0, 0);
      ui.isPlaying = true;
      renderTopBar();
      renderBottomNav();
      window.DaoGameEngine.startStage({
        container: main,
        title: sub.name + " — " + sg.title,
        subjectId: sub.id,
        subjectName: sub.name,
        gradeId: ui.browseGrade,
        mascot: (g && g.mascot) || "",
        mascotName: (g && g.mascotName) || "",
        rewardStars: sg.rewardStars || 30,
        questions: sg.questions || [],
        themeColor: sub.color || "#0EA5E9",
        onComplete: function (correct, total) {
          return window.DaoState.completeStage(sg.id, correct, total, sg.rewardStars || 30);
        },
        onExit: function () {
          ui.isPlaying = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    main.querySelectorAll("[data-play-stage-idx]").forEach(function (btn) {
      btn.onclick = function () {
        launchStageByIdx(parseInt(btn.getAttribute("data-play-stage-idx"), 10));
      };
    });

    var quickBoss = document.getElementById("btn-quick-boss");
    if (quickBoss && bossStageIdx >= 0) {
      quickBoss.onclick = function () {
        launchStageByIdx(bossStageIdx);
      };
    }
  }

  function renderLifeSkillsTab(main) {
    var topics = getData().lifeSkills || [];
    var st = window.DaoState.get();

    var gradePills = [1, 2, 3, 4, 5].map(function (gId) {
      return '<button type="button" class="grade-switch-pill' + (gId === ui.knsGrade ? " is-active" : "") + '" data-kns-grade="' + gId + '">Lớp ' + gId + "</button>";
    }).join("");

    var cardsHtml = topics.map(function (topic) {
      var levels = topic.levels || [];
      var lv = null;
      for (var i = 0; i < levels.length; i++) {
        if (Number(levels[i].grade) === ui.knsGrade) {
          lv = levels[i];
          break;
        }
      }
      if (!lv && levels.length) lv = levels[0];
      var done = lv ? Boolean(st.completedStages[lv.id]) : false;

      return '<article class="kns-card" style="--kns-color:' + esc(topic.color || "#10B981") + '">' +
        '<div class="kns-card-head">' +
        '<div class="kns-emoji">' + esc(topic.emoji || "🛡️") + "</div>" +
        '<span class="kns-status-badge ' + (done ? "is-done" : "") + '">' + (done ? "✓ Đã hoàn thành" : "⭐ +" + ((lv && lv.rewardStars) || 40)) + "</span>" +
        "</div>" +
        '<h3 class="kns-title">' + esc(topic.name) + "</h3>" +
        '<p class="kns-desc">' + esc(topic.description || "") + "</p>" +
        (lv ? '<div class="kns-level-box"><span class="kns-level-grade">Cấp độ Lớp ' + lv.grade + ':</span> ' + esc(lv.title) + "</div>" : "") +
        '<button type="button" class="btn btn-primary btn-kns-play" data-kns-topic="' + esc(topic.id) + '"' + (lv ? "" : " disabled") + ">" +
        (done ? "Thực hành lại 🔄" : "Thực hành tình huống ▶") +
        "</button>" +
        "</article>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="section-banner-kns">' +
      '<div>' +
      '<span class="hero-pill">🛡️ Thông tư 02/2025/TT-BGDĐT</span>' +
      "<h1>Kỹ Năng Sống &amp; Công Dân Số</h1>" +
      "<p>6 chuyên đề rèn luyện kỹ năng an toàn, giao tiếp văn minh và tự bảo vệ bản thân qua tình huống thực tế.</p>" +
      "</div>" +
      '<div class="grade-switch-bar">' + gradePills + "</div>" +
      "</div>" +
      '<div class="kns-grid">' + (cardsHtml || '<div class="empty-card">Đang tải dữ liệu Kỹ năng sống...</div>') + "</div>" +
      "</section>";

    main.querySelectorAll("[data-kns-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        ui.knsGrade = parseInt(btn.getAttribute("data-kns-grade"), 10);
        render();
      };
    });

    main.querySelectorAll("[data-kns-topic]").forEach(function (btn) {
      btn.onclick = function () {
        var tid = btn.getAttribute("data-kns-topic");
        var topic = topics.filter(function (t) { return t.id === tid; })[0];
        if (!topic) return;
        var lv = (topic.levels || []).filter(function (l) { return Number(l.grade) === ui.knsGrade; })[0] || (topic.levels || [])[0];
        if (!lv) return;

        window.DaoAudio.playClick();
        ui.isPlaying = true;
        renderTopBar();
        renderBottomNav();
        window.DaoGameEngine.startStage({
          container: main,
          title: topic.name + " (Lớp " + lv.grade + ")",
          subjectId: "lifeskills",
          subjectName: topic.name,
          gradeId: lv.grade,
          mascot: "./assets/mascots/mascot_robot_kns.jpg",
          mascotName: "Robot An Toàn",
          rewardStars: lv.rewardStars || 40,
          questions: lv.questions || [],
          themeColor: topic.color || "#10B981",
          onComplete: function (correct, total) {
            return window.DaoState.completeStage(lv.id, correct, total, lv.rewardStars || 40);
          },
          onExit: function () {
            ui.isPlaying = false;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      };
    });
  }

  function renderPetsTab(main) {
    var st = window.DaoState.get();
    var meta = getData().meta || {};
    var pets = meta.pets || [
      { id: "dragon", name: "Rồng Tri Thức", emoji: "🐉", color: "#0EA5E9", desc: "" },
      { id: "fox", name: "Cáo Nhanh Nhẹn", emoji: "🦊", color: "#F97316", desc: "" },
      { id: "owl", name: "Cú Thông Thái", emoji: "🦉", color: "#8B5CF6", desc: "" }
    ];
    var shopItems = meta.shopItems || [];
    var activeInfo = window.DaoState.getPetInfo(st.activePet);

    var petSelectorHtml = pets.map(function (p) {
      var info = window.DaoState.getPetInfo(p.id);
      var isAct = st.activePet === p.id;
      return '<button type="button" class="pet-select-card' + (isAct ? " is-active" : "") + '" aria-pressed="' + isAct + '" data-select-pet="' + esc(p.id) + '" style="--pet-color:' + esc(p.color || "#0EA5E9") + '">' +
        '<div class="pet-select-svg">' + window.DaoVisuals.renderPetSvg(p.id, info.level) + "</div>" +
        '<div class="pet-select-name">' + esc(p.name) + "</div>" +
        '<div class="pet-select-lvl">Cấp ' + info.level + "/4</div>" +
        "</button>";
    }).join("");

    var shopHtml = shopItems.map(function (item) {
      var ownedCount = (st.purchasedItems && st.purchasedItems[item.id]) || 0;
      var canAfford = st.stars >= item.price;
      return '<article class="shop-item-card">' +
        '<div class="shop-item-emoji">' + esc(item.emoji) + "</div>" +
        '<div class="shop-item-body">' +
        '<div class="shop-item-top">' +
        '<h3>' + esc(item.name) + "</h3>" +
        (ownedCount > 0 ? '<span class="owned-pill">Đã tặng ×' + ownedCount + "</span>" : "") +
        "</div>" +
        '<p class="shop-item-desc">' + esc(item.desc) + "</p>" +
        '<div class="shop-item-foot">' +
        '<span class="shop-exp-tag">+' + item.bonusExp + " XP</span>" +
        '<button type="button" class="btn ' + (canAfford ? "btn-accent" : "btn-soft") + ' btn-buy-item" data-buy-item="' + esc(item.id) + '"' + (canAfford ? "" : " disabled") + ">" +
        "⭐ " + item.price + (canAfford ? " • Tặng ngay" : " • Thiếu " + (item.price - st.stars) + " sao") +
        "</button>" +
        "</div>" +
        "</div>" +
        "</article>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="pet-stage-layout">' +
      '<div class="pet-showcase-card" style="--pet-color:' + esc(activeInfo.pet.color || "#0EA5E9") + '">' +
      '<div class="pet-stage-badge">Cấp độ ' + activeInfo.level + "/4 • " + esc(activeInfo.levelInfo.name) + "</div>" +
      '<div class="pet-showcase-svg">' + window.DaoVisuals.renderPetSvg(st.activePet, activeInfo.level) + "</div>" +
      '<h1 class="pet-showcase-name">' + esc(activeInfo.pet.name) + "</h1>" +
      '<p class="pet-showcase-desc">' + esc(activeInfo.levelInfo.desc || activeInfo.pet.desc) + "</p>" +
      '<div class="pet-exp-box">' +
      '<div class="pet-exp-labels"><span>Điểm lớn lên (XP) <b>' + activeInfo.exp + '</b></span><span>' +
      (activeInfo.nextLevelInfo ? "Cấp " + (activeInfo.level + 1) + ": " + activeInfo.nextLevelInfo.minStars : "Đã đạt cấp tối đa! 👑") +
      "</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + activeInfo.progressPercent + '%"></div></div>' +
      "</div>" +
      "</div>" +
      '<div class="pet-right-col">' +
      '<h2 class="sub-heading">🐾 Chọn bạn đồng hành</h2>' +
      '<div class="pet-selector-grid">' + petSelectorHtml + "</div>" +
      '<h2 class="sub-heading" style="margin-top:20px;">🎁 Tặng quà cho ' + esc(activeInfo.pet.name) + ' <span class="star-wallet">⭐ ' + st.stars + "</span></h2>" +
      '<div class="shop-items-grid">' + shopHtml + "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    main.querySelectorAll("[data-select-pet]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playPop();
        window.DaoState.selectPet(btn.getAttribute("data-select-pet"));
        render();
      };
    });

    main.querySelectorAll("[data-buy-item]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-buy-item");
        var item = shopItems.filter(function (x) { return x.id === id; })[0];
        if (!item) return;
        var res = window.DaoState.buyShopItem(item);
        if (!res.ok) {
          window.DaoAudio.playWrong();
          showToast(res.error, "warn");
          return;
        }
        if (res.leveledUp) {
          window.DaoAudio.playWin();
          window.DaoGameEngine.launchConfetti();
          showToast("🎉 Tuyệt vời! Thú cưng vừa tiến hóa lên Cấp " + res.newLevel + "!", "success");
        } else {
          window.DaoAudio.playCoin();
          showToast("Đã tặng " + item.name + " (+" + item.bonusExp + " EXP)!", "success");
        }
        render();
        var stage = main.querySelector(".pet-showcase-card");
        stage.classList.add(res.leveledUp ? "pet-evolved" : "pet-fed");
        stage.scrollIntoView({ block: "nearest" });
      };
    });
  }

  function renderBadgesRoadmapTab(main) {
    window.DaoState.evaluateBadges();
    var st = window.DaoState.get();
    var meta = getData().meta || {};
    var badges = meta.badges || [];
    var roadmap = meta.roadmap || [];
    var std = meta.curriculumStandard || {};

    var unlockedCount = 0;
    var badgesHtml = badges.map(function (b) {
      var unlocked = st.unlockedBadges.indexOf(b.id) !== -1;
      if (unlocked) unlockedCount += 1;
      return '<article class="badge-card ' + (unlocked ? "is-unlocked" : "is-locked") + '" style="--badge-color:' + esc(b.color || "#F59E0B") + '">' +
        '<div class="badge-emoji-circle">' + esc(b.emoji) + "</div>" +
        '<h3 class="badge-name">' + esc(b.name) + "</h3>" +
        '<p class="badge-desc">' + esc(b.desc) + "</p>" +
        '<span class="badge-state-tag">' + (unlocked ? "✓ Đã đạt" : "Chưa mở khóa") + "</span>" +
        "</article>";
    }).join("");

    var roadmapHtml = roadmap.map(function (rm) {
      var statusMap = {
        done: { text: "Đã hoàn thành ✓", cls: "is-done" },
        next: { text: "Sắp ra mắt 🚀", cls: "is-next" },
        future: { text: "Định hướng v2.0 ✨", cls: "is-future" }
      };
      var sInfo = statusMap[rm.status] || statusMap.future;
      return '<article class="roadmap-card ' + sInfo.cls + '">' +
        '<div class="roadmap-top">' +
        '<span class="roadmap-ver">' + esc(rm.phase) + " • " + esc(rm.version) + "</span>" +
        '<span class="roadmap-status">' + sInfo.text + "</span>" +
        "</div>" +
        '<h3>' + esc(rm.title) + "</h3>" +
        '<ul class="roadmap-list">' +
        (rm.items || []).map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
        "</ul>" +
        "</article>";
    }).join("");

    var legalHtml = (std.legalBasis || []).map(function (lb) {
      return '<div class="legal-card">' +
        '<div class="legal-code">' + esc(lb.code) + "</div>" +
        '<h4>' + esc(lb.title) + "</h4>" +
        "<p>" + esc(lb.summary) + "</p>" +
        "</div>";
    }).join("");

    var tableRows = (std.gradeSubjects || []).map(function (row) {
      return "<tr>" +
        "<td><b>" + esc(row.grades) + "</b></td>" +
        "<td>" + (row.mandatory || []).map(function (m) { return '<span class="tbl-tag is-mand">' + esc(m) + "</span>"; }).join(" ") + "</td>" +
        "<td>" + ((row.optional && row.optional.length) ? row.optional.map(function (o) { return '<span class="tbl-tag is-opt">' + esc(o) + "</span>"; }).join(" ") : '<span class="muted-txt">Không có</span>') + "</td>" +
        "</tr>";
    }).join("");

    var pillarsHtml = (std.digitalCompetencyPillars || []).map(function (p) {
      return "<li>" + esc(p) + "</li>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="section-head-row">' +
      "<h1>🏅 Bộ Sưu Tập Huy Hiệu (" + unlockedCount + "/" + badges.length + ")</h1>" +
      "</div>" +
      '<div class="collection-meter"><span style="width:' + (100 * unlockedCount / Math.max(1, badges.length)) + '%"></span></div>' +
      '<div class="badges-grid">' + badgesHtml + "</div>" +
      '<div class="section-head-row" style="margin-top:28px;">' +
      "</div><details class='more-info'><summary>Lộ trình và chương trình học</summary><div>" +
      "<h2>🗺️ Lộ trình phát triển ứng dụng</h2>" +
      "</div>" +
      '<div class="roadmap-grid">' + roadmapHtml + "</div>" +
      '<div class="section-head-row" style="margin-top:28px;">' +
      "<h2>📚 Khung Chương Trình Chuẩn TT 32/2018 &amp; TT 02/2025</h2>" +
      "</div>" +
      '<div class="legal-grid">' + legalHtml + "</div>" +
      '<div class="table-card">' +
      "<h3>Bảng phân bổ môn học Tiểu học (TT 32/2018/TT-BGDĐT)</h3>" +
      '<div class="table-scroll">' +
      '<table class="curriculum-table">' +
      "<thead><tr><th>Khối lớp</th><th>Môn học &amp; Hoạt động bắt buộc</th><th>Tự chọn</th></tr></thead>" +
      "<tbody>" + tableRows + "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      (pillarsHtml ? '<div class="pillars-card"><h3>💻 5 Trụ cột Công dân số Tiểu học (TT 02/2025/TT-BGDĐT)</h3><ul>' + pillarsHtml + "</ul></div>" : "") +
      "</details></section>";
  }

  function renderParentTab(main) {
    var st = window.DaoState.get();
    var grades = getData().grades || {};
    var g = grades[ui.parentChartGrade] || grades[1];

    var totalCompletedStages = Object.keys(st.completedStages).length;
    var gradeSwitch = [1, 2, 3, 4, 5].map(function (n) {
      return '<button type="button" class="grade-switch-pill' + (n === ui.parentChartGrade ? " is-active" : "") + '" data-parent-grade="' + n + '">Lớp ' + n + "</button>";
    }).join("");

    var barsHtml = "";
    if (g && Array.isArray(g.subjects)) {
      barsHtml = g.subjects.map(function (sub) {
        var stages = sub.stages || [];
        var done = 0;
        var sumPct = 0;
        var scored = 0;
        stages.forEach(function (sg) {
          if (st.completedStages[sg.id]) {
            done += 1;
            var sc = st.stageScores[sg.id];
            var pct = sc ? sc.percent : st.completedStages[sg.id].percent;
            if (typeof pct === "number") {
              sumPct += pct;
              scored++;
            }
          }
        });
        var completionPct = stages.length > 0 ? Math.round((done / stages.length) * 100) : 0;
        var accuracyPct = scored ? Math.round(sumPct / scored) : 0;
        var insight = !scored ? "" : accuracyPct >= 80
          ? '<span class="study-note">Điểm mạnh</span>'
          : '<span class="study-note review">Nên ôn thêm</span>';

        return '<div class="chart-bar-row">' +
          '<div class="chart-bar-label">' +
          '<span class="chart-sub-name">' + esc(sub.name) + "</span>" +
          '<span class="chart-sub-val">' + done + "/" + stages.length + " chặng" + (scored ? " · Đúng " + accuracyPct + "%" : "") + "</span>" + insight +
          "</div>" +
          '<div class="chart-bar-track">' +
          '<div class="chart-bar-fill" style="width:' + completionPct + "%;background:" + esc(sub.color || "#0EA5E9") + '">' +
          "</div>" +
          "</div>" +
          "</div>";
      }).join("");
    }

    main.innerHTML = '<section class="page-section">' +
      '<div class="section-head-row">' +
      "<h1>👨‍👩‍👧 Góc Phụ Huynh &amp; Theo Dõi Tiến Bộ</h1>" +
      "</div>" +
      '<div class="parent-summary-grid">' +
      '<div class="parent-kpi-card"><div class="kpi-val">' + totalCompletedStages + '</div><div class="kpi-lbl">Chặng đã hoàn thành</div></div>' +
      '<div class="parent-kpi-card"><div class="kpi-val">⭐ ' + st.totalStarsEarned + '</div><div class="kpi-lbl">Tổng Sao tích lũy</div></div>' +
      '<div class="parent-kpi-card"><div class="kpi-val">🔥 ' + st.streak + ' ngày</div><div class="kpi-lbl">Chuỗi học liên tiếp</div></div>' +
      '<div class="parent-kpi-card"><div class="kpi-val" id="parent-session-timer">' + formatStudyTime(ui.sessionStudySeconds) + '</div><div class="kpi-lbl">Phiên học hiện tại (Nhắc nghỉ mỗi 20 phút)</div></div>' +
      "</div>" +
      '<div class="parent-two-col">' +
      '<div class="parent-panel">' +
      '<div class="panel-head-wrap">' +
      "<h2>📊 Biểu đồ năng lực theo môn học</h2>" +
      '<div class="grade-switch-bar">' + gradeSwitch + "</div>" +
      "</div>" +
      '<p class="chart-key">Thanh màu thể hiện số chặng đã học. Môn có điểm trung bình từ 80% được đánh dấu là điểm mạnh, tính theo lần làm tốt nhất của từng chặng.</p>' +
      '<div class="chart-bars-list">' + (barsHtml || '<p class="muted-txt">Chưa có dữ liệu môn học.</p>') + "</div>" +
      "</div>" +
      '<div class="parent-panel">' +
      "<h2>⚙️ Cài đặt học tập &amp; Bảo vệ mắt</h2>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">🔓 Chế độ Mở khóa Tự do</div><div class="setting-desc">Cho phép bé xem và chơi mọi chặng từ Lớp 1–5 mà không cần mở tuần tự.</div></div>' +
      '<button type="button" class="switch-btn' + (st.freeExplore ? " is-on" : "") + '" id="btn-set-free">' + (st.freeExplore ? "ĐANG BẬT" : "ĐANG TẮT") + "</button>" +
      "</div>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">🗣️ Tự động đọc câu hỏi</div><div class="setting-desc">Tự động đọc to đề bài khi mở câu mới (khuyên dùng cho Lớp 1–2).</div></div>' +
      '<button type="button" class="switch-btn' + (st.autoRead ? " is-on" : "") + '" id="btn-set-autoread">' + (st.autoRead ? "ĐANG BẬT" : "ĐANG TẮT") + "</button>" +
      "</div>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">🔊 Hiệu ứng âm thanh vui nhộn</div><div class="setting-desc">Âm thanh phản hồi khi chọn đáp án, mở khóa và hoàn thành chặng.</div></div>' +
      '<button type="button" class="switch-btn' + (st.soundOn ? " is-on" : "") + '" id="btn-set-sound">' + (st.soundOn ? "ĐANG BẬT" : "ĐANG TẮT") + "</button>" +
      "</div>" +
      '<div class="voice-ai-box">' +
      '<div class="voice-ai-head">' +
      '<div class="setting-title">🎙️ Giọng đọc AI Tự Nhiên (Neural AI)</div>' +
      '<div class="setting-desc">Bé nghe các bản ghi giọng AI tiếng Việt và tiếng Anh. Chọn giọng, chỉnh tốc độ rồi bấm nghe thử.</div>' +
      "</div>" +
      '<div class="voice-preset-grid">' +
      [
        { id: "auto", icon: "🎭", name: "Phân vai AI thông minh", desc: "Tự chọn giọng theo môn học. Chạm vào thẻ âm, dấu hoặc hũ màu để nghe." },
        { id: "female", icon: "👩", name: "Giọng nữ · Cô giáo và cô Ava", desc: "Giọng cô giáo truyền cảm, nhẹ nhàng xuyên suốt mọi bài học" },
        { id: "male", icon: "👨", name: "Giọng nam · Điềm Đạm và chú Andrew", desc: "Giọng thầy giáo ấm áp, rõ ràng cho mọi chặng thử thách" }
      ].map(function (vp) {
        var active = (st.voicePreset || "auto") === vp.id;
        return '<button type="button" class="voice-preset-card' + (active ? " is-active" : "") + '" data-voice-preset="' + vp.id + '">' +
          '<div class="voice-preset-top"><span class="voice-preset-icon">' + vp.icon + '</span><span class="voice-preset-name">' + vp.name + "</span></div>" +
          '<div class="voice-preset-desc">' + vp.desc + "</div>" +
          "</button>";
      }).join("") +
      "</div>" +
      '<div class="voice-speed-wrap">' +
      '<span class="voice-sub-label">⏱️ Tốc độ đọc:</span>' +
      '<div class="voice-speed-group">' +
      [
        { val: 0.9, label: "0.9x Chậm" },
        { val: 1.0, label: "1.0x Chuẩn" },
        { val: 1.12, label: "1.12x Nhanh" }
      ].map(function (sp) {
        var curSpeed = Number(st.voiceSpeed) || 1.0;
        var active = Math.abs(curSpeed - sp.val) < 0.015;
        return '<button type="button" class="voice-speed-btn' + (active ? " is-active" : "") + '" data-voice-speed="' + sp.val + '">' + sp.label + "</button>";
      }).join("") +
      "</div>" +
      "</div>" +
      '<div class="voice-demo-row">' +
      '<button type="button" class="btn btn-soft btn-voice-demo" id="btn-demo-voice-vi">🔊 Nghe thử Tiếng Việt</button>' +
      '<button type="button" class="btn btn-soft btn-voice-demo" id="btn-demo-voice-en">🔊 Nghe thử Tiếng Anh</button>' +
      "</div>" +
      "</div>" +
      '<div class="setting-row eye-break">' +
      '<div><div class="setting-title">👀 Nghỉ mắt 20-20-20</div><div class="setting-desc">Cứ 20 phút, nhìn xa khoảng 6 mét trong 20 giây.<br>Tổng thời gian học: <b>' + formatStudyTime(st.totalStudySeconds + ui.sessionStudySeconds) + '</b>. Tự động nhắc mỗi 20 phút.</div></div>' +
      '<button type="button" class="btn btn-soft" id="btn-test-eyecare">Xem nhắc nghỉ mắt</button>' +
      "</div>" +
      '<div class="profile-edit-box">' +
      '<label for="parent-edit-name" class="setting-title">Đổi tên bé &amp; Lớp đang học:</label>' +
      '<div class="profile-edit-row">' +
      '<input type="text" id="parent-edit-name" class="text-input" value="' + esc(st.childName) + '" maxlength="32" />' +
      '<select id="parent-edit-grade" class="select-input">' +
      [1, 2, 3, 4, 5].map(function (n) {
        return '<option value="' + n + '"' + (st.currentGrade === n ? " selected" : "") + ">Lớp " + n + "</option>";
      }).join("") +
      "</select>" +
      '<button type="button" class="btn btn-primary" id="btn-save-profile">Lưu</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="parent-panel" style="margin-top:20px;" id="parent-report-mount"></div>' +
      '<div class="parent-panel" style="margin-top:20px;">' +
      "<h2>💾 Sao lưu &amp; Khôi phục tiến độ 1 chạm</h2>" +
      '<p class="setting-desc">Dữ liệu học tập tự động lưu trên thiết bị này. Phụ huynh có thể sao chép mã dưới đây để chuyển sang máy tính hoặc điện thoại khác.</p>' +
      '<div class="backup-grid">' +
      '<div class="backup-col">' +
      '<div class="backup-actions-row">' +
      '<button type="button" class="btn btn-primary" id="btn-gen-backup">Tạo mã sao lưu</button>' +
      '<button type="button" class="btn btn-soft" id="btn-copy-backup">Sao chép mã 📋</button>' +
      "</div>" +
      '<textarea id="txt-export-code" class="code-textarea" rows="3" readonly placeholder="Bấm Tạo mã sao lưu để lấy mã...">' + esc(ui.backupCodeCache) + "</textarea>" +
      "</div>" +
      '<div class="backup-col">' +
      '<div class="backup-actions-row">' +
      '<button type="button" class="btn btn-accent" id="btn-import-backup">Khôi phục từ mã 📥</button>' +
      '<button type="button" class="btn ' + (ui.resetConfirmArmed ? "btn-danger" : "btn-soft") + '" id="btn-reset-progress">' +
      (ui.resetConfirmArmed ? "Bấm lần nữa để XÓA HẾT!" : "Đặt lại từ đầu 🗑️") +
      "</button>" +
      "</div>" +
      '<textarea id="txt-import-code" class="code-textarea" rows="3" placeholder="Dán mã sao lưu (DTT1:...) vào đây để khôi phục..."></textarea>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    if (window.DaoParentReport) {
      window.DaoParentReport.mount(document.getElementById("parent-report-mount"), { compact: false });
    }

    main.querySelectorAll("[data-parent-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        ui.parentChartGrade = parseInt(btn.getAttribute("data-parent-grade"), 10);
        render();
      };
    });

    document.getElementById("btn-set-free").onclick = function () {
      window.DaoAudio.playClick();
      var val = window.DaoState.toggleSetting("freeExplore");
      showToast(val ? "Đã bật Mở khóa Tự do 🔓" : "Đã tắt Mở khóa Tự do 🔒");
      render();
    };
    document.getElementById("btn-set-autoread").onclick = function () {
      window.DaoAudio.playClick();
      var val = window.DaoState.toggleSetting("autoRead");
      showToast(val ? "Đã bật Tự động đọc 🗣️" : "Đã tắt Tự động đọc");
      render();
    };
    document.getElementById("btn-set-sound").onclick = function () {
      var val = window.DaoState.toggleSetting("soundOn");
      if (val) window.DaoAudio.playClick();
      else window.DaoAudio.stopSpeech();
      showToast(val ? "Đã bật âm thanh 🔊" : "Đã tắt âm thanh 🔇");
      render();
    };
    main.querySelectorAll("[data-voice-preset]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        var preset = btn.getAttribute("data-voice-preset");
        window.DaoAudio.stopSpeech();
        window.DaoState.setVoicePreset(preset);
        showToast("Đã chọn chế độ giọng AI mới 🎙️");
        render();
      };
    });
    main.querySelectorAll("[data-voice-speed]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        var spd = parseFloat(btn.getAttribute("data-voice-speed"));
        window.DaoAudio.stopSpeech();
        window.DaoState.setVoiceSpeed(spd);
        showToast("Đã chỉnh tốc độ đọc " + spd + "x ⏱️");
        render();
      };
    });
    document.getElementById("btn-demo-voice-vi").onclick = function () {
      window.DaoAudio.playClick();
      window.DaoAudio.playDemo(window.DaoState.get().voicePreset, "vi");
    };
    document.getElementById("btn-demo-voice-en").onclick = function () {
      window.DaoAudio.playClick();
      window.DaoAudio.playDemo(window.DaoState.get().voicePreset, "en");
    };
    document.getElementById("btn-test-eyecare").onclick = function () {
      showEyeCareReminder();
    };

    document.getElementById("btn-save-profile").onclick = function () {
      window.DaoAudio.playClick();
      var nm = document.getElementById("parent-edit-name").value.trim();
      var gr = parseInt(document.getElementById("parent-edit-grade").value, 10);
      if (nm) window.DaoState.setChildName(nm);
      window.DaoState.setGrade(gr);
      ui.browseGrade = gr;
      ui.knsGrade = gr;
      ui.parentChartGrade = gr;
      showToast("Đã cập nhật hồ sơ của bé! ✨", "success");
      render();
    };

    document.getElementById("btn-gen-backup").onclick = function () {
      window.DaoAudio.playClick();
      ui.backupCodeCache = window.DaoState.exportProgressCode();
      var ta = document.getElementById("txt-export-code");
      if (ta) ta.value = ui.backupCodeCache;
      showToast("Đã tạo mã sao lưu mới!", "success");
    };

    document.getElementById("btn-copy-backup").onclick = function () {
      window.DaoAudio.playClick();
      var code = window.DaoState.exportProgressCode();
      ui.backupCodeCache = code;
      var ta = document.getElementById("txt-export-code");
      if (ta) ta.value = code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          showToast("Đã sao chép mã sao lưu vào bộ nhớ tạm! 📋", "success");
        }).catch(function () {
          if (ta) { ta.select(); document.execCommand("copy"); }
          showToast("Đã chọn mã để sao chép!", "success");
        });
      } else if (ta) {
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* ignore */ }
        showToast("Đã sao chép mã sao lưu!", "success");
      }
    };

    document.getElementById("btn-import-backup").onclick = function () {
      var raw = document.getElementById("txt-import-code").value;
      var res = window.DaoState.importProgressCode(raw);
      if (res.ok) {
        window.DaoAudio.playUnlock();
        ui.browseGrade = window.DaoState.get().currentGrade;
        ui.knsGrade = ui.browseGrade;
        ui.parentChartGrade = ui.browseGrade;
        showToast(res.message, "success");
        render();
      } else {
        window.DaoAudio.playWrong();
        showToast(res.error, "warn");
      }
    };

    document.getElementById("btn-reset-progress").onclick = function () {
      if (!ui.resetConfirmArmed) {
        ui.resetConfirmArmed = true;
        window.DaoAudio.playWrong();
        render();
        setTimeout(function () {
          ui.resetConfirmArmed = false;
        }, 5000);
        return;
      }
      ui.resetConfirmArmed = false;
      window.DaoState.resetProgress();
      ui.view = "welcome";
      ui.tab = "map";
      ui.mapView = "world";
      showToast("Đã đặt lại toàn bộ tiến độ.");
      render();
    };
  }

  function render() {
    Family.stop();Family.refresh();
    var main = document.getElementById("main-content");
    if (!main) return;

    renderTopBar();
    renderBottomNav();

    if (ui.view === "welcome") {
      renderWelcomeView(main);
      return;
    }
    if (ui.view === "placement") {
      renderPlacementView(main);
      return;
    }

    switch (ui.tab) {
      case "park":
        renderPark(main);
        break;
      case "personal":
        renderPersonal(main);
        break;
      case "lifeskills":
        renderLifeSkillsTab(main);
        break;
      case "pets":
        renderPetsTab(main);
        break;
      case "badges":
        renderBadgesRoadmapTab(main);
        break;
      case "parent":
        renderParentTab(main);
        main.insertAdjacentHTML("afterbegin",'<section class="family-panel"><h2>Dùng sao học tập mở màn</h2><button type="button" id="learn-switch" class="switch-btn '+(Family.enabled?'is-on':'')+'" role="switch" aria-checked="'+Family.enabled+'">'+(Family.enabled?'Đang bật':'Đang tắt')+'</button><p>Tất cả trò chơi đều mở sẵn màn đầu. Bé học bài để kiếm sao, rồi chọn màn muốn mở với giá từ 1 đến 8 sao. Chơi lại miễn phí.</p><p>Màn 2–3 mất 1 sao, 4–5 mất 2 sao, 6–10 mất 3 sao, 11–15 mất 5 sao và 16–20 mất 8 sao.</p><strong>Còn '+Family.balance()+' sao · Đã mở '+Object.keys(window.DaoState.get().openedGames||{}).length+' màn bằng sao</strong><p>Tắt để chơi mọi màn miễn phí. Bật lại vẫn giữ các màn đã mua. Sao dùng chung với cửa hàng thú cưng.</p></section>');
        main.querySelector('#learn-switch').onclick=function(){window.DaoState.toggleSetting("learnBeforePlay");render();main.querySelector('#learn-switch').focus()};
        main.insertAdjacentHTML("afterbegin",personalEntry());
        break;
      case "map":
      default:
        renderMapTab(main);
        const hero=main.querySelector('.hero-actions');
        if(hero)hero.prepend(Family.btn(15,'🔊 Nghe'));
        break;
    }
  }

  window.addEventListener('wallet',()=>renderTopBar())
  function init() {
    window.DaoState.updateStreak();
    var st = window.DaoState.get();
    if (st.profileCreated) {
      ui.view = "main";
      ui.browseGrade = st.currentGrade;
      ui.knsGrade = st.currentGrade;
      ui.parentChartGrade = st.currentGrade;
      if(personalState() && !personalState().paths.length) ui.tab="personal";
      window.DaoState.evaluateBadges();
    } else {
      ui.view = "welcome";
    }
    render();
    startStudyTimer();
  }

  window.addEventListener("dao-voice-error", function () {
    showToast("Chưa nghe được lời đọc. Con bấm loa để thử lại nhé!");
  });
  document.addEventListener("DOMContentLoaded", function () {
    if (window.DaoAudio && typeof window.DaoAudio.onSpeechStateChange === "function") {
      window.DaoAudio.onSpeechStateChange(function (speaking) {
        var pqBtn = document.getElementById("btn-pq-speak");
        if (!pqBtn) return;
        pqBtn.classList.toggle("is-speaking", Boolean(speaking));
        pqBtn.setAttribute("aria-label", speaking ? "Dừng đọc" : "Đọc câu hỏi");
        var lbl = pqBtn.querySelector(".btn-speak-label");
        if (lbl) {
          lbl.textContent = speaking ? "Dừng đọc" : "Đọc câu hỏi";
        }
      });
    }
    init();
  });
  window.DaoApp = { render: render };
})();
