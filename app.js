/* إنجليزي بسهولة — منطق التطبيق (شغال من غير نت، والتقدم محفوظ على التليفون) */
(function () {
  'use strict';

  var D = window.APP_DATA;
  var KEY = 'eng_easy_v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var main = $('#main');

  /* ---------- الحالة والتخزين ---------- */
  function blank() {
    return {
      placed: false, level: null, lessons: {}, streak: { last: '', count: 0 },
      settings: { rate: 0.9, voice: '', showAr: true }
    };
  }
  function load() {
    var s = blank();
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var o = JSON.parse(raw);
        if (o && typeof o === 'object') {
          s.placed = !!o.placed; s.level = o.level || null;
          s.lessons = o.lessons || {};
          s.streak = o.streak || s.streak;
          if (o.settings) { for (var k in o.settings) { if (o.settings[k] !== undefined) s.settings[k] = o.settings[k]; } }
        }
      }
    } catch (e) {}
    return s;
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {} }

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }
  function touchDay() {
    var t = todayKey(), s = state.streak;
    if (s.last === t) return;
    var y = new Date(); y.setDate(y.getDate() - 1);
    var yk = y.getFullYear() + '-' + ('0' + (y.getMonth() + 1)).slice(-2) + '-' + ('0' + y.getDate()).slice(-2);
    s.count = (s.last === yk) ? (s.count || 0) + 1 : 1;
    s.last = t;
    save();
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function ico(name, size) {
    var s = size || 17;
    var P = {
      play: '<path d="M8 5.5v13l11-6.5z"/>',
      slow: '<circle cx="12" cy="12" r="8.4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.4V12l3.1 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      mic: '<rect x="9" y="3.2" width="6" height="10.6" rx="3"/><path d="M5.6 11.4a6.4 6.4 0 0012.8 0M12 17.8v3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
      stop: '<rect x="6.6" y="6.6" width="10.8" height="10.8" rx="2"/>',
      speaker: '<path d="M4 9.2h3.4L13 5v14l-5.6-4.2H4z"/><path d="M16.3 8.7a4.7 4.7 0 010 6.6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
      refresh: '<path d="M5 12a7 7 0 0111.9-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M17.4 3.4v5h-5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M19 12a7 7 0 01-11.9 5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><path d="M6.6 20.6v-5h5" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>'
    };
    return '<svg class="i" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">' + (P[name] || '') + '</svg>';
  }
  function lvInfo(id) {
    for (var i = 0; i < D.levels.length; i++) if (D.levels[i].id === id) return D.levels[i];
    return null;
  }
  function lessonsOf(lv) { return D.lessons.filter(function (l) { return l.level === lv; }); }
  function lessonById(id) {
    for (var i = 0; i < D.lessons.length; i++) if (D.lessons[i].id === id) return D.lessons[i];
    return null;
  }
  function doneCount(lv) { return lessonsOf(lv).filter(function (l) { return state.lessons[l.id] && state.lessons[l.id].done; }).length; }
  function nextLesson() {
    var lv = state.level || 'A1';
    var ls = lessonsOf(lv), i;
    for (i = 0; i < ls.length; i++) if (!(state.lessons[ls[i].id] && state.lessons[ls[i].id].done)) return ls[i];
    var all = D.lessons;
    for (i = 0; i < all.length; i++) if (!(state.lessons[all[i].id] && state.lessons[all[i].id].done)) return all[i];
    return ls[0] || D.lessons[0];
  }

  function toast(msg) {
    var t = $('#toast');
    t.textContent = msg; t.classList.add('on');
    clearTimeout(toast._h);
    toast._h = setTimeout(function () { t.classList.remove('on'); }, 2200);
  }

  /* ---------- الصوت ---------- */
  var voices = [];
  function loadVoices() {
    try { voices = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(function (v) { return /^en/i.test(v.lang); }); } catch (e) { voices = []; }
  }
  if (window.speechSynthesis) {
    loadVoices();
    if (typeof speechSynthesis.onvoiceschanged !== 'undefined') speechSynthesis.onvoiceschanged = loadVoices;
  }
  function pickVoice() {
    if (!voices.length) return null;
    var want = state.settings.voice;
    if (want) { for (var i = 0; i < voices.length; i++) if (voices[i].voiceURI === want || voices[i].name === want) return voices[i]; }
    var pref = ['Google US English', 'Microsoft Aria', 'Microsoft Zira', 'Samantha', 'Karen', 'Alex', 'Daniel'];
    for (var p = 0; p < pref.length; p++) {
      for (var j = 0; j < voices.length; j++) if (voices[j].name.indexOf(pref[p]) >= 0) return voices[j];
    }
    for (var k = 0; k < voices.length; k++) if (/^en-US/i.test(voices[k].lang)) return voices[k];
    return voices[0];
  }
  var seq = null;
  function stopSpeech() {
    seq = null;
    try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {}
  }
  function speak(text, rate, onend) {
    if (!window.speechSynthesis) { toast('الجهاز ده مش بيدعم الصوت'); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US';
      var v = pickVoice(); if (v) u.voice = v;
      u.rate = rate || state.settings.rate || 0.9;
      u.pitch = 1;
      if (onend) u.onend = onend;
      speechSynthesis.speak(u);
    } catch (e) { toast('مش قادر يشغّل الصوت'); }
  }
  function speakSlow(text) { speak(text, Math.max(0.5, (state.settings.rate || 0.9) * 0.6)); }
  function playSeq(lines) {
    stopSpeech();
    seq = lines.slice();
    var step = function () {
      if (!seq || !seq.length) { seq = null; return; }
      var line = seq.shift();
      speak(line, state.settings.rate || 0.9, function () { setTimeout(step, 260); });
    };
    step();
  }

  /* ---------- أدوات ---------- */
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function optsOf(q) {
    var o = q.options.map(function (t, i) { return { t: t, ok: i === q.answer }; });
    return shuffle(o);
  }
  function wordsHTML(en) {
    return String(en).split(/\s+/).map(function (w) {
      return '<span class="w" data-w="' + esc(w) + '">' + esc(w) + '</span>';
    }).join(' ');
  }
  function isLtrOption(t) { return /^[\x00-\x7F\s]*$/.test(t) && /[a-zA-Z]/.test(t); }

  /* ---------- واجهة: حالة العرض ---------- */
  var ui = { tab: 'learn', lesson: null, step: 0, quiz: null, placement: null, placementOpen: false, spk: 0 };

  function updateHeader() {
    var lv = state.level ? lvInfo(state.level) : null;
    var chip = $('#hLvl');
    if (lv) { chip.className = 'lvl'; chip.textContent = lv.id + ' · ' + lv.ar; }
    else { chip.className = 'lvl none'; chip.textContent = 'مستواك؟'; }
    var nav = document.querySelectorAll('#nav button');
    for (var i = 0; i < nav.length; i++) {
      var on = !ui.lesson && !ui.placementOpen && nav[i].getAttribute('data-tab') === ui.tab;
      nav[i].className = on ? 'on' : '';
    }
    $('#hSub').textContent = ui.lesson ? 'درس' : (ui.placementOpen ? 'اختبار تحديد المستوى' : 'اتعلم إنجليزي الكلام اليومي وإنجليزي المطار');
  }

  function render() {
    if (ui.placementOpen) main.innerHTML = viewPlacement();
    else if (ui.review) main.innerHTML = viewReview();
    else if (ui.lesson) main.innerHTML = viewLesson();
    else if (!state.placed) main.innerHTML = viewWelcome();
    else if (ui.tab === 'progress') main.innerHTML = viewProgress();
    else if (ui.tab === 'settings') main.innerHTML = viewSettings();
    else main.innerHTML = viewLearn();
    updateHeader();
    var sel = $('#voiceSel');
    if (sel) { sel.value = state.settings.voice || ''; }
  }

  /* ---------- شاشة البداية ---------- */
  function viewWelcome() {
    return '' +
      '<div class="card center">' +
        '<div class="big">أهلاً</div>' +
        '<p class="muted">تطبيق يعلّمك إنجليزي الكلام اليومي وإنجليزي الشغل في المطار، بالصوت والاختبارات، وكل حاجة على تليفونك.</p>' +
      '</div>' +
      '<div class="card">' +
        '<div class="t">إيه اللي هتلاقيه؟</div>' +
        '<div class="kv"><span>اختبار قصير يحدد مستواك وتبدأ منه</span></div>' +
        '<div class="kv"><span>دروس كلام يومي + إنجليزي المطار والمعدات</span></div>' +
        '<div class="kv"><span>دوس على أي كلمة تسمعها، ودوس على الجملة تسمعها كلها</span></div>' +
        '<div class="kv"><span>دليل صوتي واختبار بعد كل درس</span></div>' +
        '<div class="kv"><span>تدريب نطق: تقرا الجملة والتطبيق يقولك قريبة ولا لأ</span></div>' +
      '</div>' +
      '<div class="card">' +
        '<button class="btn btn-main" data-a="start-place">ابدأ اختبار المستوى (٥ دقايق)</button>' +
        '<button class="btn btn-quiet" data-a="skip-place">أنا عارف مستواي، اختار بنفسي</button>' +
        '<p class="hint">التطبيق بيشتغل من غير نت، والصوت طالع من تليفونك. تدريب النطق بس محتاج نت.</p>' +
      '</div>';
  }

  /* ---------- اختبار تحديد المستوى ---------- */
  function startPlacement() {
    ui.placementOpen = true; ui.lesson = null;
    ui.placement = { done: false, level: 'A1', asked: { A1: 0, A2: 0, B1: 0 }, right: { A1: 0, A2: 0, B1: 0 }, n: 0, q: null, opts: [], answered: false, chosen: -1, lastOk: null };
    askNext(); render();
  }
  function askNext() {
    var p = ui.placement, order = ['A1', 'A2', 'B1'];
    if (p.n >= 10) { finishPlacement(); return; }
    var lv = p.level;
    var qs = D.placement.filter(function (q) { return q.level === lv; });
    var q = qs[p.asked[lv]];
    if (!q) {
      var idx = order.indexOf(lv), moved = false;
      for (var d = idx - 1; d >= 0; d--) {
        var cnt = D.placement.filter(function (x) { return x.level === order[d]; }).length;
        if (p.asked[order[d]] < cnt) { p.level = order[d]; moved = true; break; }
      }
      if (!moved) { finishPlacement(); return; }
      askNext(); return;
    }
    p.q = q; p.opts = optsOf(q); p.answered = false; p.chosen = -1; p.lastOk = null;
  }
  function answerPlacement(i) {
    var p = ui.placement;
    if (!p || p.answered || !p.q) return;
    p.answered = true; p.chosen = i;
    var ok = p.opts[i].ok;
    p.asked[p.level]++; p.n++;
    if (ok) p.right[p.level]++;
    p.lastOk = ok;
    var order = ['A1', 'A2', 'B1'], idx = order.indexOf(p.level);
    if (ok && idx < 2) p.level = order[idx + 1];
    else if (!ok && idx > 0) p.level = order[idx - 1];
    render();
  }
  function finishPlacement() {
    var p = ui.placement, lvl = 'A1';
    if (p.right.A2 >= 2) lvl = 'A2';
    if (p.right.B1 >= 2) lvl = 'B1';
    p.done = true; p.result = lvl;
    state.level = lvl; state.placed = true; save();
  }
  function viewPlacement() {
    var p = ui.placement;
    if (p.choose) {
      var hc = '<div class="card"><div class="t">اختار مستواك</div><p class="muted">لو مش متأكد، اعمل اختبار المستوى وهو هيحدده لك.</p></div><div class="card">';
      D.levels.forEach(function (lv) {
        hc += '<button class="btn" data-a="pick-level" data-id="' + esc(lv.id) + '">' + esc(lv.ar) + ' · ' + esc(lv.id) + '<span style="display:block;font-size:12px;font-weight:400;color:#585254">' + esc(lv.desc) + '</span></button>';
      });
      hc += '</div><button class="btn btn-quiet" data-a="start-place">أو اعمل اختبار المستوى</button>';
      return hc;
    }
    if (p.done) {
      var lv = lvInfo(p.result);
      return '' +
        '<div class="card center">' +
          '<p class="muted">مستواك</p>' +
          '<div class="big">' + esc(lv.ar) + ' · ' + esc(lv.id) + '</div>' +
          '<p class="muted">' + esc(lv.desc) + '</p>' +
        '</div>' +
        '<div class="card">' +
          '<div class="t">نتيجة الاختبار</div>' +
          '<div class="kv"><span>مبتدئ (A1)</span><b>' + p.right.A1 + ' صح</b></div>' +
          '<div class="kv"><span>أساسي (A2)</span><b>' + p.right.A2 + ' صح</b></div>' +
          '<div class="kv"><span>متوسط (B1)</span><b>' + p.right.B1 + ' صح</b></div>' +
          '<p class="hint">هتبدأ بدروس ' + esc(lv.ar) + '، وتقدر تفتح أي درس تاني من قايمة الدروس.</p>' +
        '</div>' +
        '<button class="btn btn-main" data-a="place-finish">يلا نبدأ</button>' +
        '<button class="btn btn-quiet" data-a="start-place">أعد الاختبار</button>';
    }
    var q = p.q;
    var pct = Math.round((p.n / 10) * 100);
    var h = '' +
      '<div class="card">' +
        '<div class="prog"><i style="width:' + pct + '%"></i></div>' +
        '<p class="hint">سؤال ' + (p.n + 1) + ' من ١٠ · ' + esc(lvInfo(p.level).ar) + '</p>' +
        '<div class="t" style="margin-top:10px">' + esc(q.q) + '</div>';
    if (q.type === 'listen') {
      h += '<button class="tool" data-a="say" data-t="' + esc(q.audio || '') + '" style="margin-top:8px">' + ico("play") + ' <span>اسمع</span></button>';
    }
    h += '</div><div class="card">';
    for (var i = 0; i < p.opts.length; i++) {
      var cls = 'opt' + (isLtrOption(p.opts[i].t) ? ' ltr' : '');
      if (p.answered) {
        if (p.opts[i].ok) cls += ' ok';
        else if (i === p.chosen) cls += ' no';
      }
      h += '<button class="' + cls + '" data-a="place-opt" data-i="' + i + '"' + (p.answered ? ' disabled' : '') + '>' + esc(p.opts[i].t) + '</button>';
    }
    if (p.answered) {
      h += '<div class="fb ' + (p.lastOk ? 'ok' : 'no') + '">' + (p.lastOk ? 'صح ✅' : 'اللي فات. الإجابة الصح: ' + esc(p.opts.filter(function (o) { return o.ok; })[0].t)) + '</div>';
      h += '<button class="btn btn-main" data-a="place-next" style="margin-top:10px">' + (p.n >= 10 ? 'شوف نتيجتك' : 'اللي بعده') + '</button>';
    }
    h += '</div>';
    return h;
  }

  /* ---------- الرئيسية ---------- */
  function viewLearn() {
    var lv = lvInfo(state.level || 'A1');
    var ls = lessonsOf(lv.id);
    var done = doneCount(lv.id);
    var nxt = nextLesson();
    var h = '' +
      '<div class="card">' +
        '<div class="t">مستواك: ' + esc(lv.ar) + ' · ' + esc(lv.id) + '</div>' +
        '<p class="muted">' + esc(lv.desc) + '</p>' +
        '<div class="prog"><i style="width:' + Math.round((done / ls.length) * 100) + '%"></i></div>' +
        '<p class="hint">خلصت ' + done + ' من ' + ls.length + ' دروس في المستوى ده</p>' +
        '<button class="btn btn-main" style="margin-top:10px" data-a="open-lesson" data-id="' + esc(nxt.id) + '">الدرس الجاي: ' + esc(nxt.title) + '</button>' +
      '</div>';
    var reviewable = D.lessons.filter(function (l) { return state.lessons[l.id] && state.lessons[l.id].done; });
    if (reviewable.length) {
      h += '<div class="card tight"><div class="row">' +
        '<button class="btn" data-a="review">' + ico("refresh") + ' <span>مراجعة سريعة</span></button>' +
        '<button class="btn" data-a="tab" data-tab="progress"><span>تقدّمي</span></button>' +
        '</div><p class="hint">المراجعة بتجيب أسئلة من الدروس اللي خلصتها.</p></div>';
    }
    h += '<div class="card">';
    D.levels.forEach(function (level) {
      var items = lessonsOf(level.id);
      var d = doneCount(level.id);
      h += '<div style="display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 2px">' +
        '<div class="t" style="margin:0;font-size:15px">' + esc(level.ar) + ' · ' + esc(level.id) + '</div>' +
        '<div class="hint" style="margin:0">' + d + '/' + items.length + '</div></div>';
      items.forEach(function (l, i) {
        var st = state.lessons[l.id];
        h += '<button class="lesson' + (st && st.done ? ' done' : '') + '" data-a="open-lesson" data-id="' + esc(l.id) + '">' +
          '<span class="n">' + (st && st.done ? '✓' : (i + 1)) + '</span>' +
          '<span class="tt"><b>' + esc(l.title) + '</b><span>' + esc(l.sub) + '</span></span>' +
          '<span class="sc">' + (st && st.best ? st.best + '%' : '') + '</span>' +
          '</button>';
      });
    });
    h += '</div>';
    return h;
  }

  /* ---------- الدرس ---------- */
  var STEPS = ['مفردات', 'جمل', 'دليل صوتي', 'اتكلم', 'اختبار'];
  function openLesson(id) {
    var l = lessonById(id);
    if (!l) return;
    stopSpeech();
    ui.lesson = l; ui.step = 0; ui.quiz = null; touchDay(); render();
    window.scrollTo(0, 0);
  }
  function setStep(i) {
    if (!ui.lesson) return;
    stopSpeech();
    ui.step = Math.max(0, Math.min(4, i));
    if (ui.step === 4 && !ui.quiz) ui.quiz = newQuiz(ui.lesson.quiz, ui.lesson.id, false);
    render();
    window.scrollTo(0, 0);
  }
  function viewLesson() {
    var l = ui.lesson;
    var h = '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">' +
      '<button class="btn btn-quiet btn-sm" data-a="close-lesson" style="flex:none">→ الدروس</button>' +
      '<div style="flex:1;min-width:0"><div style="font-weight:700;font-size:15px">' + esc(l.title) + '</div>' +
      '<div class="hint" style="margin:0">' + esc(l.sub) + ' · ' + esc(lvInfo(l.level).ar) + '</div></div></div>';
    h += '<div class="seg">';
    for (var i = 0; i < STEPS.length; i++) {
      h += '<button data-a="step" data-i="' + i + '" class="' + (i === ui.step ? 'on' : '') + '">' + (i + 1) + '. ' + STEPS[i] + '</button>';
    }
    h += '</div>';
    if (ui.step === 0) h += stepVocab(l);
    else if (ui.step === 1) h += stepSentences(l);
    else if (ui.step === 2) h += stepDialogue(l);
    else if (ui.step === 3) h += stepSpeaking(l);
    else h += stepQuiz();
    h += '<div class="row" style="margin-top:14px">' +
      (ui.step > 0 ? '<button class="btn" data-a="step" data-i="' + (ui.step - 1) + '">السابق</button>' : '') +
      (ui.step < 4 ? '<button class="btn btn-main" data-a="step" data-i="' + (ui.step + 1) + '">اللي بعده</button>' : '') +
      '</div>';
    return h;
  }

  function stepVocab(l) {
    var h = '<div class="card"><div class="t">هدف الدرس</div><p class="muted">' + esc(l.goal) + '</p>' +
      '<p class="hint">دوس على زر الصوت جنب الكلمة عشان تسمعها. جرّب تقولها ورا الصوت.</p></div>';
    h += '<div class="card">';
    l.vocab.forEach(function (v) {
      h += '<div class="vrow">' +
        '<div class="en">' + esc(v.en) + '</div>' +
        '<div style="flex:1;min-width:0"><div class="ar">' + esc(v.ar) + '</div>' +
        (v.say ? '<div class="hint" style="margin:0">نطقها: ' + esc(v.say) + '</div>' : '') + '</div>' +
        '<button class="say" aria-label="اسمع" data-a="say" data-t="' + esc(v.en) + '">' + ico("speaker", 19) + '</button>' +
        '</div>';
    });
    h += '</div>';
    return h;
  }

  function stepSentences(l) {
    var h = '<div class="card tight"><p class="hint" style="margin:0">دوس على أي كلمة تسمعها لوحدها، ودوس على الجملة نفسها تسمعها كلها. زر «ببطء» بيقراها لك على مهلك.</p></div>';
    l.sentences.forEach(function (s, i) {
      h += '<div class="card">' +
        '<div class="wrapwords" data-a="say-sent" data-t="' + esc(s.en) + '">' + wordsHTML(s.en) + '</div>' +
        (state.settings.showAr ? '<p class="ar">' + esc(s.ar) + '</p>' : '') +
        '<div class="tools">' +
          '<button class="tool" data-a="say" data-t="' + esc(s.en) + '">' + ico("play") + ' <span>اسمع</span></button>' +
          '<button class="tool" data-a="say-slow" data-t="' + esc(s.en) + '">' + ico("slow") + ' <span>ببطء</span></button>' +
          '<button class="tool mic" data-a="mic" data-t="' + esc(s.en) + '" data-out="spk-s' + i + '">' + ico("mic") + ' <span>قولها</span></button>' +
        '</div>' +
        '<div id="spk-s' + i + '"></div>' +
      '</div>';
    });
    return h;
  }

  function stepDialogue(l) {
    var d = l.dialogue;
    var h = '<div class="card">' +
      '<div class="t">' + esc(d.title) + '</div>' +
      '<p class="hint">دي الجمل اللي هتسمعها في الشغل. اسمع الحوار كله مرة، وبعدين اسمع جملة جملة.</p>' +
      '<div class="tools" style="margin-top:10px">' +
        '<button class="tool" data-a="play-all">' + ico("play") + ' <span>شغّل الحوار كله</span></button>' +
        '<button class="tool" data-a="stop">' + ico("stop") + ' <span>وقف</span></button>' +
      '</div></div>';
    h += '<div class="card">';
    d.lines.forEach(function (x) {
      h += '<div class="lrow">' +
        '<span class="who">' + esc(x.who) + '</span>' +
        '<div class="lbody">' +
          '<div class="wrapwords" style="margin:0;padding:8px 10px;font-size:16px" data-a="say-sent" data-t="' + esc(x.en) + '">' + wordsHTML(x.en) + '</div>' +
          '<div class="ar">' + esc(x.ar) + '</div>' +
          '<div class="tools"><button class="tool" data-a="say" data-t="' + esc(x.en) + '">' + ico("play") + ' <span>اسمع</span></button>' +
          '<button class="tool" data-a="say-slow" data-t="' + esc(x.en) + '">' + ico("slow") + ' <span>ببطء</span></button></div>' +
        '</div></div>';
    });
    h += '</div>';
    return h;
  }

  function stepSpeaking(l) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    var h = '<div class="card"><div class="t">تدريب النطق</div>' +
      '<p class="muted">اقرا الجملة بصوت واضح، والتطبيق يقولك قريبة من الصح ولا لأ.</p>' +
      '<div class="fb">التحدث محتاج نت: المتصفح بيبعت صوتك للسيرفر بتاعه عشان يفهم الكلام. باقي التطبيق شغال من غير نت.</div>' +
      '<p class="hint">أول مرة هيسألك المتصفح تسمح بالمايك، اضغط «اسمح». ولو المايك مش بيفتح، هتلاقي جوه الرسالة خطوات الحل وزرار «جرّب المايك تاني».</p>' +
      (SR ? '' : '<div class="fb no">المتصفح ده مش بيدعم الكلام. افتح التطبيق في Chrome عشان تدريب النطق يشتغل.</div>') +
      '</div>';
    l.sentences.forEach(function (s, i) {
      h += '<div class="card">' +
        '<div class="wrapwords" data-a="say-sent" data-t="' + esc(s.en) + '">' + wordsHTML(s.en) + '</div>' +
        '<p class="ar">' + esc(s.ar) + '</p>' +
        '<div class="tools">' +
          '<button class="tool" data-a="say" data-t="' + esc(s.en) + '">' + ico("play") + ' <span>اسمع الأول</span></button>' +
          '<button class="tool mic" data-a="mic" data-t="' + esc(s.en) + '" data-out="spk-p' + i + '">' + ico("mic") + ' <span>اتكلم</span></button>' +
        '</div>' +
        '<div id="spk-p' + i + '"></div>' +
      '</div>';
    });
    return h;
  }

  /* ---------- الاختبار ---------- */
  function newQuiz(items, lessonId, review) {
    var q = { items: items.slice(), i: 0, chosen: -1, answered: false, score: 0, opts: null, lessonId: lessonId || null, review: !!review, done: false };
    q.opts = optsOf(q.items[0]);
    return q;
  }
  function activeQuiz() { return ui.review ? ui.review : ui.quiz; }
  function answerQuiz(i) {
    var q = activeQuiz();
    if (!q || q.done || q.answered) return;
    q.answered = true; q.chosen = i;
    if (q.opts[i].ok) q.score++;
    render();
  }
  function nextQuiz() {
    var q = activeQuiz();
    if (!q) return;
    q.i++;
    if (q.i >= q.items.length) { finishQuiz(q); }
    else { q.answered = false; q.chosen = -1; q.opts = optsOf(q.items[q.i]); }
    render();
  }
  function finishQuiz(q) {
    q.done = true;
    var pct = Math.round((q.score / q.items.length) * 100);
    q.pct = pct;
    if (!q.review && q.lessonId) {
      var prev = state.lessons[q.lessonId] || {};
      state.lessons[q.lessonId] = { done: true, best: Math.max(prev.best || 0, pct), last: todayKey(), tries: (prev.tries || 0) + 1 };
      touchDay();
    }
    save();
  }
  function quizHTML(q) {
    if (!q) return '';
    if (q.done) {
      var msg = q.pct >= 80 ? 'ممتاز! فهمت الدرس كويس.' : (q.pct >= 50 ? 'كويس، راجع الدرس مرة وهتبقى أحسن.' : 'محتاج تراجع الدرس تاني، مش مشكلة.');
      var h = '<div class="card center">' +
        '<p class="muted">نتيجتك</p>' +
        '<div class="big">' + q.pct + '%</div>' +
        '<p class="muted">' + q.score + ' من ' + q.items.length + ' صح</p>' +
        '<p class="hint" style="margin-top:8px">' + msg + '</p>' +
        '</div>';
      if (q.review) {
        h += '<button class="btn btn-main" data-a="close-review">رجوع للدروس</button>';
      } else {
        h += '<button class="btn btn-main" data-a="next-lesson">الدرس اللي بعده</button>' +
          '<button class="btn" data-a="retry-quiz">أعد الاختبار</button>' +
          '<button class="btn btn-quiet" data-a="close-lesson">رجوع للدروس</button>';
      }
      return h;
    }
    var item = q.items[q.i];
    var h2 = '<div class="card">' +
      '<div class="prog"><i style="width:' + Math.round((q.i / q.items.length) * 100) + '%"></i></div>' +
      '<p class="hint">سؤال ' + (q.i + 1) + ' من ' + q.items.length + '</p>';
    if (item.type === 'listen') {
      h2 += '<button class="tool" data-a="say" data-t="' + esc(item.audio || '') + '">' + ico("play") + ' <span>اسمع</span></button>';
    }
    h2 += '<div class="t" style="margin-top:8px">' + esc(item.q) + '</div></div>';
    h2 += '<div class="card">';
    for (var i = 0; i < q.opts.length; i++) {
      var cls = 'opt' + (isLtrOption(q.opts[i].t) ? ' ltr' : '');
      if (q.answered) { if (q.opts[i].ok) cls += ' ok'; else if (i === q.chosen) cls += ' no'; }
      h2 += '<button class="' + cls + '" data-a="qopt" data-i="' + i + '"' + (q.answered ? ' disabled' : '') + '>' + esc(q.opts[i].t) + '</button>';
    }
    if (q.answered) {
      var good = q.opts[q.chosen] && q.opts[q.chosen].ok;
      h2 += '<div class="fb ' + (good ? 'ok' : 'no') + '">' + (good ? 'صح ✅' : 'الإجابة الصح: ' + esc(q.opts.filter(function (o) { return o.ok; })[0].t)) +
        (item.explain ? '<br><span style="opacity:.85">' + esc(item.explain) + '</span>' : '') + '</div>';
      h2 += '<button class="btn btn-main" data-a="qnext" style="margin-top:10px">' + (q.i + 1 >= q.items.length ? 'شوف نتيجتك' : 'السؤال اللي بعده') + '</button>';
    }
    h2 += '</div>';
    return h2;
  }
  function stepQuiz() { return quizHTML(ui.quiz); }

  function viewReview() {
    return '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">' +
      '<button class="btn btn-quiet btn-sm" data-a="close-review" style="flex:none">→ رجوع</button>' +
      '<div style="flex:1"><div style="font-weight:700">مراجعة سريعة</div>' +
      '<div class="hint" style="margin:0">أسئلة من الدروس اللي خلصتها</div></div></div>' + quizHTML(ui.review);
  }

  /* ---------- التقدم ---------- */
  function viewProgress() {
    var total = D.lessons.length, done = 0, best = 0, sum = 0, cnt = 0;
    D.lessons.forEach(function (l) {
      var st = state.lessons[l.id];
      if (st && st.done) { done++; sum += st.best || 0; cnt++; if ((st.best || 0) > best) best = st.best; }
    });
    var avg = cnt ? Math.round(sum / cnt) : 0;
    var lv = lvInfo(state.level || 'A1');
    var h = '<div class="card">' +
      '<div class="t">مستواك الحالي</div>' +
      '<div class="big">' + esc(lv.ar) + ' · ' + esc(lv.id) + '</div>' +
      '<div class="kv"><span>دروس خلصتها</span><b>' + done + ' من ' + total + '</b></div>' +
      '<div class="kv"><span>متوسط نتايج الاختبارات</span><b>' + avg + '%</b></div>' +
      '<div class="kv"><span>أحسن نتيجة</span><b>' + best + '%</b></div>' +
      '<div class="kv"><span>أيام متتابعة</span><b>' + (state.streak.count || 0) + ' يوم</b></div>' +
      '</div>';
    h += '<div class="card">';
    D.levels.forEach(function (level) {
      var items = lessonsOf(level.id), d = doneCount(level.id);
      h += '<div style="display:flex;justify-content:space-between;margin:10px 0 0"><b style="font-size:14px">' + esc(level.ar) + ' · ' + esc(level.id) + '</b><span class="hint" style="margin:0">' + d + '/' + items.length + '</span></div>' +
        '<div class="prog"><i style="width:' + Math.round((d / items.length) * 100) + '%"></i></div>';
    });
    h += '</div>';
    var scored = D.lessons.filter(function (l) { return state.lessons[l.id] && state.lessons[l.id].best; });
    if (scored.length) {
      h += '<div class="card"><div class="t">نتايج الدروس</div>';
      scored.forEach(function (l) {
        var st = state.lessons[l.id];
        h += '<div class="kv"><span>' + esc(l.title) + '</span><b>' + st.best + '%</b></div>';
      });
      h += '</div>';
    }
    h += '<p class="hint center">كل حاجة محفوظة على تليفونك، مفيش حساب ولا سيرفر.</p>';
    return h;
  }

  /* ---------- الإعدادات ---------- */
  function viewSettings() {
    var rate = state.settings.rate || 0.9;
    var h = '<div class="card">' +
      '<div class="t">سرعة الصوت</div>' +
      '<p class="hint">' + (rate <= 0.75 ? 'بطيء' : (rate >= 1.0 ? 'سريع' : 'متوسط')) + ' (' + Math.round(rate * 100) + '%)</p>' +
      '<input type="range" id="rateRange" min="0.6" max="1.1" step="0.05" value="' + rate + '" style="width:100%">' +
      '</div>';
    var opts = '<option value="">تلقائي (أحسن صوت في التليفون)</option>';
    voices.forEach(function (v) {
      opts += '<option value="' + esc(v.voiceURI || v.name) + '">' + esc(v.name) + ' · ' + esc(v.lang) + '</option>';
    });
    h += '<div class="card"><div class="t">صوت القراءة</div>' +
      '<select id="voiceSel">' + opts + '</select>' +
      '<p class="hint">' + (voices.length ? 'الأصوات دي موجودة على تليفونك.' : 'مفيش أصوات إنجليزي متحملة على الجهاز. نزّل صوت إنجليزي من إعدادات التليفون (Text-to-speech) عشان الصوت يشتغل.') + '</p>' +
      '</div>';
    h += '<div class="card"><div class="t">الترجمة العربية</div>' +
      '<button class="btn" data-a="toggle-ar">' + (state.settings.showAr ? 'الترجمة ظاهرة ✓' : 'الترجمة مخفية') + '</button>' +
      '<p class="hint">لو خفيتها، تقدر تظهرها تاني في أي وقت.</p></div>';
    h += '<div class="card"><div class="t">التطبيق على الشاشة</div>' +
      '<button class="btn btn-teal" data-a="install">ثبّت التطبيق على شاشة التليفون</button>' +
      '<p class="hint">لو الزر مش شغال: من Chrome دوس على النقط التلاتة ⋮ وبعدين «إضافة إلى الشاشة الرئيسية».</p></div>';
    h += '<div class="card"><div class="t">المستوى</div>' +
      '<button class="btn" data-a="start-place">أعد اختبار المستوى</button>' +
      '<button class="btn btn-quiet" data-a="reset">مسح التقدم والبدء من الأول</button>' +
      '</div>';
    h += '<div class="card"><div class="t">عن التطبيق</div>' +
      '<p class="muted">إنجليزي بسهولة — دروس كلام يومي وإنجليزي المطار، صوت واختبارات وتدريب نطق.</p>' +
      '<p class="hint">كل حاجة بتشتغل من غير نت، والتقدم بيتحفظ على تليفونك بس. مفيش حساب ولا بيانات بتطلع من الجهاز، ما عدا تدريب النطق اللي بيستخدم خدمة الكلام في المتصفح ومحتاج نت.</p>' +
      '</div>';
    return h;
  }

  /* ---------- تدريب النطق ---------- */
  var rec = null;
  function normWords(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter(Boolean);
  }
  function showSpeakResult(out, target, heard) {
    if (!out) return;
    var t = normWords(target), pool = normWords(heard).slice(), hit = 0, miss = [];
    t.forEach(function (w) { var i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } else miss.push(w); });
    var pct = t.length ? hit / t.length : 0, msg, cls;
    if (pct >= 0.9) { msg = 'ممتاز! نطقك واضح 👏'; cls = 'ok'; }
    else if (pct >= 0.65) { msg = 'قريب جداً. جرّب تاني عشان تبقى أحسن.'; cls = 'ok'; }
    else { msg = 'قولها تاني وأنا سامعك.'; cls = 'no'; }
    out.innerHTML = '<div class="fb ' + cls + '">' + msg +
      '<span style="direction:ltr;display:block;text-align:left;margin-top:4px;opacity:.85">سمعت: ' + esc((heard || '').trim() || '—') + '</span>' +
      (miss.length ? '<span style="display:block;margin-top:4px">كلمات ناقصة: <b style="direction:ltr;display:inline-block">' + esc(miss.join(', ')) + '</b></span>' : '') +
      '</div>';
  }
  function micErrorText(name) {
    var M = {
      NotAllowedError: 'المتصفح رافض يفتح المايك للتطبيق ده.',
      PermissionDeniedError: 'المتصفح رافض يفتح المايك للتطبيق ده.',
      'not-allowed': 'المتصفح رافض يفتح المايك للتطبيق ده.',
      'service-not-allowed': 'المتصفح رافض خدمة الكلام.',
      NotFoundError: 'مفيش مايك في التليفون، أو المتصفح مش لاقيه.',
      DevicesNotFoundError: 'مفيش مايك في التليفون، أو المتصفح مش لاقيه.',
      'audio-capture': 'المتصفح مش لاقي مايك شغال.',
      NotReadableError: 'المايك مشغول بتطبيق تاني أو النظام مش سايبه.',
      TrackStartError: 'المايك مشغول بتطبيق تاني أو النظام مش سايبه.',
      SecurityError: 'المتصفح رافض المايك على الصفحة دي لأسباب أمان.',
      AbortError: 'حصلت مشكلة والمتصفح وقف تشغيل المايك.',
      OverconstrainedError: 'إعدادات المايك مش مناسبة للتليفون.',
      TypeError: 'المتصفح ده مش بيدعم المايك.'
    };
    return M[name] || 'المتصفح مش قادر يفتح المايك.';
  }
  var micSoft = {
    network: 'التحدث محتاج نت عشان المتصفح يفهم كلامك. جرّب والنت شغال، أو اسمع الجملة وكرّرها لوحدك.',
    NetworkError: 'التحدث محتاج نت عشان المتصفح يفهم كلامك.',
    'language-not-supported': 'خدمة الكلام في المتصفح مش بتدعم الإنجليزي على التليفون ده. جرّب تحديث Chrome.',
    'no-speech': 'مسموعش حاجة. قرّب المايك من بقك وجرّب تاني.',
    aborted: 'التسجيل اتوقف. جرّب تاني.'
  };
  function micBlock(kind, name, target, outId) {
    var head, steps;
    if (kind === 'service') {
      head = 'المايك شغال، بس المتصفح رافض خدمة الكلام جوه التطبيق المتثبت على الشاشة. الحل إنك تجرّب من Chrome نفسه.';
      steps = '<li>افتح Chrome واكتب العنوان: mahmoudssa.github.io/english-easy وجرّب المايك من هناك.</li>' +
        '<li>ولو عايز تفضل على التطبيق: اقفله من قايمة التطبيقات المفتوحة وافتحه تاني وجرّب.</li>' +
        '<li>ولو لسه: إعدادات التليفون ← التطبيقات ← التطبيق ← الأذونات ← الميكروفون ← اسمح.</li>';
    } else if (kind === 'nodevice') {
      head = 'مفيش مايك شغال، أو المتصفح مش لاقيه.';
      steps = '<li>اتأكد إن مفيش سماعة أو وصلة سلكية واخدة المايك.</li>' +
        '<li>إعدادات التليفون ← التطبيقات ← Chrome ← الأذونات ← الميكروفون ← اسمح.</li>' +
        '<li>جرّب تسجّل صوت من تطبيق تاني (مسجّل الصوت) عشان تعرف المايك شغال ولا لأ.</li>';
    } else {
      head = micErrorText(name);
      steps = '<li>اضغط مطوّل على أيقونة التطبيق على الشاشة ← «معلومات التطبيق» ← «الأذونات» ← «الميكروفون» ← «اسمح».</li>' +
        '<li>ولو مش لاقيها: افتح نفس الرابط في Chrome، دوس على علامة القفل جنب العنوان ← «أذونات الموقع» ← «الميكروفون» ← «اسمح»، وبعدين ارجع للتطبيق.</li>' +
        '<li>ولو لسه مقفول: إعدادات التليفون ← التطبيقات ← Chrome ← الأذونات ← الميكروفون ← اسمح.</li>';
    }
    return '<div class="fb no" style="text-align:right">' +
      '<b>' + esc(head) + '</b>' +
      '<span style="display:block;font-size:11px;opacity:.7;margin-top:2px;direction:ltr;text-align:left">' + esc(name || '') + '</span>' +
      '<details style="margin-top:8px"><summary class="tool" style="display:inline-flex;list-style:none">افتح الإعدادات</summary>' +
      '<ol style="margin:8px 0 0;padding-inline-start:18px;line-height:1.75;font-size:13px">' + steps + '</ol></details>' +
      '<button class="tool mic" data-a="mic-retry" data-t="' + esc(target || '') + '" data-out="' + esc(outId || '') + '" style="margin-top:10px">جرّب تاني</button>' +
      '</div>';
  }
  function runRecognition(btn, target, out, outId, micGranted) {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (rec) { try { rec.abort(); } catch (e) {} rec = null; }
    stopSpeech();
    var r = new SR();
    r.lang = 'en-US'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1;
    rec = r;
    var orig = btn.innerHTML, finished = false;
    btn.innerHTML = 'بيسمع…'; btn.classList.add('rec');
    function cleanup() { btn.innerHTML = orig; btn.classList.remove('rec'); if (rec === r) rec = null; }
    r.onresult = function (ev) {
      var txt = '';
      for (var i = 0; i < ev.results.length; i++) txt += ev.results[i][0].transcript + ' ';
      var last = ev.results[ev.results.length - 1];
      if (last && last.isFinal) { finished = true; cleanup(); showSpeakResult(out, target, txt); }
      else if (out) out.innerHTML = '<div class="fb">بسمع: <span style="direction:ltr;display:inline-block">' + esc(txt.trim()) + '</span></div>';
    };
    r.onerror = function (ev) {
      cleanup();
      var code = String((ev && ev.error) || 'Error');
      if (!out) return;
      if (micSoft[code]) { out.innerHTML = '<div class="fb no">' + micSoft[code] + '</div>'; return; }
      var serviceish = (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture');
      out.innerHTML = micBlock(micGranted && serviceish ? 'service' : 'perm', code, target, outId);
    };
    r.onend = function () {
      cleanup();
      if (!finished && out && !out.innerHTML) out.innerHTML = '<div class="fb">مفيش كلام وصل. جرّب تاني.</div>';
    };
    try { r.start(); } catch (e) { cleanup(); if (out) out.innerHTML = micBlock('perm', 'AbortError', target, outId); }
  }
  function startMic(btn) {
    var target = btn.getAttribute('data-t');
    var outId = btn.getAttribute('data-out');
    var out = document.getElementById(outId);
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { if (out) out.innerHTML = micBlock('service', 'SpeechRecognition غير مدعوم', target, outId); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { runRecognition(btn, target, out, outId, false); return; }
    if (out) out.innerHTML = '<div class="fb">بيفتح المايك… لو ظهر سؤال من المتصفح اضغط «اسمح».</div>';
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
      runRecognition(btn, target, out, outId, true);
    }).catch(function (err) {
      var name = String((err && (err.name || err.code)) || 'Error');
      var kind = /NotFound|DevicesNotFound|Overconstrained/.test(name) ? 'nodevice' : 'perm';
      if (out) out.innerHTML = micBlock(kind, name, target, outId);
    });
  }

  /* ---------- الأحداث ---------- */
  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; });

  function nextAfter(l) {
    var idx = D.lessons.indexOf(l);
    return D.lessons[idx + 1] || null;
  }

  main.addEventListener('click', function (e) {
    var t = e.target;
    var w = t.closest ? t.closest('.w') : null;
    if (w) {
      e.stopPropagation();
      var word = (w.getAttribute('data-w') || '').replace(/[^A-Za-z0-9']/g, '');
      w.classList.add('flash');
      setTimeout(function () { w.classList.remove('flash'); }, 500);
      if (word) speak(word, 0.75);
      return;
    }
    var el = t.closest ? t.closest('[data-a]') : null;
    if (!el) return;
    var a = el.getAttribute('data-a');
    var id = el.getAttribute('data-id');
    var i = parseInt(el.getAttribute('data-i'), 10);
    var d = el.getAttribute('data-t');

    switch (a) {
      case 'tab':
        ui.tab = el.getAttribute('data-tab'); ui.lesson = null; ui.placementOpen = false; ui.review = null; stopSpeech(); render();
        break;
      case 'start-place': startPlacement(); break;
      case 'skip-place': ui.placementOpen = true; ui.placement = { choose: true }; render(); break;
      case 'pick-level':
        state.level = id; state.placed = true; save(); ui.placementOpen = false; render();
        toast('مستواك: ' + lvInfo(id).ar);
        break;
      case 'place-opt': answerPlacement(i); break;
      case 'place-next': askNext(); render(); break;
      case 'place-finish': ui.placementOpen = false; render(); break;
      case 'open-lesson': openLesson(id); break;
      case 'close-lesson': ui.lesson = null; ui.quiz = null; stopSpeech(); render(); break;
      case 'step': setStep(i); break;
      case 'say': speak(d); break;
      case 'say-slow': speakSlow(d); break;
      case 'say-sent': speak(d); break;
      case 'play-all':
        if (ui.lesson) playSeq(ui.lesson.dialogue.lines.map(function (x) { return x.en; }));
        break;
      case 'stop': stopSpeech(); break;
      case 'mic': startMic(el); break;
      case 'mic-retry': startMic(el); break;
      case 'qopt': answerQuiz(i); break;
      case 'qnext': nextQuiz(); break;
      case 'retry-quiz':
        if (ui.lesson) { ui.quiz = newQuiz(ui.lesson.quiz, ui.lesson.id, false); render(); }
        break;
      case 'next-lesson':
        var nxt = ui.lesson ? nextAfter(ui.lesson) : null;
        if (nxt) { openLesson(nxt.id); }
        else { ui.lesson = null; ui.quiz = null; render(); toast('دي آخر الدروس المتاحة'); }
        break;
      case 'review':
        var items = [];
        D.lessons.forEach(function (l) { if (state.lessons[l.id] && state.lessons[l.id].done) items = items.concat(l.quiz); });
        if (!items.length) { toast('خلص درس الأول عشان المراجعة تشتغل'); break; }
        shuffle(items);
        ui.review = newQuiz(items.slice(0, 8), null, true);
        ui.lesson = null; render();
        break;
      case 'close-review': ui.review = null; render(); break;
      case 'toggle-ar': state.settings.showAr = !state.settings.showAr; save(); render(); break;
      case 'install':
        if (installEvt) { installEvt.prompt(); installEvt = null; }
        else { toast('من Chrome: ⋮ ← إضافة إلى الشاشة الرئيسية'); }
        break;
      case 'reset':
        if (window.confirm('هيتمسح كل تقدمك وتبدأ من الأول. متأكد؟')) {
          state = blank(); save(); ui.lesson = null; ui.quiz = null; ui.review = null; ui.tab = 'learn'; ui.placementOpen = false;
          render(); toast('اتمسح، تبدأ من جديد');
        }
        break;
    }
  });

  main.addEventListener('change', function (e) {
    var t = e.target;
    if (t.id === 'voiceSel') { state.settings.voice = t.value; save(); toast('الصوت اتغير'); }
    if (t.id === 'rateRange') { state.settings.rate = parseFloat(t.value) || 0.9; save(); render(); }
  });
  main.addEventListener('input', function (e) {
    var t = e.target;
    if (t.id === 'rateRange') {
      var lbl = t.parentNode.querySelector('.hint');
      if (lbl) lbl.textContent = 'السرعة: ' + Math.round(parseFloat(t.value) * 100) + '%';
    }
  });

  document.getElementById('nav').addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-a="tab"]') : null;
    if (!b) return;
    ui.tab = b.getAttribute('data-tab'); ui.lesson = null; ui.placementOpen = false; ui.review = null; stopSpeech(); render();
    window.scrollTo(0, 0);
  });

  /* ---------- البداية ---------- */
  render();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
