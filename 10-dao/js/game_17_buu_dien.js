/* ============================================================================
 * ĐẢO 18 (GAME 17) — BƯU ĐIỆN RỪNG XANH
 * Ghép vần, chính tả Tiếng Việt (d/đ, s/x, ch/tr, l/n, c/k/q, g/gh, ng/ngh, hỏi/ngã) & giao thư (50 màn)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_TOP = 90;
  const STAGE_BOT = 635;

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[17] = 'Bưu điện rừng xanh';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[17] = 'Chạm con dấu Âm đầu, Vần, Thanh điệu rồi bấm Dập dấu & Gửi thư (Phím 1-3, Enter)';
  }

  window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
  const TITLES_17 = {
    1: 'Lá thư đầu tiên',
    2: 'Con cá gửi bạn',
    3: 'Chiếc đèn đom đóm',
    4: 'Cánh đồng lúa chín',
    5: 'Chú gà gáy sáng',
    6: 'Đám mây bồng bềnh',
    7: 'Ngõ nhỏ hoa nở',
    8: 'Chiếc nón bài thơ',
    9: 'Chiếc dù sắc màu',
    10: 'Tổ chim trên cành',
    11: 'Quyển sách của Sóc',
    12: 'Vầng trăng rằm sáng',
    13: 'Bức tranh rừng thu',
    14: 'Cái chuông gió ngân',
    15: 'Cái xô đựng nước',
    16: 'Hai lá thư sáng',
    17: 'Ngôi sao và chiếc xe',
    18: 'Cái thang và chổi rơm',
    19: 'Trống trường rộn rã',
    20: 'Chuyến thư Chặng 2',
    21: 'Cái cuốc và viên kẹo',
    22: 'Chú kiến chăm chỉ',
    23: 'Chiếc quạt nan mát',
    24: 'Ghế gỗ và gối êm',
    25: 'Củ nghệ và ngựa con',
    26: 'Con ngỗng bờ ao',
    27: 'Quả ngọt và cổng làng',
    28: 'Cây cầu bắc suối',
    29: 'Khăn ấm mùa đông',
    30: 'Bưu tá thuộc luật',
    31: 'Con thuyền vượt sóng',
    32: 'Chiếc giỏ mây tre',
    33: 'Đôi đũa tre xanh',
    34: 'Chú thỏ và ngọn lửa',
    35: 'Chiếc mũ và con sứa',
    36: 'Ngõ nhỏ và tổ chim',
    37: 'Cái cổng và bầy ngỗng',
    38: 'Bút chì và quyển sách',
    39: 'Con rùa và quả dừa',
    40: 'Chuyến thư Thanh điệu',
    41: 'Ba lá thư ban mai',
    42: 'Hành trang tới lớp',
    43: 'Rừng xanh rộn ràng',
    44: 'Quy tắc vàng ghép chữ',
    45: 'Hộp thư Sóc Nâu',
    46: 'Chính tả chuẩn mực',
    47: 'Cánh chim đưa thư',
    48: 'Bưu cục ngày hội',
    49: 'Thử thách bưu tá trưởng',
    50: 'Đại hội Bưu điện Rừng Xanh'
  };
  window.EXTRA_CATALOG_TITLES[17] = Object.assign({}, TITLES_17);

  // Bộ dấu thanh Tiếng Việt chuẩn
  const TONE_LIST = [
    { id: 'ngang', label: 'Ngang', sym: '—' },
    { id: 'sac',   label: 'Sắc',   sym: '´' },
    { id: 'huyen', label: 'Huyền', sym: '`' },
    { id: 'hoi',   label: 'Hỏi',   sym: 'ˀ' },
    { id: 'nga',   label: 'Ngã',   sym: '~' },
    { id: 'nang',  label: 'Nặng',  sym: '.' }
  ];
  const TONE_INDEX = { ngang: 0, sac: 1, huyen: 2, hoi: 3, nga: 4, nang: 5 };

  const VOWEL_TONES = {
    'a': ['a', 'á', 'à', 'ả', 'ã', 'ạ'],
    'ă': ['ă', 'ắ', 'ằ', 'ẳ', 'ẵ', 'ặ'],
    'â': ['â', 'ấ', 'ầ', 'ẩ', 'ẫ', 'ậ'],
    'e': ['e', 'é', 'è', 'ẻ', 'ẽ', 'ẹ'],
    'ê': ['ê', 'ế', 'ề', 'ể', 'ễ', 'ệ'],
    'i': ['i', 'í', 'ì', 'ỉ', 'ĩ', 'ị'],
    'o': ['o', 'ó', 'ò', 'ỏ', 'õ', 'ọ'],
    'ô': ['ô', 'ố', 'ồ', 'ổ', 'ỗ', 'ộ'],
    'ơ': ['ơ', 'ớ', 'ờ', 'ở', 'ỡ', 'ợ'],
    'u': ['u', 'ú', 'ù', 'ủ', 'ũ', 'ụ'],
    'ư': ['ư', 'ứ', 'ừ', 'ử', 'ữ', 'ự'],
    'y': ['y', 'ý', 'ỳ', 'ỷ', 'ỹ', 'ỵ']
  };

  function composeVietnameseSyllable(onset, rime, toneId) {
    const tIdx = TONE_INDEX[toneId] ?? 0;
    if (tIdx === 0) return onset + rime;

    const chars = Array.from(rime);
    const vowelIndices = [];
    for (let i = 0; i < chars.length; i++) {
      if (VOWEL_TONES[chars[i]]) vowelIndices.push(i);
    }
    if (!vowelIndices.length) return onset + rime;

    let targetIdx = vowelIndices[0];
    const priorityChars = ['ê', 'ơ', 'ô', 'ă', 'â'];
    let foundPriority = -1;
    for (const pc of priorityChars) {
      const idx = chars.indexOf(pc);
      if (idx >= 0) { foundPriority = idx; break; }
    }
    if (foundPriority >= 0) {
      targetIdx = foundPriority;
    } else if (vowelIndices.length >= 2) {
      const hasCoda = vowelIndices[vowelIndices.length - 1] < chars.length - 1;
      const pair = chars[vowelIndices[0]] + chars[vowelIndices[1]];
      if (hasCoda || pair === 'oa' || pair === 'oe' || pair === 'uy') {
        targetIdx = vowelIndices[1];
      } else {
        targetIdx = vowelIndices[0];
      }
    }

    const baseV = chars[targetIdx];
    chars[targetIdx] = VOWEL_TONES[baseV][tIdx];
    return onset + chars.join('');
  }

  // Kiểm tra luật chính tả cơ bản c/k/q, g/gh, ng/ngh và âm cuối tắc
  function checkSpellingRule(onset, rime, toneId) {
    const frontVowels = ['e', 'ê', 'i', 'iê', 'yê', 'eo', 'êu', 'em', 'ên', 'ênh', 'im', 'in', 'inh', 'iên', 'iêm', 'iêp', 'iêt'];
    const isFront = frontVowels.some((fv) => rime === fv || rime.startsWith('e') || rime.startsWith('ê') || rime.startsWith('i'));
    if (onset === 'c' && isFront) {
      return { ok: false, gag: 'rule_ck', msg: 'Chữ "c" không đứng trước e, ê, i! Hãy đổi sang "k" nhé!' };
    }
    if (onset === 'k' && !isFront) {
      return { ok: false, gag: 'rule_ck', msg: 'Chữ "k" chỉ đi với e, ê, i! Hãy dùng "c" hoặc "q"!' };
    }
    if (onset === 'g' && isFront) {
      return { ok: false, gag: 'rule_ggh', msg: 'Trước e, ê, i phải dùng "gh" ghép nhé!' };
    }
    if (onset === 'gh' && !isFront) {
      return { ok: false, gag: 'rule_ggh', msg: '"gh" chỉ đi với e, ê, i thôi! Đổi về "g" đơn nhé!' };
    }
    if (onset === 'ng' && isFront) {
      return { ok: false, gag: 'rule_ngngh', msg: 'Trước e, ê, i phải dùng "ngh" có chữ h nhé!' };
    }
    if (onset === 'ngh' && !isFront) {
      return { ok: false, gag: 'rule_ngngh', msg: '"ngh" chỉ đi với e, ê, i! Đổi về "ng" đơn nhé!' };
    }
    const stopCoda = /(c|ch|p|t)$/.test(rime);
    if (stopCoda && toneId !== 'sac' && toneId !== 'nang') {
      return { ok: false, gag: 'rule_tone', msg: 'Vần kết thúc bằng c, ch, p, t chỉ dùng dấu Sắc hoặc Nặng!' };
    }
    return { ok: true };
  }

  // Kho 36+ từ vựng giàu tranh minh họa & cặp chính tả tiểu học
  const MAIL_BANK = {
    ca:     { word: 'cá',     onset: 'c',  rime: 'a',    tone: 'sac',   art: 'ca',     recipient: 'Rái Cá Con',    clue: 'Bạn nhỏ sống dưới nước, bơi lội bằng vây: Con ... vàng',
              onsets: ['c', 'k'], rimes: ['a', 'o'], tones: ['sac', 'huyen'],
              wrongGags: { 'cà': ['tomato', 'Ối! "cà" là quả cà chua mất rồi, không biết bơi đâu!'], 'cả': ['fish_big', '"cả" không phải tên bạn cá vàng!'] } },
    ga:     { word: 'gà',     onset: 'g',  rime: 'a',    tone: 'huyen', art: 'ga',     recipient: 'Bác Gấu Nâu',    clue: 'Chú ... trống gáy ò ó o mỗi sớm mai',
              onsets: ['g', 'd', 'gh'], rimes: ['a', 'an'], tones: ['huyen', 'sac'],
              wrongGags: { 'dà': ['sleepy', '"dà" không phải gà trống! Chữ "g" mới đúng nhé!'], 'gá': ['owl', 'Gà trống có dấu Huyền (gà), không phải dấu Sắc!'] } },
    den:    { word: 'đèn',    onset: 'đ',  rime: 'en',   tone: 'huyen', art: 'den',    recipient: 'Chú Đom Đóm',   clue: 'Chiếc ... lồng tỏa ánh sáng ấm áp ban đêm',
              onsets: ['d', 'đ'], rimes: ['en', 'em'], tones: ['huyen', 'sac'],
              wrongGags: { 'dèn': ['dark_bulb', 'Chữ "d" không sáng lên được! Phải là chữ "đ" (đèn)!'], 'đến': ['clock', '"đến" là đi tới nơi, chưa phải chiếc đèn đâu!'] } },
    lua:    { word: 'lúa',    onset: 'l',  rime: 'ua',   tone: 'sac',   art: 'lua',    recipient: 'Cô Chim Sẻ',    clue: 'Bông ... chín vàng trên cánh đồng quê',
              onsets: ['l', 'n'], rimes: ['ua', 'u'], tones: ['sac', 'nga'],
              wrongGags: { 'núa': ['noodle', 'Nhầm l/n thành "núa" rồi! Dùng chữ "l" (lúa) nhé!'], 'lũa': ['wood', '"lũa" là gỗ lũa, bông lúa dùng dấu Sắc!'] } },
    may:    { word: 'mây',    onset: 'm',  rime: 'ây',   tone: 'ngang', art: 'may',    recipient: 'Bé Thỏ Trắng',  clue: 'Đám ... trắng bồng bềnh trôi trên bầu trời',
              onsets: ['m', 'n'], rimes: ['ây', 'ay'], tones: ['ngang', 'sac'],
              wrongGags: { 'may': ['needle', 'Ối! "may" là may vá kim chỉ! Đám mây dùng vần "ây"!'], 'mấy': ['question', '"mấy" là câu hỏi số lượng, bỏ dấu Sắc đi nhé!'] } },
    ngo:    { word: 'ngõ',    onset: 'ng', rime: 'o',    tone: 'nga',   art: 'ngo',    recipient: 'Bà Nhím Xù',    clue: 'Con ... nhỏ trồng đầy hoa dẫn vào nhà',
              onsets: ['ng', 'ngh'], rimes: ['o', 'ô'], tones: ['hoi', 'nga'],
              wrongGags: { 'ngỏ': ['door', '"ngỏ" là mở hé cửa! Con ngõ dùng dấu Ngã (~)!'] } },
    non:    { word: 'nón',    onset: 'n',  rime: 'on',   tone: 'sac',   art: 'non',    recipient: 'Chị Mèo Mướp',  clue: 'Chiếc ... lá che nắng che mưa trên đầu',
              onsets: ['l', 'n'], rimes: ['on', 'ong'], tones: ['sac', 'huyen'],
              wrongGags: { 'lón': ['hat_spin', 'Nhầm n/l thành "lón" rồi! Nón lá viết bằng "n"!'], 'nóng': ['sun', '"nóng" là trời nắng, không phải cái nón!'] } },
    du:     { word: 'dù',     onset: 'd',  rime: 'u',    tone: 'huyen', art: 'du',     recipient: 'Bạn Khỉ Con',   clue: 'Chiếc ... cầu vồng che mưa khi đi học',
              onsets: ['d', 'đ'], rimes: ['u', 'ua'], tones: ['huyen', 'hoi'],
              wrongGags: { 'đù': ['sleepy', 'Nhầm d/đ mất rồi! Chiếc dù viết bằng "d" không gạch!'], 'dủ': ['question', 'Chiếc dù mang dấu Huyền (dù), không phải dấu Hỏi!'] } },
    to:     { word: 'tổ',     onset: 't',  rime: 'ô',    tone: 'hoi',   art: 'to',     recipient: 'Chim Chích Chòe', clue: 'Chiếc ... chim ấm áp trên cành cây cao',
              onsets: ['t', 'tr'], rimes: ['o', 'ô'], tones: ['hoi', 'nga'],
              wrongGags: { 'tỏ': ['lamp', '"tỏ" là sáng rõ! Tổ chim có chữ "ô" và dấu Hỏi (tổ)!'], 'tỗ': ['bowl', 'Tổ chim dùng dấu Hỏi (tổ), không phải dấu Ngã!'] } },
    da:     { word: 'đá',     onset: 'đ',  rime: 'a',    tone: 'sac',   art: 'da',     recipient: 'Cụ Rùa Già',    clue: 'Hòn ... cuội tròn nằm bên bờ suối mát',
              onsets: ['d', 'đ'], rimes: ['a', 'an'], tones: ['ngang', 'sac'],
              wrongGags: { 'dá': ['skin', 'Nhầm d/đ rồi! Hòn đá phải dùng "đ" có gạch ngang!'], 'đa': ['tree', 'Cây đa không có dấu Sắc, hòn đá có dấu Sắc!'] } },
    sach:   { word: 'sách',   onset: 's',  rime: 'ach',  tone: 'sac',   art: 'sach',   recipient: 'Bạn Sóc Nâu',   clue: 'Quyển ... hay mở ra bao điều kỳ diệu',
              onsets: ['s', 'x'], rimes: ['ach', 'at'], tones: ['sac', 'nang'],
              wrongGags: { 'xách': ['bag', 'Ối! "xách" là xách giỏ đi chợ! Quyển sách dùng "s"!'], 'sạch': ['soap', '"sạch" là sạch sẽ! Quyển sách mang dấu Sắc!'] } },
    trang:  { word: 'trăng',  onset: 'tr', rime: 'ăng',  tone: 'ngang', art: 'trang',  recipient: 'Chú Cuội',      clue: 'Vầng ... sáng tỏa ánh vàng đêm rằm',
              onsets: ['ch', 'tr'], rimes: ['ăng', 'ăn'], tones: ['ngang', 'sac'],
              wrongGags: { 'chăng': ['web', 'Nhầm tr/ch thành "chăng" rồi! Mặt trăng viết "tr"!'], 'trắng': ['snow', '"trắng" là màu trắng! Vầng trăng không có dấu Sắc!'] } },
    tranh:  { word: 'tranh',  onset: 'tr', rime: 'anh',  tone: 'ngang', art: 'tranh',  recipient: 'Họa Sĩ Tắc Kè', clue: 'Bức ... phong cảnh núi rừng rực rỡ sắc màu',
              onsets: ['ch', 'tr'], rimes: ['anh', 'ăn'], tones: ['ngang', 'sac'],
              wrongGags: { 'chanh': ['lemon', 'Á! "chanh" là quả chanh chua loét! Bức tranh viết "tr"!'] } },
    chuong: { word: 'chuông', onset: 'ch', rime: 'uông', tone: 'ngang', art: 'chuong', recipient: 'Thầy Cú Mèo',   clue: 'Cái ... đồng ngân vang leng keng trước cửa',
              onsets: ['ch', 'tr'], rimes: ['uông', 'uôn'], tones: ['ngang', 'huyen'],
              wrongGags: { 'truông': ['hill', 'Cái chuông viết bằng "ch", không phải "tr"!'], 'chuồn': ['dragonfly', 'Cái chuông có âm cuối "ng" (uông)!'] } },
    xo:     { word: 'xô',     onset: 'x',  rime: 'ô',    tone: 'ngang', art: 'xo',     recipient: 'Bác Voi Con',   clue: 'Cái ... nhựa xanh dùng để múc nước tưới cây',
              onsets: ['s', 'x'], rimes: ['o', 'ô'], tones: ['ngang', 'sac'],
              wrongGags: { 'sô': ['shell', 'Cái xô viết bằng "x" nhé!'], 'xố': ['ticket', 'Cái xô không có dấu Sắc!'] } },
    sao:    { word: 'sao',    onset: 's',  rime: 'ao',   tone: 'ngang', art: 'sao',    recipient: 'Bé Cáo Đỏ',     clue: 'Ngôi ... vàng lấp lánh trên bầu trời đêm',
              onsets: ['s', 'x'], rimes: ['ao', 'au'], tones: ['ngang', 'huyen'],
              wrongGags: { 'xao': ['waves', '"xao" như xôn xao! Ngôi sao viết bằng "s"!'], 'sào': ['pole', '"sào" là cây sào dài! Ngôi sao thanh Ngang!'] } },
    xe:     { word: 'xe',     onset: 'x',  rime: 'e',    tone: 'ngang', art: 'xe',     recipient: 'Chú Chó Mực',   clue: 'Chiếc ... đạp nhỏ xinh lăn bánh tới trường',
              onsets: ['s', 'x'], rimes: ['e', 'ê'], tones: ['ngang', 'hoi'],
              wrongGags: { 'se': ['sparrow', '"se" là chim sẻ/se chỉ! Chiếc xe viết bằng "x"!'], 'xẻ': ['saw', '"xẻ" là xẻ gỗ!'] } },
    thang:  { word: 'thang',  onset: 'th', rime: 'ang',  tone: 'ngang', art: 'thang',  recipient: 'Anh Gấu Trúc',  clue: 'Cái ... gỗ có nhiều bậc để leo lên cao',
              onsets: ['th', 't'], rimes: ['ang', 'an'], tones: ['ngang', 'huyen'],
              wrongGags: { 'than': ['coal', 'Ối! "than" là cục than đen nhẻm! Cái thang có vần "ang"!'] } },
    choi:   { word: 'chổi',   onset: 'ch', rime: 'ôi',   tone: 'hoi',   art: 'choi',   recipient: 'Cô Mèo Tam Thể', clue: 'Cái ... rơm quét sạch lá khô sân trường',
              onsets: ['ch', 'tr'], rimes: ['ôi', 'oi'], tones: ['hoi', 'nga'],
              wrongGags: { 'trổi': ['music', 'Cái chổi viết bằng "ch" nhé!'], 'chỗi': ['music', 'Cái chổi dùng dấu Hỏi (chổi), không phải Ngã!'] } },
    trong:  { word: 'trống',  onset: 'tr', rime: 'ông',  tone: 'sac',   art: 'trong',  recipient: 'Trường Tiểu Học', clue: 'Cái ... trường vang tiếng tùng tùng tùng',
              onsets: ['ch', 'tr'], rimes: ['ông', 'ong'], tones: ['sac', 'huyen'],
              wrongGags: { 'chống': ['stick', 'Cái trống trường viết bằng "tr", không phải "ch"!'], 'tròng': ['circle', 'Cái trống có vần "ông" và dấu Sắc!'] } },
    cuoc:   { word: 'cuốc',   onset: 'c',  rime: 'uôc',  tone: 'sac',   art: 'cuoc',   recipient: 'Bác Nông Dân',  clue: 'Cái ... sắt dùng để cuốc đất trồng rau',
              onsets: ['c', 'k', 'q'], rimes: ['uôc', 'uôt'], tones: ['sac', 'nang'],
              wrongGags: { 'kuốc': ['rule_ck', 'Trước "u" dùng "c", không dùng "k"!'], 'cuộc': ['race', 'Cái cuốc dùng dấu Sắc (cuốc), không phải Nặng!'] } },
    keo:    { word: 'kẹo',    onset: 'k',  rime: 'eo',   tone: 'nang',  art: 'keo',    recipient: 'Bé Cừu Bông',   clue: 'Viên ... ngọt lịm bọc giấy màu xinh xắn',
              onsets: ['c', 'k', 'q'], rimes: ['eo', 'ao'], tones: ['sac', 'nang'],
              wrongGags: { 'kéo': ['scissors', '"kéo" là cái kéo cắt giấy! Viên kẹo mang dấu Nặng!'] } },
    kien:   { word: 'kiến',   onset: 'k',  rime: 'iên',  tone: 'sac',   art: 'kien',   recipient: 'Bạn Kiến Tím',  clue: 'Chú ... nhỏ chăm chỉ tha mồi về tổ',
              onsets: ['c', 'k', 'q'], rimes: ['iên', 'iêng'], tones: ['sac', 'huyen'],
              wrongGags: { 'kiếng': ['mirror', 'Chú kiến có vần "iên" kết thúc bằng "n"!'] } },
    quat:   { word: 'quạt',   onset: 'qu', rime: 'at',   tone: 'nang',  art: 'quat',   recipient: 'Cô Hươu Cao Cổ', clue: 'Chiếc ... giấy phe phẩy làn gió mát rượi',
              onsets: ['c', 'k', 'qu'], rimes: ['at', 'ac'], tones: ['sac', 'nang'],
              wrongGags: { 'quát': ['shout', '"quát" là quát to! Chiếc quạt mang dấu Nặng!'] } },
    ghe:    { word: 'ghế',    onset: 'gh', rime: 'ê',    tone: 'sac',   art: 'ghe',    recipient: 'Bác Thợ Mộc',   clue: 'Chiếc ... gỗ bốn chân để ngồi học bài',
              onsets: ['g', 'gh'], rimes: ['e', 'ê'], tones: ['sac', 'huyen'],
              wrongGags: { 'ghé': ['visit', 'Chiếc ghế dùng vần "ê" có mũ (ghế)!'] } },
    goi:    { word: 'gối',    onset: 'g',  rime: 'ôi',   tone: 'sac',   art: 'goi',    recipient: 'Bé Mèo Lười',   clue: 'Chiếc ... bông mềm mại êm ái khi ngủ',
              onsets: ['g', 'gh'], rimes: ['ôi', 'oi'], tones: ['sac', 'hoi'],
              wrongGags: { 'gỏi': ['salad', '"gỏi" là món ăn! Chiếc gối ngủ dùng dấu Sắc!'] } },
    nghe:   { word: 'nghệ',   onset: 'ngh', rime: 'ê',   tone: 'nang',  art: 'nghe',   recipient: 'Cô Dược Sĩ',    clue: 'Củ ... vàng tươi thơm nồng trong vườn thuốc',
              onsets: ['ng', 'ngh'], rimes: ['e', 'ê'], tones: ['nang', 'sac'],
              wrongGags: { 'nghẹ': ['choke', 'Củ nghệ viết bằng vần "ê" có mũ nhé!'] } },
    ngua:   { word: 'ngựa',   onset: 'ng', rime: 'ưa',   tone: 'nang',  art: 'ngua',   recipient: 'Chàng Cao Bồi', clue: 'Chú ... con phi nước đại trên thảo nguyên',
              onsets: ['ng', 'ngh'], rimes: ['ưa', 'ua'], tones: ['nang', 'hoi'],
              wrongGags: { 'ngửa': ['upward', '"ngửa" là ngửa mặt! Chú ngựa dùng dấu Nặng!'] } },
    ngong:  { word: 'ngỗng',  onset: 'ng', rime: 'ông',  tone: 'nga',   art: 'ngong',  recipient: 'Bác Nông Trại', clue: 'Con ... trắng cổ cao kêu cạp cạp bên ao',
              onsets: ['ng', 'ngh'], rimes: ['ông', 'ong'], tones: ['hoi', 'nga'],
              wrongGags: { 'ngổng': ['look_up', 'Con ngỗng mang dấu Ngã (~), không phải dấu Hỏi!'] } },
    qua:    { word: 'quả',    onset: 'qu', rime: 'a',    tone: 'hoi',   art: 'qua',    recipient: 'Bạn Khỉ Nâu',   clue: 'Trái ... táo đỏ mọng ngọt lành trên cây',
              onsets: ['c', 'k', 'qu'], rimes: ['a', 'an'], tones: ['hoi', 'nga'],
              wrongGags: { 'cả': ['fish_big', 'Quả táo bắt đầu bằng "qu" nhé!'], 'quã': ['crow', 'Quả táo dùng dấu Hỏi (quả), không phải dấu Ngã!'] } },
    cong:   { word: 'cổng',   onset: 'c',  rime: 'ông',  tone: 'hoi',   art: 'cong',   recipient: 'Làng Rừng Xanh', clue: 'Cái ... làng mái ngói đỏ chào đón khách quý',
              onsets: ['c', 'k', 'qu'], rimes: ['ông', 'ong'], tones: ['hoi', 'nga'],
              wrongGags: { 'cỏng': ['bend', 'Cái cổng có vần "ông" có mũ (cổng)!'], 'cỗng': ['bend', 'Cái cổng dùng dấu Hỏi (cổng), không phải dấu Ngã!'] } },
    cau:    { word: 'cầu',    onset: 'c',  rime: 'âu',   tone: 'huyen', art: 'cau',    recipient: 'Chú Hải Ly',    clue: 'Cây ... gỗ cong cong bắc qua dòng suối',
              onsets: ['c', 'k'], rimes: ['âu', 'au'], tones: ['huyen', 'hoi'],
              wrongGags: { 'càu': ['frown', 'Cây cầu dùng vần "âu" có mũ!'], 'cẩu': ['dog', '"cẩu" là xe cẩu! Cây cầu dùng dấu Huyền!'] } },
    khan:   { word: 'khăn',   onset: 'kh', rime: 'ăn',   tone: 'ngang', art: 'khan',   recipient: 'Em Đội Viên',   clue: 'Chiếc ... quàng đỏ thắm tung bay trong gió',
              onsets: ['kh', 'k'], rimes: ['ăn', 'ăng'], tones: ['ngang', 'sac'],
              wrongGags: { 'khăng': ['stubborn', 'Chiếc khăn kết thúc bằng chữ "n" (ăn)!'] } },
    thuyen: { word: 'thuyền', onset: 'th', rime: 'uyên', tone: 'huyen', art: 'thuyen', recipient: 'Thuyền Trưởng', clue: 'Con ... buồm no gió lướt trên mặt biển xanh',
              onsets: ['th', 't'], rimes: ['uyên', 'iên'], tones: ['huyen', 'nga'],
              wrongGags: { 'thuyễn': ['boat_spin', 'Ối! Dấu Ngã làm thuyền quay mòng mòng! Thuyền mang dấu Huyền!'] } },
    gio:    { word: 'giỏ',    onset: 'gi', rime: 'o',    tone: 'hoi',   art: 'gio',    recipient: 'Cô Mây Trắng',  clue: 'Chiếc ... tre đan đựng đầy hoa quả tươi',
              onsets: ['gi', 'd', 'r'], rimes: ['o', 'ô'], tones: ['hoi', 'nga'],
              wrongGags: { 'dỏ': ['drop', 'Chiếc giỏ đựng đồ viết bằng "gi"!'], 'rỏ': ['drop', '"rỏ" là nước rỏ giọt! Chiếc giỏ dùng "gi"!'], 'giỗ': ['feast', 'Chiếc giỏ dùng dấu Hỏi (giỏ), không phải dấu Ngã!'] } },
    dua:    { word: 'đũa',    onset: 'đ',  rime: 'ua',   tone: 'nga',   art: 'dua',    recipient: 'Bếp Trưởng Cú', clue: 'Đôi ... tre thẳng tắp đặt bên bát cơm thơm',
              onsets: ['d', 'đ'], rimes: ['ua', 'uô'], tones: ['hoi', 'nga'],
              wrongGags: { 'dũa': ['file', '"dũa" là cái giũa móng! Đôi đũa viết "đ"!'], 'đủa': ['chop_broken', 'Đôi đũa dùng dấu Ngã (đũa), không phải dấu Hỏi!'] } },
    tho:    { word: 'thỏ',    onset: 'th', rime: 'o',    tone: 'hoi',   art: 'tho',    recipient: 'Vườn Cà Rốt',   clue: 'Chú ... trắng tai dài thích ăn củ cà rốt',
              onsets: ['th', 't'], rimes: ['o', 'ô'], tones: ['hoi', 'nga'],
              wrongGags: { 'thỗ': ['rabbit_spin', 'Chú thỏ dùng dấu Hỏi (thỏ), không phải dấu Ngã!'] } },
    lua_f:  { word: 'lửa',    onset: 'l',  rime: 'ưa',   tone: 'hoi',   art: 'lua_f',  recipient: 'Trại Hè Rừng',  clue: 'Ngọn ... trại bập bùng sưởi ấm đêm khuya',
              onsets: ['l', 'n'], rimes: ['ưa', 'ua'], tones: ['hoi', 'nga'],
              wrongGags: { 'nửa': ['half', '"nửa" là một nửa! Ngọn lửa viết bằng "l"!'], 'lữa': ['fire_spin', 'Ngọn lửa dùng dấu Hỏi (lửa), không phải dấu Ngã!'] } },
    mu:     { word: 'mũ',     onset: 'm',  rime: 'u',    tone: 'nga',   art: 'mu',     recipient: 'Cậu Bé Tí Hon', clue: 'Chiếc ... vành rộng đội đầu đi dạo nắng',
              onsets: ['m', 'n'], rimes: ['u', 'ư'], tones: ['hoi', 'nga'],
              wrongGags: { 'mủ': ['sap', '"mủ" là nhựa cây! Chiếc mũ dùng dấu Ngã (~)!'] } },
    sua:    { word: 'sứa',    onset: 's',  rime: 'ưa',   tone: 'sac',   art: 'sua',    recipient: 'Vịnh San Hô',   clue: 'Con ... biển hồng trong suốt bơi dập dềnh',
              onsets: ['s', 'x'], rimes: ['ưa', 'ua'], tones: ['sac', 'nga'],
              wrongGags: { 'xứa': ['jelly', 'Con sứa biển viết bằng "s"!'], 'sữa': ['milk', '"sữa" là ly sữa uống! Con sứa mang dấu Sắc!'] } },
    but:    { word: 'bút',    onset: 'b',  rime: 'ut',   tone: 'sac',   art: 'but',    recipient: 'Lớp Học Vui',   clue: 'Cây ... chì vàng giúp em viết chữ đẹp',
              onsets: ['b', 'p'], rimes: ['ut', 'uc'], tones: ['sac', 'nang'],
              wrongGags: { 'bụt': ['buddha', '"bụt" là ông Bụt! Cây bút chì mang dấu Sắc!'] } },
    rua:    { word: 'rùa',    onset: 'r',  rime: 'ua',   tone: 'huyen', art: 'rua',    recipient: 'Hồ Hoàn Kiếm',  clue: 'Chú ... con mai xanh bò chậm rãi bên hồ',
              onsets: ['r', 'd', 'gi'], rimes: ['ua', 'ưa'], tones: ['huyen', 'hoi'],
              wrongGags: { 'dùa': ['turtle_spin', 'Chú rùa viết bằng chữ "r" nhé!'], 'rủa': ['turtle_spin', 'Chú rùa dùng dấu Huyền (rùa)!'] } },
    duac:   { word: 'dừa',    onset: 'd',  rime: 'ưa',   tone: 'huyen', art: 'duac',   recipient: 'Bãi Biển Xanh', clue: 'Quả ... xiêm xanh mát giải khát mùa hè',
              onsets: ['d', 'đ'], rimes: ['ưa', 'ua'], tones: ['huyen', 'sac'],
              wrongGags: { 'đừa': ['coconut_bad', 'Quả dừa viết bằng chữ "d" không gạch!'] } },
    hoa:    { word: 'hoa',    onset: 'h',  rime: 'oa',   tone: 'ngang', art: 'hoa',    recipient: 'Chị Ong Nâu',   clue: 'Bông ... hồng tỏa hương thơm ngát khu vườn',
              onsets: ['h', 'kh'], rimes: ['oa', 'ao'], tones: ['ngang', 'hoi'],
              wrongGags: { 'hao': ['empty', '"hao" là hao hụt! Bông hoa có vần "oa"!'], 'hỏa': ['fire_spin', '"hỏa" là lửa! Bông hoa là thanh Ngang!'] } },
    nam:    { word: 'nấm',    onset: 'n',  rime: 'âm',   tone: 'sac',   art: 'nam',    recipient: 'Chú Nhím Nhỏ',  clue: 'Cây ... rừng mũ đỏ chấm trắng mọc sau mưa',
              onsets: ['l', 'n'], rimes: ['âm', 'ăm'], tones: ['sac', 'huyen'],
              wrongGags: { 'lấm': ['mud', '"lấm" là lấm lem! Cây nấm viết bằng "n"!'], 'năm': ['five', '"năm" là số 5! Cây nấm có "â" và dấu Sắc!'] } },
    song:   { word: 'sông',   onset: 's',  rime: 'ông',  tone: 'ngang', art: 'song',   recipient: 'Đảo Rái Cá',    clue: 'Dòng ... hiền hòa uốn lượn quanh làng quê',
              onsets: ['s', 'x'], rimes: ['ông', 'ong'], tones: ['ngang', 'sac'],
              wrongGags: { 'xông': ['smoke', 'Dòng sông viết bằng chữ "s" nhé!'], 'sống': ['waves', '"sống" (hay sóng) không phải dòng sông thanh Ngang!'] } }
  };

  // Xây dựng 50 vòng qua 5 chặng, độ dài danh sách thư mỗi vòng 1 -> 2 -> 3
  const LEVEL_PLAN = [
    // Chặng 1 (1..10): Làm quen 1 lá thư — thanh điệu cơ bản, d/đ, l/n
    { keys: ['ca'], focus: 'Thanh sắc / huyền' },
    { keys: ['ga'], focus: 'Âm đầu g / d và thanh huyền' },
    { keys: ['den'], focus: 'Phân biệt d / đ' },
    { keys: ['lua'], focus: 'Phân biệt l / n' },
    { keys: ['may'], focus: 'Phân biệt vần ay / ây' },
    { keys: ['ngo'], focus: 'Thanh hỏi / ngã' },
    { keys: ['non'], focus: 'Phân biệt l / n và vần on / ong' },
    { keys: ['du'], focus: 'Phân biệt d / đ' },
    { keys: ['to'], focus: 'Thanh hỏi / ngã với ô' },
    { keys: ['da'], focus: 'Phân biệt d / đ và thanh sắc' },

    // Chặng 2 (11..20): s/x, ch/tr — nửa sau ghép 2 lá thư
    { keys: ['sach'], focus: 'Phân biệt s / x và dấu sắc / nặng' },
    { keys: ['trang'], focus: 'Phân biệt ch / tr và vần ăng' },
    { keys: ['tranh'], focus: 'Phân biệt ch / tr' },
    { keys: ['chuong'], focus: 'Phân biệt ch / tr và vần uông' },
    { keys: ['xo'], focus: 'Phân biệt s / x và o / ô' },
    { keys: ['sao', 'xe'], focus: 'Phân biệt s / x (2 lá thư)' },
    { keys: ['thang', 'choi'], focus: 'Vần ang / an & ch / tr (2 lá thư)' },
    { keys: ['trong', 'sach'], focus: 'Chính tả tr / ch và s / x (2 lá thư)' },
    { keys: ['tranh', 'chuong'], focus: 'Luyện tr / ch (2 lá thư)' },
    { keys: ['den', 'lua'], focus: 'Tổng hợp d / đ và l / n (2 lá thư)' },

    // Chặng 3 (21..30): Quy tắc vàng c/k/q, g/gh, ng/ngh (2 lá thư/vòng)
    { keys: ['cuoc', 'keo'], focus: 'Quy tắc c / k trước u và e' },
    { keys: ['kien', 'quat'], focus: 'Quy tắc k / q và vần iên / at' },
    { keys: ['ghe', 'goi'], focus: 'Quy tắc g / gh trước ê và ô' },
    { keys: ['nghe', 'ngua'], focus: 'Quy tắc ng / ngh trước ê và ư' },
    { keys: ['ngong', 'qua'], focus: 'Phân biệt ng / ngh và q / c' },
    { keys: ['cong', 'cau'], focus: 'Vần ông / ong & âu / au' },
    { keys: ['khan', 'keo'], focus: 'Vần ăn / ăng & k / c' },
    { keys: ['ghe', 'nghe'], focus: 'Cặp đôi gh / g và ngh / ng' },
    { keys: ['cuoc', 'quat'], focus: 'Cặp đôi c / qu và dấu sắc / nặng' },
    { keys: ['kien', 'goi'], focus: 'Tổng hợp k / c / g (2 lá thư)' },

    // Chặng 4 (31..40): Thanh Hỏi / Ngã & Vần khó (2 lá thư/vòng)
    { keys: ['thuyen', 'gio'], focus: 'Vần uyên & gi / d / r' },
    { keys: ['dua', 'tho'], focus: 'Phân biệt d / đ & hỏi / ngã' },
    { keys: ['lua_f', 'mu'], focus: 'Phân biệt l / n & hỏi / ngã' },
    { keys: ['sua', 'ngong'], focus: 'Phân biệt s / x & hỏi / ngã' },
    { keys: ['but', 'sach'], focus: 'Âm cuối t / ch với dấu sắc / nặng' },
    { keys: ['ngo', 'to'], focus: 'Thanh hỏi / ngã chuẩn xác' },
    { keys: ['rua', 'duac'], focus: 'Phân biệt r / d / gi và vần ua / ưa' },
    { keys: ['hoa', 'nam'], focus: 'Vần oa / ao & l / n với âm / ăm' },
    { keys: ['song', 'thuyen'], focus: 'Phân biệt s / x & vần uyên' },
    { keys: ['dua', 'choi'], focus: 'Tổng hợp hỏi / ngã (2 lá thư)' },

    // Chặng 5 (41..50): Tổng hợp 3 lá thư liên tiếp trong 1 vòng!
    { keys: ['ca', 'den', 'lua'], focus: 'Tổng hợp cơ bản 3 lá thư' },
    { keys: ['sach', 'trang', 'chuong'], focus: 'Tổng hợp s/x & tr/ch 3 lá thư' },
    { keys: ['keo', 'ghe', 'nghe'], focus: 'Quy tắc k / gh / ngh 3 lá thư' },
    { keys: ['cuoc', 'kien', 'quat'], focus: 'Quy tắc c / k / qu 3 lá thư' },
    { keys: ['dua', 'ngong', 'gio'], focus: 'Phân biệt hỏi / ngã & gi/d 3 lá thư' },
    { keys: ['thuyen', 'sua', 'hoa'], focus: 'Vần khó & s/x 3 lá thư' },
    { keys: ['nam', 'song', 'trong'], focus: 'Luyện n/l, s/x, tr/ch 3 lá thư' },
    { keys: ['tho', 'lua_f', 'mu'], focus: 'Luyện thanh hỏi / ngã 3 lá thư' },
    { keys: ['rua', 'duac', 'cau'], focus: 'Luyện r/d và vần khó 3 lá thư' },
    { keys: ['nghe', 'thuyen', 'sach'], focus: 'Thử thách Bưu tá Trưởng 3 lá thư' }
  ];

  function generateLevels17() {
    return LEVEL_PLAN.map((plan, idx) => {
      const num = idx + 1;
      const stage = Math.ceil(num / 10);
      const code = 'G17_L' + String(num).padStart(2, '0');
      const title = TITLES_17[num] || ('Bưu điện ' + num);
      const letters = plan.keys.map((k) => {
        const item = MAIL_BANK[k];
        return {
          key: k,
          word: item.word,
          onset: item.onset,
          rime: item.rime,
          tone: item.tone,
          art: item.art,
          recipient: item.recipient,
          clue: item.clue,
          onsets: item.onsets.slice(),
          rimes: item.rimes.slice(),
          tones: item.tones.slice(),
          wrongGags: item.wrongGags || {}
        };
      });
      const wordSummary = letters.map((l) => `"${l.word}"`).join(', ');
      return {
        code,
        num,
        stage,
        isSafeIntro: num === 1,
        origin: 'new',
        title,
        goal: `Đóng dấu chính tả đúng ${letters.length} lá thư (${plan.focus})`,
        hint: defaultHints[17],
        skillTag: 'G17_S' + stage + '_SPELLING',
        skillLabel: plan.focus,
        winRule: `Dập dấu đúng cả ${letters.length} lá thư (${wordSummary}) trước khi hết 3 tim`,
        bonusRule: 'Đạt 3 sao khi không dập nhầm con dấu sai nào',
        seed: 17000 + num,
        config: { letters, focus: plan.focus }
      };
    });
  }

  window.LEVELS_17 = generateLevels17();

  function playTone(freq, dur = 0.12, type = 'sine', vol = 0.09) {
    try {
      if (window.DaoSound && window.DaoSound.getMuted && window.DaoSound.getMuted()) return;
      let ac = window.DaoSound && window.DaoSound.getContext ? window.DaoSound.getContext() : null;
      if (!ac && typeof BaySound !== 'undefined' && BaySound.wakeContext) {
        ac = BaySound.wakeContext(null);
      }
      if (!ac || ac.state !== 'running') return;
      const sfxGainScale = window.DaoSound && window.DaoSound.getSettings ? window.DaoSound.getSettings().sfxVol : 0.65;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(Math.max(0.001, vol * sfxGainScale), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function playStampOkFx() {
    playTone(523.25, 0.09, 'triangle', 0.11);
    setTimeout(() => playTone(659.25, 0.09, 'triangle', 0.1), 70);
    setTimeout(() => playTone(783.99, 0.14, 'sine', 0.1), 140);
  }
  function playStampBadFx() {
    playTone(240, 0.12, 'sawtooth', 0.08);
    setTimeout(() => playTone(185, 0.16, 'sawtooth', 0.08), 85);
  }

  // Vẽ tranh minh họa trực tiếp bằng Canvas cho từng từ mục tiêu & hoạt cảnh nghĩa sai
  function drawMailArt(art, cx, cy, t, scale = 1) {
    at(cx, cy, scale);
    switch (art) {
      case 'ca': {
        const wag = sin(t * 7) * 5;
        oval(0, 0, 34, 20, '#fb923c', '#9a3412', 2.5);
        c.fillStyle = '#f97316'; c.strokeStyle = '#9a3412'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-30, 0); c.lineTo(-48, -15 + wag); c.lineTo(-48, 15 + wag); c.closePath(); c.fill(); c.stroke();
        oval(16, -5, 5, 5, '#ffffff', '#0f172a', 1.5);
        oval(17, -5, 2.2, 2.2, '#0f172a');
        oval(-3, -18, 10, 6, '#fdba74', '#9a3412', 1.8);
        break;
      }
      case 'ga': {
        oval(-2, 10, 26, 20, '#fef3c7', '#92400e', 2.5);
        oval(14, -10, 14, 14, '#fef3c7', '#92400e', 2.5);
        // Mào đỏ
        oval(10, -24, 6, 7, '#ef4444', '#991b1b', 1.5);
        oval(17, -23, 5, 6, '#ef4444', '#991b1b', 1.5);
        // Mỏ vàng
        c.fillStyle = '#f59e0b'; c.beginPath(); c.moveTo(26, -12); c.lineTo(38, -8); c.lineTo(26, -4); c.closePath(); c.fill();
        oval(18, -12, 2.8, 2.8, '#0f172a');
        oval(-24, 2, 12, 8, '#f97316', '#9a3412', 2);
        break;
      }
      case 'den': {
        const glow = 34 + sin(t * 5) * 4;
        oval(0, -4, glow, glow, '#fef08a55');
        box(-6, -34, 12, 8, 3, '#b45309');
        box(-22, -24, 44, 38, 14, '#ef4444', '#7f1d1d', 2.5);
        oval(0, -5, 13, 14, '#fef08a');
        box(-14, 14, 28, 8, 3, '#fbbf24', '#78350f', 2);
        break;
      }
      case 'lua': {
        for (let i = -1; i <= 1; i++) {
          const sway = sin(t * 3 + i) * 3;
          c.strokeStyle = '#ca8a04'; c.lineWidth = 3.5;
          c.beginPath(); c.moveTo(i * 14, 30); c.quadraticCurveTo(i * 14 + sway, 0, i * 16 + sway, -28); c.stroke();
          for (let j = 0; j < 4; j++) {
            oval(i * 15 + sway - 4, -8 - j * 6, 5, 3.2, '#facc15', '#a16207', 1.2);
            oval(i * 15 + sway + 4, -10 - j * 6, 5, 3.2, '#fde047', '#a16207', 1.2);
          }
        }
        break;
      }
      case 'may': {
        const dy = sin(t * 2.5) * 3;
        oval(-20, 4 + dy, 20, 16, '#ffffff', '#60a5fa', 2.2);
        oval(18, 4 + dy, 20, 16, '#ffffff', '#60a5fa', 2.2);
        oval(0, -8 + dy, 24, 20, '#ffffff', '#60a5fa', 2.2);
        oval(0, 4 + dy, 34, 14, '#ffffff');
        break;
      }
      case 'ngo': {
        box(-42, -16, 16, 48, 4, '#cbd5e1', '#475569', 2);
        box(26, -16, 16, 48, 4, '#cbd5e1', '#475569', 2);
        box(-46, -24, 24, 10, 3, '#ef4444', '#7f1d1d', 2);
        box(22, -24, 24, 10, 3, '#ef4444', '#7f1d1d', 2);
        c.fillStyle = '#fde68a';
        c.beginPath(); c.moveTo(-24, 32); c.lineTo(-10, -4); c.lineTo(10, -4); c.lineTo(24, 32); c.closePath(); c.fill();
        oval(-26, -6, 6, 6, '#fb7185');
        oval(26, -4, 6, 6, '#facc15');
        break;
      }
      case 'non': {
        c.fillStyle = '#fde68a'; c.strokeStyle = '#92400e'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(0, -28); c.lineTo(-42, 18); c.quadraticCurveTo(0, 26, 42, 18); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = '#f43f5e'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(-14, 18); c.quadraticCurveTo(0, 34, 14, 18); c.stroke();
        break;
      }
      case 'du': {
        c.strokeStyle = '#78350f'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(0, -28); c.lineTo(0, 24); c.arc(-6, 24, 6, 0, PI); c.stroke();
        c.fillStyle = '#38bdf8'; c.strokeStyle = '#0369a1'; c.lineWidth = 2.5;
        c.beginPath(); c.arc(0, 2, 38, PI, 0); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#f43f5e';
        c.beginPath(); c.moveTo(0, -36); c.lineTo(-14, 2); c.lineTo(14, 2); c.closePath(); c.fill();
        break;
      }
      case 'to': {
        c.strokeStyle = '#78350f'; c.lineWidth = 6;
        c.beginPath(); c.moveTo(-46, 20); c.lineTo(44, 6); c.stroke();
        oval(0, 4, 30, 14, '#a16207', '#451a03', 2.5);
        oval(-8, -4, 7, 9, '#fef9c3', '#94a3b8', 1.5);
        oval(6, -5, 7, 9, '#e0f2fe', '#94a3b8', 1.5);
        break;
      }
      case 'da': {
        oval(-6, 8, 28, 18, '#94a3b8', '#334155', 2.5);
        oval(18, 14, 16, 12, '#cbd5e1', '#475569', 2);
        oval(-12, 2, 10, 6, '#e2e8f0');
        break;
      }
      case 'sach': {
        box(-38, -24, 38, 48, 5, '#ffffff', '#1e40af', 2.5);
        box(0, -24, 38, 48, 5, '#f8fafc', '#1e40af', 2.5);
        box(-30, -14, 22, 5, 2, '#93c5fd');
        box(-30, -4, 22, 5, 2, '#93c5fd');
        box(8, -14, 22, 14, 3, '#fde047');
        break;
      }
      case 'trang': {
        oval(0, 0, 32, 32, '#fde04755');
        oval(0, 0, 24, 24, '#facc15', '#ca8a04', 2);
        oval(10, -5, 18, 18, '#fef9c3');
        star(-28, -20, 0.42);
        star(28, 18, 0.35);
        break;
      }
      case 'tranh': {
        box(-38, -28, 76, 56, 6, '#92400e', '#451a03', 3);
        box(-31, -21, 62, 42, 3, '#bae6fd');
        c.fillStyle = '#22c55e';
        c.beginPath(); c.moveTo(-31, 21); c.lineTo(-8, -4); c.lineTo(12, 10); c.lineTo(31, -8); c.lineTo(31, 21); c.closePath(); c.fill();
        oval(14, -10, 7, 7, '#facc15');
        break;
      }
      case 'chuong': {
        const sw = sin(t * 6) * 0.14;
        at(0, -20, 1, sw);
        oval(0, 34, 7, 7, '#b45309');
        c.fillStyle = '#facc15'; c.strokeStyle = '#92400e'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(-18, 0); c.quadraticCurveTo(0, -12, 18, 0); c.lineTo(28, 30); c.lineTo(-28, 30); c.closePath(); c.fill(); c.stroke();
        end();
        break;
      }
      case 'xo': {
        c.fillStyle = '#38bdf8'; c.strokeStyle = '#0369a1'; c.lineWidth = 2.5;
        c.beginPath(); c.moveTo(-26, -18); c.lineTo(26, -18); c.lineTo(18, 28); c.lineTo(-18, 28); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = '#475569'; c.lineWidth = 3;
        c.beginPath(); c.arc(0, -18, 22, PI, 0); c.stroke();
        break;
      }
      case 'sao': {
        star(0, 0, 1.45 + sin(t * 4) * 0.08);
        break;
      }
      case 'xe': {
        oval(-22, 14, 12, 12, null, '#1e293b', 4);
        oval(22, 14, 12, 12, null, '#1e293b', 4);
        c.strokeStyle = '#ef4444'; c.lineWidth = 3.5;
        c.beginPath(); c.moveTo(-22, 14); c.lineTo(-4, -8); c.lineTo(16, -8); c.lineTo(22, 14); c.lineTo(-22, 14); c.stroke();
        box(10, -16, 12, 5, 2, '#334155');
        break;
      }
      case 'thang': {
        box(-18, -32, 7, 64, 3, '#b45309', '#78350f', 1.8);
        box(11, -32, 7, 64, 3, '#b45309', '#78350f', 1.8);
        for (let ry = -22; ry <= 22; ry += 14) {
          box(-14, ry, 28, 5, 2, '#f59e0b', '#78350f', 1.5);
        }
        break;
      }
      case 'choi': {
        c.strokeStyle = '#92400e'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(-20, -28); c.lineTo(8, 8); c.stroke();
        c.fillStyle = '#facc15'; c.strokeStyle = '#a16207'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(4, 4); c.lineTo(28, 20); c.lineTo(10, 32); c.lineTo(-4, 14); c.closePath(); c.fill(); c.stroke();
        break;
      }
      case 'trong': {
        box(-28, -22, 56, 44, 12, '#ef4444', '#7f1d1d', 2.5);
        oval(0, -22, 26, 8, '#fef3c7', '#92400e', 2);
        oval(0, 22, 26, 8, '#fde68a', '#92400e', 2);
        c.strokeStyle = '#facc15'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(-24, -10); c.lineTo(0, 12); c.lineTo(24, -10); c.stroke();
        break;
      }
      case 'cuoc': {
        c.strokeStyle = '#92400e'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(-24, 28); c.lineTo(16, -18); c.stroke();
        c.fillStyle = '#64748b'; c.strokeStyle = '#1e293b'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(4, -22); c.lineTo(32, -8); c.lineTo(26, 4); c.lineTo(0, -10); c.closePath(); c.fill(); c.stroke();
        break;
      }
      case 'keo': {
        c.fillStyle = '#f43f5e'; c.beginPath(); c.moveTo(-20, 0); c.lineTo(-34, -14); c.lineTo(-34, 14); c.closePath(); c.fill();
        c.fillStyle = '#f43f5e'; c.beginPath(); c.moveTo(20, 0); c.lineTo(34, -14); c.lineTo(34, 14); c.closePath(); c.fill();
        oval(0, 0, 22, 14, '#fb7185', '#9f1239', 2.2);
        box(-8, -11, 6, 22, 2, '#fef08a');
        box(4, -11, 6, 22, 2, '#fef08a');
        break;
      }
      case 'kien': {
        oval(-18, 4, 11, 9, '#991b1b', '#450a0a', 2);
        oval(0, 2, 8, 7, '#b91c1c', '#450a0a', 2);
        oval(16, -2, 10, 9, '#dc2626', '#450a0a', 2);
        oval(20, -4, 2.5, 2.5, '#ffffff');
        c.strokeStyle = '#450a0a'; c.lineWidth = 2;
        for (let i = -1; i <= 1; i++) {
          c.beginPath(); c.moveTo(i * 10, 8); c.lineTo(i * 12 - 6, 20); c.stroke();
        }
        break;
      }
      case 'quat': {
        box(-4, 4, 8, 28, 3, '#b45309');
        c.fillStyle = '#38bdf8'; c.strokeStyle = '#0369a1'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(0, 8); c.arc(0, 8, 36, -PI * 0.85, -PI * 0.15); c.closePath(); c.fill(); c.stroke();
        oval(0, -12, 8, 8, '#fde047');
        break;
      }
      case 'ghe': {
        box(-22, -28, 8, 56, 3, '#b45309', '#78350f', 2);
        box(14, -4, 8, 32, 3, '#b45309', '#78350f', 2);
        box(-24, -6, 48, 10, 4, '#f59e0b', '#78350f', 2);
        box(-20, -26, 40, 10, 3, '#d97706', '#78350f', 2);
        break;
      }
      case 'goi': {
        box(-32, -18, 64, 36, 14, '#c084fc', '#6b21a8', 2.5);
        box(-22, -10, 44, 20, 8, '#e9d5ff');
        break;
      }
      case 'nghe': {
        oval(-6, 4, 24, 13, '#f59e0b', '#92400e', 2.2);
        oval(16, -4, 14, 9, '#fbbf24', '#92400e', 2);
        oval(6, 12, 12, 8, '#d97706', '#92400e', 2);
        break;
      }
      case 'ngua': {
        box(-24, -4, 40, 22, 8, '#b45309', '#451a03', 2);
        box(8, -22, 16, 24, 6, '#b45309', '#451a03', 2);
        oval(22, -18, 10, 7, '#d97706', '#451a03', 2);
        box(-20, 16, 7, 16, 2, '#78350f');
        box(8, 16, 7, 16, 2, '#78350f');
        break;
      }
      case 'ngong': {
        oval(-8, 12, 24, 15, '#ffffff', '#64748b', 2.2);
        c.strokeStyle = '#ffffff'; c.lineWidth = 8;
        c.beginPath(); c.moveTo(8, 8); c.quadraticCurveTo(18, -10, 12, -22); c.stroke();
        oval(12, -24, 9, 8, '#ffffff', '#64748b', 2);
        c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(19, -26); c.lineTo(30, -23); c.lineTo(19, -20); c.closePath(); c.fill();
        break;
      }
      case 'qua': {
        oval(0, 4, 24, 24, '#ef4444', '#991b1b', 2.5);
        oval(-8, -4, 6, 9, '#fca5a5');
        box(-2, -28, 4, 12, 2, '#78350f');
        oval(8, -22, 10, 5, '#22c55e', '#14532d', 1.5);
        break;
      }
      case 'cong': {
        box(-34, -10, 14, 40, 3, '#cbd5e1', '#475569', 2);
        box(20, -10, 14, 40, 3, '#cbd5e1', '#475569', 2);
        c.fillStyle = '#dc2626'; c.strokeStyle = '#7f1d1d'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-42, -10); c.lineTo(0, -30); c.lineTo(42, -10); c.closePath(); c.fill(); c.stroke();
        break;
      }
      case 'cau': {
        c.strokeStyle = '#2563eb'; c.lineWidth = 8;
        c.beginPath(); c.moveTo(-44, 24); c.lineTo(44, 24); c.stroke();
        c.strokeStyle = '#b45309'; c.lineWidth = 9;
        c.beginPath(); c.moveTo(-38, 12); c.quadraticCurveTo(0, -20, 38, 12); c.stroke();
        break;
      }
      case 'khan': {
        c.fillStyle = '#ef4444'; c.strokeStyle = '#991b1b'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-34, -16); c.lineTo(34, -16); c.lineTo(0, 26); c.closePath(); c.fill(); c.stroke();
        oval(0, -12, 8, 8, '#dc2626', '#991b1b', 2);
        break;
      }
      case 'thuyen': {
        const bob = sin(t * 3) * 3;
        c.fillStyle = '#92400e'; c.strokeStyle = '#451a03'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-36, 8 + bob); c.lineTo(36, 8 + bob); c.lineTo(24, 24 + bob); c.lineTo(-24, 24 + bob); c.closePath(); c.fill(); c.stroke();
        c.fillStyle = '#ffffff'; c.strokeStyle = '#0284c7'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(-2, -28 + bob); c.lineTo(26, 4 + bob); c.lineTo(-2, 4 + bob); c.closePath(); c.fill(); c.stroke();
        break;
      }
      case 'gio': {
        c.strokeStyle = '#92400e'; c.lineWidth = 3.5;
        c.beginPath(); c.arc(0, -2, 22, PI, 0); c.stroke();
        c.fillStyle = '#f59e0b'; c.strokeStyle = '#78350f'; c.lineWidth = 2.2;
        c.beginPath(); c.moveTo(-28, -2); c.lineTo(28, -2); c.lineTo(20, 26); c.lineTo(-20, 26); c.closePath(); c.fill(); c.stroke();
        oval(-8, -6, 6, 6, '#ef4444');
        oval(6, -6, 6, 6, '#22c55e');
        break;
      }
      case 'dua': {
        c.strokeStyle = '#d97706'; c.lineWidth = 5;
        c.beginPath(); c.moveTo(-24, 26); c.lineTo(14, -26); c.stroke();
        c.beginPath(); c.moveTo(-8, 28); c.lineTo(26, -24); c.stroke();
        break;
      }
      case 'tho': {
        oval(-8, -18, 6, 16, '#ffffff', '#64748b', 2);
        oval(8, -18, 6, 16, '#ffffff', '#64748b', 2);
        oval(0, 6, 22, 20, '#ffffff', '#64748b', 2.2);
        oval(-7, 2, 2.8, 3.2, '#ef4444');
        oval(7, 2, 2.8, 3.2, '#ef4444');
        oval(0, 9, 4, 3, '#fb7185');
        break;
      }
      case 'lua_f': {
        const fl = sin(t * 9) * 3;
        c.fillStyle = '#f97316';
        c.beginPath(); c.moveTo(0, -32 + fl); c.quadraticCurveTo(28, 0, 16, 26); c.lineTo(-16, 26); c.quadraticCurveTo(-28, 0, 0, -32 + fl); c.fill();
        c.fillStyle = '#fde047';
        c.beginPath(); c.moveTo(0, -14 + fl); c.quadraticCurveTo(14, 4, 8, 22); c.lineTo(-8, 22); c.quadraticCurveTo(-14, 4, 0, -14 + fl); c.fill();
        break;
      }
      case 'mu': {
        oval(0, 12, 36, 11, '#3b82f6', '#1e3a8a', 2.2);
        c.fillStyle = '#60a5fa'; c.strokeStyle = '#1e3a8a'; c.lineWidth = 2.2;
        c.beginPath(); c.arc(0, 8, 20, PI, 0); c.closePath(); c.fill(); c.stroke();
        box(-20, 4, 40, 6, 2, '#facc15');
        break;
      }
      case 'sua': {
        const dy = sin(t * 3.5) * 4;
        c.fillStyle = '#f472b6'; c.strokeStyle = '#be185d'; c.lineWidth = 2.2;
        c.beginPath(); c.arc(0, -2 + dy, 24, PI, 0); c.closePath(); c.fill(); c.stroke();
        c.strokeStyle = '#f9a8d4'; c.lineWidth = 3;
        for (let x = -14; x <= 14; x += 9) {
          c.beginPath(); c.moveTo(x, -2 + dy); c.quadraticCurveTo(x + sin(t * 5 + x) * 4, 14 + dy, x, 26 + dy); c.stroke();
        }
        break;
      }
      case 'but': {
        at(0, 0, 1, -0.5);
        box(-28, -8, 46, 16, 3, '#facc15', '#854d0e', 2);
        box(-34, -8, 8, 16, 3, '#fb7185', '#9f1239', 1.8);
        c.fillStyle = '#fde68a'; c.beginPath(); c.moveTo(18, -8); c.lineTo(34, 0); c.lineTo(18, 8); c.closePath(); c.fill();
        c.fillStyle = '#1e293b'; c.beginPath(); c.moveTo(28, -3); c.lineTo(34, 0); c.lineTo(28, 3); c.closePath(); c.fill();
        end();
        break;
      }
      case 'rua': {
        oval(0, 6, 28, 18, '#16a34a', '#14532d', 2.5);
        oval(0, 6, 16, 10, '#4ade80', '#14532d', 1.8);
        oval(26, 2, 10, 8, '#86efac', '#14532d', 2);
        oval(29, 0, 2.5, 2.5, '#0f172a');
        break;
      }
      case 'duac': {
        oval(0, 6, 22, 24, '#16a34a', '#14532d', 2.5);
        oval(0, -8, 16, 8, '#fef3c7', '#14532d', 1.8);
        c.strokeStyle = '#ef4444'; c.lineWidth = 4;
        c.beginPath(); c.moveTo(2, -8); c.lineTo(12, -30); c.lineTo(24, -30); c.stroke();
        break;
      }
      case 'hoa': {
        for (let i = 0; i < 5; i++) {
          const ang = (PI * 2 * i) / 5 - PI / 2;
          oval(cos(ang) * 18, sin(ang) * 18, 12, 12, '#fb7185', '#be123c', 2);
        }
        oval(0, 0, 11, 11, '#facc15', '#a16207', 2);
        break;
      }
      case 'nam': {
        box(-7, 2, 14, 24, 5, '#fef3c7', '#78350f', 2);
        c.fillStyle = '#ef4444'; c.strokeStyle = '#7f1d1d'; c.lineWidth = 2.2;
        c.beginPath(); c.arc(0, 4, 28, PI, 0); c.closePath(); c.fill(); c.stroke();
        oval(-10, -8, 4.5, 4.5, '#ffffff');
        oval(8, -12, 4, 4, '#ffffff');
        oval(0, -4, 3.5, 3.5, '#ffffff');
        break;
      }
      case 'song': {
        box(-38, -24, 76, 48, 10, '#bbf7d0', '#15803d', 2);
        c.strokeStyle = '#0ea5e9'; c.lineWidth = 14;
        c.beginPath(); c.moveTo(-32, 20); c.bezierCurveTo(-10, -18, 10, 18, 32, -20); c.stroke();
        break;
      }
      default: {
        oval(0, 0, 24, 24, '#facc15', '#92400e', 2.2);
      }
    }
    end();
  }

  // Hoạt cảnh vui nhộn minh họa nghĩa sai khi bé ghép nhầm chữ
  function drawWrongGagArt(gagKind, cx, cy, t) {
    at(cx, cy, 1);
    const shake = sin(t * 18) * 4;
    if (gagKind === 'tomato') {
      oval(shake, 4, 24, 21, '#ef4444', '#991b1b', 2.5);
      star(shake, -16, 0.45);
    } else if (gagKind === 'bag') {
      box(-22 + shake, -8, 44, 32, 8, '#f59e0b', '#78350f', 2.5);
      c.strokeStyle = '#78350f'; c.lineWidth = 4;
      c.beginPath(); c.arc(shake, -8, 14, PI, 0); c.stroke();
    } else if (gagKind === 'lemon') {
      oval(shake, 0, 26, 18, '#fde047', '#65a30d', 2.5);
      txt('Chua!', shake, 0, 14, '#365314');
    } else if (gagKind === 'noodle') {
      oval(shake, 6, 28, 18, '#ffffff', '#0284c7', 2.5);
      c.strokeStyle = '#fde047'; c.lineWidth = 3;
      c.beginPath(); c.moveTo(-14, -4); c.quadraticCurveTo(0, -16, 14, -4); c.stroke();
    } else if (gagKind === 'dark_bulb') {
      oval(shake, -4, 20, 22, '#334155', '#0f172a', 2.5);
      txt('Tắt ngóm!', shake, -4, 11, '#94a3b8');
    } else if (gagKind === 'milk') {
      box(-16 + shake, -22, 32, 44, 6, '#ffffff', '#0284c7', 2.5);
      txt('SỮA', shake, 4, 13, '#0369a1');
    } else {
      // Cú Bưu Tá lắc đầu chỉ bảng quy tắc
      oval(shake, 0, 24, 24, '#78350f', '#451a03', 2.5);
      oval(-8 + shake, -6, 8, 8, '#fef3c7', '#451a03', 1.5);
      oval(8 + shake, -6, 8, 8, '#fef3c7', '#451a03', 1.5);
      oval(-8 + shake, -6, 3, 3, '#0f172a');
      oval(8 + shake, -6, 3, 3, '#0f172a');
      txt('!', 28 + shake, -20, 22, '#ef4444', '#ffffff');
    }
    end();
  }

  registerGame(17, {
    slug: 'g17_buu_dien',
    name: 'Bưu điện rừng xanh',
    skillGroup: 'Ghép vần & Chính tả Tiếng Việt',
    levels: window.LEVELS_17,
    create(levelIdx, ctx) {
      const lv = ctx.level || window.LEVELS_17[levelIdx] || window.LEVELS_17[0];
      const letters = lv.config.letters;

      let t = 0;
      let lives = 3;
      let mailIdx = 0;
      let done = false;
      let mistakes = 0;

      // Chỉ số con dấu đã chọn cho lá thư hiện tại
      let selOnset = 0;
      let selRime = 0;
      let selTone = 0;

      // Hiệu ứng gửi thư / sửa lỗi
      let sendAnim = 0; // >0 khi phong bì vừa gửi bay sang hộp thư
      let gagPopup = null; // { kind, word, msg, timer }
      const particles = [];

      function curMail() {
        return letters[mailIdx] || letters[letters.length - 1];
      }

      function currentWord() {
        const m = curMail();
        const o = m.onsets[selOnset] || m.onsets[0];
        const r = m.rimes[selRime] || m.rimes[0];
        const tn = m.tones[selTone] || m.tones[0];
        return composeVietnameseSyllable(o, r, tn);
      }

      function updateHudLabel() {
        ctx.setLabel(`Thư: ${mailIdx + 1}/${letters.length} • Sai: ${mistakes} • ♥${lives}`);
      }

      function spawnBurst(x, y, col) {
        for (let i = 0; i < 14; i++) {
          const ang = (PI * 2 * i) / 14;
          const spd = 65 + (i % 3) * 35;
          particles.push({ x, y, vx: cos(ang) * spd, vy: sin(ang) * spd, r: 4, col, life: 0.55, maxLife: 0.55 });
        }
      }

      function submitStamp() {
        if (done || sendAnim > 0) return;
        const m = curMail();
        const o = m.onsets[selOnset];
        const r = m.rimes[selRime];
        const tn = m.tones[selTone];
        const formed = composeVietnameseSyllable(o, r, tn);

        if (formed === m.word) {
          playStampOkFx();
          gagPopup = null;
          sendAnim = 0.85;
          spawnBurst(560, 260, '#4ade80');
        } else {
          playStampBadFx();
          mistakes++;
          // Tìm lời giải thích vui nhộn
          let gagKind = 'owl';
          let gagMsg = `Chữ "${formed}" chưa đúng nghĩa "${m.word}" rồi! Hãy thử chỉnh lại con dấu nhé!`;
          if (m.wrongGags && m.wrongGags[formed]) {
            gagKind = m.wrongGags[formed][0];
            gagMsg = m.wrongGags[formed][1];
          } else {
            const rule = checkSpellingRule(o, r, tn);
            if (!rule.ok) {
              gagKind = rule.gag;
              gagMsg = rule.msg;
            } else if (o !== m.onset) {
              gagMsg = `Chú ý âm đầu! "${formed}" bị nhầm âm đầu rồi, hãy đổi sang "${m.onset}"!`;
            } else if (r !== m.rime) {
              gagMsg = `Chú ý phần vần! "${formed}" chưa đúng vần "${m.rime}"!`;
            } else if (tn !== m.tone) {
              const tMeta = TONE_LIST.find((x) => x.id === m.tone);
              gagMsg = `Nhầm dấu thanh rồi! Hãy chọn thanh ${tMeta ? tMeta.label : ''} nhé!`;
            }
          }
          gagPopup = { kind: gagKind, word: formed, msg: gagMsg, timer: 4.5 };

          // Cứ mỗi 2 lần dập nhầm mất 1 tim để bé vẫn thoải mái sửa dấu ngay
          if (mistakes % 2 === 0) {
            lives = max(0, lives - 1);
            if (lives <= 0) {
              done = true;
              ctx.finish(false, { summary: gagMsg });
              return;
            }
          }
          updateHudLabel();
        }
      }

      function advanceMail() {
        mailIdx++;
        if (mailIdx >= letters.length) {
          done = true;
          const stars = mistakes === 0 ? 3 : (lives >= 2 ? 2 : 1);
          ctx.finish(true, {
            stars,
            challengeDone: mistakes === 0,
            summary: `Xuất sắc! Đã đóng dấu chuẩn ${letters.length} lá thư (${lv.config.focus})!`,
            skills: {
              'Ghép vần chính tả': { mode: 'max', val: 1 },
              'Thư chuẩn xác': letters.length
            }
          });
          return;
        }
        selOnset = 0;
        selRime = 0;
        selTone = 0;
        gagPopup = null;
        updateHudLabel();
      }

      // Tính vị trí chữ nhật của các con dấu trong 3 cột gỗ
      function getStampRects() {
        const m = curMail();
        const groups = [
          { col: 0, title: '1. Âm đầu', items: m.onsets, sel: selOnset, x: 56 },
          { col: 1, title: '2. Vần',    items: m.rimes,  sel: selRime,  x: 344 },
          { col: 2, title: '3. Thanh',  items: m.tones,  sel: selTone,  x: 632 }
        ];
        const colW = 264;
        const baseY = 428;
        const rects = [];
        groups.forEach((g) => {
          const n = g.items.length;
          const btnW = n <= 2 ? 116 : (n === 3 ? 78 : 58);
          const gap = 8;
          const totalW = n * btnW + (n - 1) * gap;
          const sx = g.x + (colW - totalW) / 2;
          g.items.forEach((val, idx) => {
            rects.push({
              group: g.col,
              idx,
              val,
              x: sx + idx * (btnW + gap),
              y: baseY + 46,
              w: btnW,
              h: 64
            });
          });
        });
        return { groups, rects };
      }

      const SEND_BTN = { x: 936, y: 454, w: 288, h: 108 };

      function drawTableAndMailbox() {
        // Nền phòng bưu điện gỗ ấm áp
        box(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP, 0, grad(STAGE_TOP, STAGE_BOT - STAGE_TOP, '#3b5249', '#253a34'));
        // Mặt bàn gỗ nâu
        box(24, 108, 1232, 514, 24, '#7c4a2d', '#451a03', 3);
        box(38, 122, 1204, 486, 18, '#9a5b37');
        // Dây lá trang trí góc trên
        for (let lx = 60; lx < 1220; lx += 90) {
          oval(lx, 114, 16, 7, '#22c55e', '#14532d', 1.5);
        }

        // Hộp thư Bưu điện Rừng Xanh ở góc phải trên
        box(936, 138, 288, 294, 20, '#14532d', '#86efac', 2.5);
        box(954, 152, 252, 46, 12, '#064e3b', '#fde047', 1.8);
        txt('HỘP THƯ RỪNG XANH', 1080, 175, 16, '#fde047');

        // Khe bỏ thư
        box(976, 214, 208, 22, 10, '#052e16', '#4ade80', 2);
        txt(`Lá thư ${mailIdx + 1} / ${letters.length}`, 1080, 262, 18, '#ffffff');
        txt(`Chủ đề: ${lv.config.focus}`, 1080, 290, 13, '#bbf7d0');

        // Hàng tim & tiến độ thư
        for (let i = 0; i < 3; i++) {
          txt(i < lives ? '♥' : '♡', 1044 + i * 36, 330, 24, i < lives ? '#fb7185' : '#64748b');
        }
        // Các phong bì nhỏ báo tiến độ
        for (let i = 0; i < letters.length; i++) {
          const ex = 1080 - (letters.length - 1) * 28 + i * 56;
          const doneMail = i < mailIdx;
          const activeMail = i === mailIdx;
          box(ex - 20, 366, 40, 28, 6, doneMail ? '#4ade80' : (activeMail ? '#fde047' : '#334155'), '#ffffff', 2);
          txt(doneMail ? '✓' : String(i + 1), ex, 380, 14, '#0f172a');
        }
      }

      function drawEnvelope() {
        const m = curMail();
        const flyX = sendAnim > 0 ? (1 - sendAnim) * 420 : 0;
        const flyY = sendAnim > 0 ? -(1 - sendAnim) * 55 : 0;
        const flyScale = sendAnim > 0 ? max(0.35, sendAnim) : 1;

        at(475 + flyX, 272 + flyY, flyScale);

        // Bóng phong bì
        box(-415, -130, 840, 270, 18, '#00000033');
        // Thân phong bì kem
        box(-420, -136, 840, 270, 18, '#fffbeb', '#b45309', 3);
        // Viền bưu điện đỏ-xanh trên mép phong bì
        for (let sx = -395; sx < 395; sx += 44) {
          box(sx, -132, 20, 6, 2, (Math.floor((sx + 400) / 44) % 2 === 0) ? '#ef4444' : '#3b82f6');
        }

        // Khung tranh minh họa bên trái phong bì
        box(-392, -104, 214, 210, 16, '#e0f2fe', '#0284c7', 2.5);
        drawMailArt(m.art, -285, -8, t, 1.38);
        txt('Hình gợi ý', -285, 86, 13, '#0369a1');

        // Thông tin người nhận & gợi ý ở giữa-phải phong bì
        box(-156, -104, 548, 86, 12, '#fef3c7', '#d97706', 1.8);
        txt('Gửi: ' + m.recipient, 118, -82, 16, '#92400e');
        txt(m.clue, 118, -46, min(16, 510 / max(1, m.clue.length) * 18), '#1e293b');

        // Ô tem đóng dấu kết quả ở dưới-phải phong bì
        const formed = currentWord();
        box(-156, -4, 340, 110, 14, '#ffffff', '#dc2626', 2.5);
        txt('TIẾNG ĐÃ GHÉP:', 14, 16, 13, '#64748b');
        txt(formed, 14, 62, 46, sendAnim > 0 ? '#16a34a' : '#0f172a');

        // Tem góc phải
        box(212, -4, 176, 110, 14, '#ecfdf5', '#10b981', 2);
        if (sendAnim > 0) {
          oval(300, 51, 44, 44, '#dcfce7', '#16a34a', 3);
          txt('ĐÃ GỬI ✓', 300, 51, 14, '#15803d');
        } else {
          txt('TEM RỪNG XANH', 300, 20, 12, '#047857');
          star(300, 62, 0.9);
        }

        end();
      }

      function drawStampsTray() {
        const { groups, rects } = getStampRects();
        const m = curMail();

        // Nền 3 khay con dấu gỗ
        groups.forEach((g) => {
          box(g.x, 424, 264, 170, 16, '#5c331b', '#d97706', 2.2);
          txt(g.title, g.x + 132, 444, 16, '#fde68a');
        });

        rects.forEach((rc) => {
          const isSel = (rc.group === 0 && rc.idx === selOnset)
            || (rc.group === 1 && rc.idx === selRime)
            || (rc.group === 2 && rc.idx === selTone);
          let label = rc.val;
          let sub = '';
          if (rc.group === 2) {
            const tm = TONE_LIST.find((x) => x.id === rc.val);
            label = tm ? tm.sym : rc.val;
            sub = tm ? tm.label : '';
          }
          // Gợi ý nhẹ khi bật Trợ giúp hoặc màn tập
          const isTarget = (ctx.assist || lv.isSafeIntro) && (
            (rc.group === 0 && rc.val === m.onset) ||
            (rc.group === 1 && rc.val === m.rime) ||
            (rc.group === 2 && rc.val === m.tone)
          );
          box(rc.x, rc.y + 4, rc.w, rc.h, 12, '#3b1c0a');
          box(
            rc.x, rc.y, rc.w, rc.h, 12,
            isSel ? '#fde047' : '#fef3c7',
            isSel ? '#dc2626' : (isTarget ? '#4ade80' : '#92400e'),
            isSel ? 3.5 : (isTarget ? 3 : 2)
          );
          if (sub) {
            txt(label, rc.x + rc.w / 2, rc.y + 24, 26, '#0f172a');
            txt(sub, rc.x + rc.w / 2, rc.y + 49, 11, '#78350f');
          } else {
            txt(label, rc.x + rc.w / 2, rc.y + rc.h / 2, 23, '#0f172a');
          }
        });

        // Nút Dập dấu & Gửi thư
        box(SEND_BTN.x, SEND_BTN.y + 5, SEND_BTN.w, SEND_BTN.h, 22, '#052e16');
        box(SEND_BTN.x, SEND_BTN.y, SEND_BTN.w, SEND_BTN.h, 22, '#22c55e', '#fef08a', 3);
        txt('Dập dấu & Gửi thư', SEND_BTN.x + SEND_BTN.w / 2, SEND_BTN.y + 40, 22, '#ffffff', '#14532d');
        txt('(Enter / Space)', SEND_BTN.x + SEND_BTN.w / 2, SEND_BTN.y + 76, 14, '#dcfce7');
      }

      function drawGagModal() {
        if (!gagPopup) return;
        box(160, 145, 720, 150, 20, '#fef2f2f5', '#ef4444', 3.5);
        box(180, 165, 110, 110, 14, '#fee2e2', '#fca5a5', 2);
        drawWrongGagArt(gagPopup.kind, 235, 220, t);
        txt(`Ghép nhầm "${gagPopup.word}" rồi!`, 560, 185, 21, '#b91c1c');
        txt(gagPopup.msg, 560, 226, min(17, 520 / max(1, gagPopup.msg.length) * 18), '#1e293b');
        txt('Hãy chạm lại con dấu bên dưới để sửa ngay nhé!', 560, 264, 14, '#0369a1');
      }

      function draw(dt) {
        t += dt || 0;
        if (sendAnim > 0) {
          sendAnim -= dt || 0;
          if (sendAnim <= 0) {
            sendAnim = 0;
            advanceMail();
          }
        }
        if (gagPopup) {
          gagPopup.timer -= dt || 0;
          if (gagPopup.timer <= 0) gagPopup = null;
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= dt || 0;
          p.x += p.vx * (dt || 0);
          p.y += p.vy * (dt || 0);
          if (p.life <= 0) particles.splice(i, 1);
        }

        drawTableAndMailbox();
        drawEnvelope();
        drawStampsTray();
        drawGagModal();

        for (const p of particles) {
          c.globalAlpha = max(0, p.life / p.maxLife);
          oval(p.x, p.y, p.r, p.r, p.col);
        }
        c.globalAlpha = 1;
      }

      function tap(x, y) {
        if (done || sendAnim > 0) return;
        if (x >= SEND_BTN.x && x <= SEND_BTN.x + SEND_BTN.w && y >= SEND_BTN.y && y <= SEND_BTN.y + SEND_BTN.h) {
          submitStamp();
          return;
        }
        const { rects } = getStampRects();
        for (const rc of rects) {
          if (x >= rc.x && x <= rc.x + rc.w && y >= rc.y && y <= rc.y + rc.h) {
            if (rc.group === 0) selOnset = rc.idx;
            else if (rc.group === 1) selRime = rc.idx;
            else selTone = rc.idx;
            gagPopup = null;
            playTone(540, 0.07, 'sine', 0.08);
            return;
          }
        }
      }

      function onkeydown(e) {
        if (done || sendAnim > 0) return;
        const m = curMail();
        const k = (e.key || '').toLowerCase();
        if (k === '1') {
          selOnset = (selOnset + 1) % m.onsets.length;
          gagPopup = null;
          playTone(520, 0.07, 'sine', 0.08);
        } else if (k === '2') {
          selRime = (selRime + 1) % m.rimes.length;
          gagPopup = null;
          playTone(560, 0.07, 'sine', 0.08);
        } else if (k === '3') {
          selTone = (selTone + 1) % m.tones.length;
          gagPopup = null;
          playTone(600, 0.07, 'sine', 0.08);
        } else if (k === 'enter' || k === ' ') {
          submitStamp();
        }
      }

      updateHudLabel();

      return {
        draw,
        tap,
        move() {},
        onkeydown,
        onkeyup() {},
        key(k) { onkeydown({ key: k }); },
        cancel() {},
        onblur() {},
        onResume() {},
        debugState() {
          const m = curMail();
          return {
            levelNum: lv.num,
            levelCode: lv.code,
            lives,
            mailIdx,
            mailTotal: letters.length,
            targetWord: m.word,
            formedWord: currentWord(),
            selOnset,
            selRime,
            selTone,
            mistakes,
            done
          };
        }
      };
    }
  });
})();
