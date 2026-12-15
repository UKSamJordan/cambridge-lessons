// ============================================================================
// Mr Sam's Cambridge Primary AI Resource Builder — Application Logic
// ============================================================================

(function () {
  const STORAGE_KEY = 'mrSam_cambridgeResourceBuilder_v1';
  const MAX_URL_QUERY_LEN = 6000;

  const DEFAULT_STATE = {
    uiLang: 'en', // 'en' | 'vn' | 'bi' (starts on English)
    stage: 'stage6',
    subject: 'english',
    topicId: 's6-e-1-1',
    useCustomTopic: false,
    customTopic: '',
    extraFocus: '',
    resourceType: 'worksheet',
    sheetFormat: 'clean_doc',
    outputLang: 'en_child_bi_key',
    workingLevel: 'secure',
    challenge: 'steady',
    sessionLength: '20min',
    theme: 'none',
    customTheme: '',
    scaffolds: SCAFFOLDS.filter(s => s.defaultOn).map(s => s.id),
    previewOpen: false,
    manualPromptOverride: null
  };

  let state = loadState();
  let toastTimer = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        ...DEFAULT_STATE,
        ...saved,
        // Always start clean on preview & manual override unless needed
        manualPromptOverride: null
      };
    } catch {
      return { ...DEFAULT_STATE };
    }
  }

  function saveState() {
    try {
      const toSave = {
        uiLang: state.uiLang,
        stage: state.stage,
        subject: state.subject,
        topicId: state.topicId,
        resourceType: state.resourceType,
        sheetFormat: state.sheetFormat,
        outputLang: state.outputLang,
        workingLevel: state.workingLevel,
        challenge: state.challenge,
        sessionLength: state.sessionLength,
        theme: state.theme,
        scaffolds: state.scaffolds
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch {
      // Ignore storage errors (private browsing, etc.)
    }
  }

  // ---- Bilingual Text Helpers ----
  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function txtHtml(obj, inlineSep) {
    if (!obj) return '';
    if (state.uiLang === 'en') return escHtml(obj.en);
    if (state.uiLang === 'vn') return escHtml(obj.vn);
    if (inlineSep) {
      return `${escHtml(obj.en)} ${inlineSep} ${escHtml(obj.vn)}`;
    }
    return `${escHtml(obj.en)}<span class="bi-vn">${escHtml(obj.vn)}</span>`;
  }

  function txtPlain(obj) {
    if (!obj) return '';
    if (state.uiLang === 'en') return obj.en;
    if (state.uiLang === 'vn') return obj.vn;
    return `${obj.en} / ${obj.vn}`;
  }

  function uiHtml(key, inlineSep) {
    return txtHtml(UI_TEXT[key], inlineSep);
  }

  function uiPlain(key) {
    return txtPlain(UI_TEXT[key]);
  }

  // ---- Curriculum Helpers ----
  function getCurrentGroups() {
    return CURRICULUM[state.stage]?.[state.subject] || [];
  }

  function getSelectedTopicObj() {
    const groups = getCurrentGroups();
    for (const g of groups) {
      for (const t of g.topics) {
        if (t.id === state.topicId) {
          return { topic: t, unit: g };
        }
      }
    }
    const firstGroup = groups[0];
    if (firstGroup && firstGroup.topics.length) {
      state.topicId = firstGroup.topics[0].id;
      return { topic: firstGroup.topics[0], unit: firstGroup };
    }
    return null;
  }

  function getActiveTopicTitleEn() {
    if (state.useCustomTopic) {
      return state.customTopic.trim();
    }
    const found = getSelectedTopicObj();
    return found ? found.topic.en : '';
  }

  function getActiveTopicDisplay() {
    if (state.useCustomTopic) {
      const val = state.customTopic.trim();
      if (val) return escHtml(val);
      return state.uiLang === 'vn'
        ? '<em>(Chưa nhập chủ đề riêng)</em>'
        : '<em>(Enter your custom topic above)</em>';
    }
    const found = getSelectedTopicObj();
    return found ? txtHtml(found.topic) : '';
  }

  // ---- Theme Accent ----
  function applySubjectAccent() {
    const subj = SUBJECTS.find(s => s.id === state.subject) || SUBJECTS[0];
    document.documentElement.style.setProperty('--accent', subj.color);
    document.documentElement.style.setProperty('--accent-soft', subj.bgSoft);
    document.documentElement.style.setProperty('--accent-border', subj.borderSoft);
  }

  // ---- Prompt Engine ----
  function generateAutoPrompt() {
    const subjObj = SUBJECTS.find(s => s.id === state.subject) || SUBJECTS[0];
    const resObj = RESOURCE_TYPES.find(r => r.id === state.resourceType) || RESOURCE_TYPES[0];
    const themeObj = THEMES.find(t => t.id === state.theme);
    const topicTitle = getActiveTopicTitleEn() || '[Insert Topic Here]';
    const foundUnit = !state.useCustomTopic ? getSelectedTopicObj() : null;
    const customThemeText = state.customTheme.trim();
    const extraFocusText = state.extraFocus.trim();
    const isPrintable = !!resObj.isPrintable;

    const ageRange = state.stage === 'stage5'
      ? '9–10 years old (Grade 4 / Cambridge Primary Stage 5)'
      : '10–11 years old (Grade 5 / Cambridge Primary Stage 6)';

    // Critical top-level delivery mandate (designed for Gemini Canvas, Claude Artifacts, or our built-in PDF converter)
    const deliveryMandate = isPrintable
      ? [
          `### CRITICAL OUTPUT FORMAT — PRINT-READY A4 SHEET (FOR PDF)`,
          `- DO NOT output plain chat text or markdown prose. Immediately generate ONE complete, self-contained, A4 print-ready HTML document (\`<!DOCTYPE html>\` with all CSS and JavaScript inline, zero external JS libraries) so it renders visually right away in Gemini Canvas, Claude Artifacts, or our built-in PDF viewer.`,
          `- Keep any chat text outside the HTML file to 1 short sentence max; put 100% of the resource inside the HTML.`,
          `- **A4 Layout & Visual Polish**: Use \`@page { size: A4; margin: 14mm; }\`, \`print-color-adjust: exact; -webkit-print-color-adjust: exact;\`, crisp Cambridge-style headers, tables, generous writing lines/boxes for primary handwriting, inline SVG visuals/diagrams where helpful, and full Vietnamese-compatible fonts (\`'Segoe UI', system-ui, -apple-system, Arial, sans-serif\`). On screen, show crisp white A4 sheet cards on a light slate desk background.`,
          `- **SEPARATE ANSWER SHEET RULE (MANDATORY)**: Place the child’s main sheet inside \`<section class="sheet student-sheet">\` and place the complete Parent Answer Key inside a completely separate \`<section class="sheet answer-sheet">\` with \`@media print { .answer-sheet { page-break-before: always; break-before: page; } }\`. Never put answers on the same page as the child’s questions.`,
          `- **Built-In Print / PDF Toolbar** (top bar hidden on print via \`@media print { .no-print { display: none !important; } }\`) with 4 working buttons:`,
          `  1. \`🖨️ Save Full PDF / Print\` (calls \`window.print()\` — Student Sheet + Separate Answer Sheet)`,
          `  2. \`📄 Student Sheet Only\` (temporarily hides \`.answer-sheet\` during print so parents can hand a clean sheet to their child)`,
          `  3. \`✅ Answer Sheet Only\` (temporarily hides \`.student-sheet\` during print)`,
          `  4. \`⬇️ Download Sheet (.html)\` (downloads \`document.documentElement.outerHTML\` via Blob so parents can save & print anytime)`
        ].join('\n')
      : [
          `### CRITICAL OUTPUT FORMAT — AUTOMATIC LIVE INTERACTIVE WEB APP`,
          `- DO NOT just describe, plan, or outline the app in chat text. Immediately build ONE complete, working, self-contained HTML5 application (\`<!DOCTYPE html>\` with all CSS and JavaScript inline, zero external JS libraries) so it launches live right away in Gemini Canvas, Claude Artifacts, or any web browser.`,
          `- Keep any chat message outside the HTML file to 1 short sentence max; put 100% of the experience inside the working app.`,
          `- Make it responsive and touch-friendly for iPad, phone, and laptop, using clean modern Cambridge Primary styling, inline SVGs/emojis, and Vietnamese-safe fonts (\`'Segoe UI', system-ui, -apple-system, Arial, sans-serif\`).`
        ].join('\n');

    // Output language instructions
    let languageBlock = '';
    if (state.outputLang === 'en_child_only') {
      languageBlock = [
        '- LANGUAGE RULE (100% ENGLISH): Write the entire resource in clear, natural, child-friendly **British English** (e.g. colour, maths, full stop, brackets, centimetre) aligned with Cambridge Primary expectations.',
        '- Keep instructions short, clear, and accessible for a Vietnamese ESL learner studying in an international Cambridge programme.'
      ].join('\n');
    } else if (state.outputLang === 'en_child_bi_key') {
      languageBlock = [
        '- LANGUAGE RULE (ENGLISH STUDENT SHEET + BILINGUAL SEPARATE ANSWER SHEET):',
        '  1. ALL student-facing instructions, texts, and questions on the Student Sheet MUST be **strictly in British English** (zero Vietnamese on the child’s sheet) so the student practises authentic Cambridge Primary English.',
        '  2. On the **Separate Answer Sheet** (new page), title it **"Parent Answer Sheet & Bilingual Guide (Tờ Đáp Án & Hỗ Trợ Phụ Huynh)"** with full step-by-step answers, brief Vietnamese explanations for tricky concepts, and a mini English–Vietnamese glossary of 5–8 key terms.'
      ].join('\n');
    } else {
      languageBlock = [
        '- LANGUAGE RULE (ENGLISH + VIETNAMESE BILINGUAL SUPPORT):',
        '  1. Keep all official Cambridge academic vocabulary, formulas, grammar labels, and sample questions in **British English**.',
        '  2. Pair every key concept, explanation, tip, and parent note with clear, natural **Vietnamese** explanations so the student and Vietnamese-speaking parents can study together confidently.',
        '  3. Include a clean bilingual Key Vocabulary table (English Term | Simple English Meaning | Nghĩa Tiếng Việt).'
      ].join('\n');
    }

    // Working level guidance
    const levelGuidance = {
      developing: 'Current Working Level: **Developing (Needs Support)**. Break tasks into small steps, use clear accessible English sentences, provide visual cues/hints, and build core accuracy first.',
      secure: 'Current Working Level: **Secure (Working at Expected Cambridge Standard)**. Match core Cambridge Primary Stage expectations with solid conceptual understanding and balanced independent practice.',
      exceeding: 'Current Working Level: **Exceeding (Mastery)**. Include deeper reasoning, multi-step problems, rich academic vocabulary, error-spotting ("Find and fix the mistake"), and extension thinking.'
    }[state.workingLevel];

    // Challenge & confidence guidance
    const challengeGuidance = {
      confidence: 'Confidence & Challenge Goal: **Confidence Builder**. Start with gentle, high-success warm-up questions to build momentum, keep the tone warm and encouraging, and step up smoothly.',
      steady: 'Confidence & Challenge Goal: **Steady Practice**. Smooth progression: quick warm-up (20%), solid core practice (60%), and a thoughtful check/mini-challenge at the end (20%).',
      stretch: 'Confidence & Challenge Goal: **Stretch & Challenge**. Keep warm-up brief, focus on Cambridge Checkpoint-style reasoning ("Show how you know" / "Explain why"), non-routine twists, and a "Boss Challenge" question.'
    }[state.challenge];

    // Session length calibration
    const lengthGuidance = {
      '10min': 'Target Session Length: **10 minutes (Quick Boost)** — crisp and focused (5–6 targeted questions or a tight 1-page Student Sheet + Separate Answer Sheet).',
      '20min': 'Target Session Length: **20 minutes (Standard Home Session)** — well-paced set of 8–12 varied items (1–2 Student Sheet pages + Separate Answer Sheet).',
      '35min': 'Target Session Length: **30–40 minutes (Deep Dive)** — thorough multi-part session (12–16 varied questions across fluency, application, and reasoning + Separate Answer Sheet).'
    }[state.sessionLength];

    // Resource-specific blueprint
    const resourceBlueprint = {
      worksheet: [
        'RESOURCE TYPE: **Printable A4 Cambridge Worksheet + Separate Parent Answer Sheet**',
        '- **Student Sheet**: Clean Cambridge header (`Name: _____________  Date: _____________  Score: ___ / ___`) + 1-sentence "Today’s Learning Goal", followed by numbered sections (Part A: Warm-Up, Part B: Core Practice, Part C: Think Deeper) with clear write-in lines, boxes, or clean tables.',
        '- **Separate Answer Sheet (New Page / Section)**: Complete worked answers, mark allocation, and parent marking tips.'
      ].join('\n'),
      revision: [
        'RESOURCE TYPE: **Printable Bilingual Revision & Cheat Sheet + Separate Self-Check Answer Sheet**',
        '- **Revision Sheet**: 5 scannable blocks: (1) The Big Idea (EN + VI), (2) Key Vocabulary & Rules Table (EN | Example | Tiếng Việt), (3) 2 Step-by-Step Worked Examples, (4) Watch Out! Common Mistakes for Vietnamese learners, (5) Quick 5-Question Self-Check (in English with write-in lines).',
        '- **Separate Answer Sheet (New Page / Section)**: Full answers & Vietnamese explanations for the 5-Question Self-Check so the child cannot peek while testing themselves.'
      ].join('\n'),
      webapp: [
        'RESOURCE TYPE: **Playable Interactive HTML5 Mini-Game / Practice App**',
        '- Build a bright, rewarding, kid-friendly game for a 9–11 year old:',
        '  • Welcome screen with topic badge, short instructions, difficulty indicator, and big "Start Game" button.',
        '  • Varied interactive rounds suited to the topic (multiple-choice, drag/tap sorting, fill-in-the-blank, or visual interactive challenge) with progress bar, star/streak counter, and optional "Hint" button.',
        '  • Instant, encouraging feedback explaining *why* each answer is right or gently coaching if missed.',
        '  • Celebration summary screen showing score, stars earned, review of any missed questions, and a "Play Again" button.'
      ].join('\n'),
      portal: [
        'RESOURCE TYPE: **Interactive Bilingual Cambridge Learning Portal (Mini Parent & Student Hub)**',
        '- Build a sleek, modern 4-tab interactive learning portal (matching Cambridge Primary navy/gold/clean-card styling) with a top EN / VI / Bilingual toggle:',
        '  1. **📖 Learn & Explore**: Bite-sized visual concept cards, an interactive inline SVG visual model or slider/stepper for the topic, and plain EN + VI explanations.',
        '  2. **🔊 Vocabulary Wall (UK Audio)**: 8–10 key Cambridge terms with working British English (`en-GB`) speak buttons using `window.speechSynthesis`, child-friendly English example sentences, and Vietnamese translations.',
        '  3. **✏️ Worked Examples & Pitfalls**: Interactive "Show Next Step" worked examples + a "Watch Out!" card for common Vietnamese ESL mistakes.',
        '  4. **🏆 Quick Self-Check Quiz**: 6–8 interactive questions in British English with instant feedback, hints, and final score.'
      ].join('\n'),
      slides: [
        'RESOURCE TYPE: **Interactive Slide Deck & Flippable Flashcard Studio**',
        '- Build a live, interactive presentation & study-card web app with two modes (tabs):',
        '  1. **📽️ Teaching Slides Mode**: 8–10 clean visual slides (Previous/Next buttons + keyboard arrows + slide progress bar) covering Objective → Bite-Sized Concepts (with inline SVG diagrams) → "Your Turn!" check slides with click-to-reveal answers. Include a toggleable **"Parent Speaker Notes (EN/VI)"** panel below each slide.',
        '  2. **🃏 Flashcards Mode**: 10 interactive click-to-flip study cards (English prompt/term on front → explanation/answer + Vietnamese note on back) + a **"🖨️ Print Flashcards / Handout"** button.'
      ].join('\n'),
      reading: [
        'RESOURCE TYPE: **Printable Reading Passage & Comprehension Pack + Separate Answer Sheet**',
        '- **Student Sheet**: (1) Pre-Reading Key Vocabulary Box (5–6 words), (2) Original, engaging British English passage (~180–320 words matched to stage/level) in crisp paragraphs, (3) Comprehension Questions with write-in lines (Literal → Vocabulary in Context → Inference → Short Written Response).',
        '- **Separate Answer Sheet (New Page / Section)**: Model answers with exact evidence quotes from the passage + Vietnamese vocabulary/parent support notes.'
      ].join('\n'),
      parent_guide: [
        'RESOURCE TYPE: **Printable Bilingual Parent Home Coaching Handout**',
        '- **Parent Handout**: Clean visual bilingual (EN + VI) sections: (1) What Your Child Is Learning in Cambridge Stage, (2) How School Teaches This Step-by-Step (1–2 clear worked examples), (3) 3 Common Mistakes Vietnamese Learners Make & Gentle Fixes, (4) Encouraging EN/VI Phrases.',
        '- **Separate Practice Sheet (New Page / Section)**: 5-Minute Everyday Home Practice Questions with full expected answers so parents can practise orally at home.'
      ].join('\n')
    }[state.resourceType];

    // Theme line
    let themeLine = '';
    if (customThemeText) {
      themeLine = `- Engaging Theme: Weave in examples, names, and scenarios inspired by **"${customThemeText}"** to make practice motivating.`;
    } else if (themeObj && themeObj.id !== 'none') {
      themeLine = `- Engaging Theme: Weave in kid-friendly scenarios and examples around **${themeObj.en}** to boost engagement.`;
    }

    // Scaffolds list
    const scaffoldPrompts = {
      worked_example: 'Include a clear, step-by-step **Worked Example** before independent questions.',
      word_bank: 'Include a helpful **Key Vocabulary / Word Bank** box with key Cambridge terms.',
      answer_key: isPrintable
        ? 'Include a complete **Separate Parent Answer Sheet** starting on a new page (`page-break-before: always`) with brief step-by-step explanations.'
        : 'Include clear **Answer Explanations / Review Feedback** for every question so parents can see why each answer is right.',
      common_mistakes: 'Include a short **"Watch Out! Common Mistakes"** box flagging typical errors to avoid.',
      sentence_starters: 'Provide helpful **Sentence Starters / Frames** for any written explanation questions.',
      checkpoint_style: 'Include 1–2 authentic **Cambridge Primary Checkpoint exam-style questions** (focusing on application and reasoning).'
    };
    const activeScaffolds = state.scaffolds
      .map(id => scaffoldPrompts[id])
      .filter(Boolean)
      .map(line => `  • ${line}`)
      .join('\n');

    const lines = [
      `Act as an experienced Cambridge Primary teacher in Vietnam creating a polished home learning resource for a parent and child.`,
      ``,
      deliveryMandate,
      ``,
      `### STUDENT & CURRICULUM PROFILE`,
      `- Learner: Vietnamese ESL student studying Cambridge Primary (${ageRange}).`,
      `- Subject: **Cambridge Primary ${subjObj.en}**`,
      `- Topic: **${topicTitle}**${foundUnit ? ` (${foundUnit.unitEn})` : ''}`,
      extraFocusText ? `- Specific Parent Focus / Tricky Area: **${extraFocusText}**` : null,
      `- ${levelGuidance}`,
      `- ${challengeGuidance}`,
      `- ${lengthGuidance}`,
      themeLine || null,
      ``,
      `### RESOURCE CONTENT BLUEPRINT`,
      resourceBlueprint,
      ``,
      `### LANGUAGE & ACCURACY STANDARDS`,
      languageBlock,
      `- Use **British English** spelling, grammar terms, and metric units (cm, m, kg, °C) throughout.`,
      `- Double-check every calculation, scientific fact, and grammar answer so there are zero errors.`,
      activeScaffolds ? `\n### REQUIRED LEARNING SUPPORTS\n${activeScaffolds}` : null,
      ``,
      `Build the complete, ready-to-use HTML document right now.`
    ].filter(item => item !== null);

    return lines.join('\n');
  }

  function getActivePrompt() {
    if (state.manualPromptOverride !== null) {
      return state.manualPromptOverride;
    }
    return generateAutoPrompt();
  }

  // ---- Clipboard & AI Launch ----
  async function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function showToast(msgHtml) {
    const toast = document.getElementById('toast');
    toast.innerHTML = msgHtml;
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 4800);
  }

  function validateBeforeLaunch() {
    if (state.useCustomTopic && !state.customTopic.trim()) {
      showToast(uiHtml('missingTopicAlert'));
      document.getElementById('customTopicInput').focus();
      return false;
    }
    return true;
  }

  async function launchAI(platform) {
    if (!validateBeforeLaunch()) return;
    const prompt = getActivePrompt();
    await copyToClipboard(prompt);

    if (platform === 'copy') {
      showToast('✅ ' + uiHtml('toastCopied'));
      return;
    }

    if (platform === 'gemini') {
      window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
      showToast('✨ ' + uiHtml('toastGemini'));
      return;
    }

    const encoded = encodeURIComponent(prompt);
    const tooLong = encoded.length > MAX_URL_QUERY_LEN;

    if (platform === 'chatgpt') {
      const url = tooLong
        ? 'https://chatgpt.com/'
        : `https://chatgpt.com/?q=${encoded}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast(tooLong ? '📋 ' + uiHtml('toastLongPrompt') : '🚀 ' + uiHtml('toastChatGPT'));
      return;
    }

    if (platform === 'claude') {
      const url = tooLong
        ? 'https://claude.ai/new'
        : `https://claude.ai/new?q=${encoded}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast(tooLong ? '📋 ' + uiHtml('toastLongPrompt') : '🚀 ' + uiHtml('toastClaude'));
    }
  }

  // ---- Render Functions ----
  function renderToolsMenu() {
    const menu = document.getElementById('toolsMenu');
    menu.innerHTML = RELATED_TOOLS.map(tool => {
      const title = txtHtml({ en: tool.titleEn, vn: tool.titleVn });
      const desc = txtHtml({ en: tool.descEn, vn: tool.descVn });
      const isExternal = /^https?:\/\//i.test(tool.url);
      const attrs = tool.current
        ? 'class="tool-link-item is-current" aria-current="page"'
        : isExternal
          ? 'class="tool-link-item" target="_blank" rel="noopener"'
          : 'class="tool-link-item"';
      return `
        <a href="${escHtml(tool.url)}" ${attrs}>
          <span class="tool-item-icon">${tool.icon}</span>
          <div>
            <div class="tool-item-title">${title}</div>
            <div class="tool-item-desc">${desc}</div>
          </div>
        </a>
      `;
    }).join('');
  }

  function renderStaticTexts() {
    document.documentElement.lang = state.uiLang === 'vn' ? 'vi' : 'en-GB';

    // Update segmented language button states
    document.querySelectorAll('.lang-seg-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === state.uiLang);
    });

    document.getElementById('hdrTitle').innerHTML = uiHtml('hdrTitle');
    document.getElementById('hdrSub').innerHTML = uiHtml('hdrSub');
    document.getElementById('friendshipLabel').textContent = state.uiLang === 'vn' ? UI_TEXT.friendshipLabel.vn : UI_TEXT.friendshipLabel.en;
    document.getElementById('moreToolsBtnText').textContent = state.uiLang === 'vn' ? UI_TEXT.moreToolsBtn.vn : UI_TEXT.moreToolsBtn.en;
    document.getElementById('howItWorksText').textContent = state.uiLang === 'vn' ? UI_TEXT.howItWorksBtn.vn : UI_TEXT.howItWorksBtn.en;

    document.getElementById('heroTitle').innerHTML = uiHtml('heroTitle');
    document.getElementById('heroSub').innerHTML = uiHtml('heroSub');
    document.getElementById('presetsLabel').innerHTML = uiHtml('presetsLabel', '·');

    document.getElementById('step1Title').innerHTML = uiHtml('step1Title');
    document.getElementById('stageLabel').innerHTML = uiHtml('stageLabel', '·');
    document.getElementById('subjectLabel').innerHTML = uiHtml('subjectLabel', '·');
    document.getElementById('topicLabel').innerHTML = uiHtml('topicLabel', '·');
    document.getElementById('customTopicToggleText').innerHTML = uiHtml('customTopicToggle', '/');
    document.getElementById('extraFocusLabel').innerHTML = uiHtml('extraFocusLabel', '·');

    document.getElementById('customTopicInput').placeholder = uiPlain('customTopicPlaceholder');
    document.getElementById('extraFocusInput').placeholder = uiPlain('extraFocusPlaceholder');
    document.getElementById('customThemeInput').placeholder = uiPlain('customThemePlaceholder');

    document.getElementById('step2Title').innerHTML = uiHtml('step2Title');
    document.getElementById('resourceTypeLabel').innerHTML = uiHtml('resourceTypeLabel', '·');
    document.getElementById('outputLangLabel').innerHTML = uiHtml('outputLangLabel', '·');
    document.getElementById('outputLangAutoNote').innerHTML = uiHtml('outputLangAutoNote');

    document.getElementById('step3Title').innerHTML = uiHtml('step3Title');
    document.getElementById('workingLevelLabel').innerHTML = uiHtml('workingLevelLabel', '·');
    document.getElementById('challengeLabel').innerHTML = uiHtml('challengeLabel', '·');
    document.getElementById('sessionLengthLabel').innerHTML = uiHtml('sessionLengthLabel', '·');

    document.getElementById('step4Title').innerHTML = uiHtml('step4Title');
    document.getElementById('themeLabel').innerHTML = uiHtml('themeLabel', '·');
    document.getElementById('scaffoldsLabel').innerHTML = uiHtml('scaffoldsLabel', '·');

    document.getElementById('launchTitle').innerHTML = uiHtml('launchTitle');
    document.getElementById('launchSub').innerHTML = uiHtml('launchSub');
    document.getElementById('summaryHeading').textContent = state.uiLang === 'vn' ? UI_TEXT.summaryHeading.vn : UI_TEXT.summaryHeading.en;
    document.getElementById('resetAllBtn').textContent = state.uiLang === 'vn' ? UI_TEXT.resetAllBtn.vn : UI_TEXT.resetAllBtn.en;
    document.getElementById('canvasCalloutTitle').innerHTML = uiHtml('canvasCalloutTitle');
    document.getElementById('canvasStep1').innerHTML = uiHtml('canvasStep1');
    document.getElementById('canvasStep2').innerHTML = uiHtml('canvasStep2');
    document.getElementById('canvasStep3').innerHTML = uiHtml('canvasStep3');
    document.getElementById('launchButtonsLabel').innerHTML = uiHtml('launchButtonsLabel', '·');

    document.getElementById('openGeminiText').innerHTML = uiHtml('openGemini', '/');
    document.getElementById('openGeminiSub').innerHTML = uiHtml('openGeminiSub');
    document.getElementById('openChatGPTText').innerHTML = uiHtml('openChatGPT', '/');
    document.getElementById('openChatGPTSub').innerHTML = uiHtml('openChatGPTSub');
    document.getElementById('openClaudeText').innerHTML = uiHtml('openClaude', '/');
    document.getElementById('openClaudeSub').innerHTML = uiHtml('openClaudeSub');
    document.getElementById('claudeRecBadge').textContent = state.uiLang === 'vn' ? UI_TEXT.claudeRecBadge.vn : UI_TEXT.claudeRecBadge.en;
    document.getElementById('copyPromptText').innerHTML = uiHtml('copyPromptBtn', '/');
    document.getElementById('openRunnerText').innerHTML = uiHtml('openRunnerText');
    document.getElementById('openRunnerSub').innerHTML = uiHtml('openRunnerSub');

    document.getElementById('previewToggleText').innerHTML = state.previewOpen
      ? uiHtml('previewToggleHide', '/')
      : uiHtml('previewToggleShow', '/');
    document.getElementById('editedBadge').textContent = state.uiLang === 'vn' ? UI_TEXT.editedBadge.vn : UI_TEXT.editedBadge.en;
    document.getElementById('resetEditBtn').textContent = state.uiLang === 'vn' ? UI_TEXT.resetEditBtn.vn : UI_TEXT.resetEditBtn.en;
    document.getElementById('footerNote').innerHTML = uiHtml('footerNote');

    // Modal texts
    document.getElementById('modalTitle').innerHTML = uiHtml('modalTitle');
    document.getElementById('modalStep1Title').innerHTML = uiHtml('modalStep1Title');
    document.getElementById('modalStep1Body').innerHTML = uiHtml('modalStep1Body');
    document.getElementById('modalStep2Title').innerHTML = uiHtml('modalStep2Title');
    document.getElementById('modalStep2Body').innerHTML = uiHtml('modalStep2Body');
    document.getElementById('modalStep3Title').innerHTML = uiHtml('modalStep3Title');
    document.getElementById('modalStep3Body').innerHTML = uiHtml('modalStep3Body');
    document.getElementById('modalCloseBtn').innerHTML = uiHtml('modalClose', '/');

    // Runner modal texts
    document.getElementById('runnerTitle').innerHTML = uiHtml('runnerTitle');
    document.getElementById('runnerIntro').innerHTML = uiHtml('runnerIntro');
    document.getElementById('runnerCodeInput').placeholder = uiPlain('runnerPlaceholder');
    document.getElementById('runnerPasteBtn').textContent = state.uiLang === 'vn' ? UI_TEXT.runnerPasteBtn.vn : UI_TEXT.runnerPasteBtn.en;
    document.getElementById('runnerClearBtn').textContent = state.uiLang === 'vn' ? UI_TEXT.runnerClearBtn.vn : UI_TEXT.runnerClearBtn.en;
    document.getElementById('runnerGoBtn').innerHTML = uiHtml('runnerGoBtn', '/');
  }

  function renderPresets() {
    const row = document.getElementById('presetsRow');
    row.innerHTML = QUICK_PRESETS.map(p => `
      <button type="button" class="preset-btn" data-preset="${p.id}">
        <span>${p.icon}</span>
        <span>${txtHtml(p)}</span>
      </button>
    `).join('');

    row.querySelectorAll('.preset-btn').forEach(btn => {
      btn.onclick = () => {
        const preset = QUICK_PRESETS.find(x => x.id === btn.dataset.preset);
        if (!preset) return;
        Object.assign(state, preset.apply, {
          scaffolds: [...preset.apply.scaffolds],
          manualPromptOverride: null
        });
        saveState();
        renderAll();
        showToast(`${preset.icon} ${txtHtml(preset)}`);
      };
    });
  }

  function renderStageAndSubject() {
    // Stages
    const stageBox = document.getElementById('stagePills');
    stageBox.innerHTML = STAGES.map(st => `
      <button type="button" class="pill-btn ${state.stage === st.id ? 'active' : ''}" data-stage="${st.id}">
        <span class="stage-badge">${st.badge}</span>
        <span>${txtHtml(st)}</span>
      </button>
    `).join('');

    stageBox.querySelectorAll('.pill-btn').forEach(btn => {
      btn.onclick = () => {
        state.stage = btn.dataset.stage;
        state.manualPromptOverride = null;
        getSelectedTopicObj(); // ensures topicId valid for new stage
        saveState();
        renderAll();
      };
    });

    // Subjects
    const subjBox = document.getElementById('subjectPills');
    subjBox.innerHTML = SUBJECTS.map(su => `
      <button type="button" class="pill-btn ${state.subject === su.id ? 'active' : ''}" data-subject="${su.id}">
        <span>${su.icon}</span>
        <span>${txtHtml(su)}</span>
      </button>
    `).join('');

    subjBox.querySelectorAll('.pill-btn').forEach(btn => {
      btn.onclick = () => {
        state.subject = btn.dataset.subject;
        state.manualPromptOverride = null;
        getSelectedTopicObj(); // ensures topicId valid for new subject
        saveState();
        renderAll();
      };
    });
  }

  function renderTopicPicker() {
    const groups = getCurrentGroups();
    getSelectedTopicObj(); // syncs state.topicId if needed

    const sel = document.getElementById('topicSelect');
    sel.innerHTML = groups.map(g => {
      const label = state.uiLang === 'vn'
        ? g.unitVn
        : state.uiLang === 'bi'
          ? `${g.unitEn} — ${g.unitVn}`
          : g.unitEn;
      const opts = g.topics.map(t => {
        const text = state.uiLang === 'vn'
          ? t.vn
          : state.uiLang === 'bi'
            ? `${t.en} | ${t.vn}`
            : t.en;
        return `<option value="${t.id}" ${t.id === state.topicId ? 'selected' : ''}>${escHtml(text)}</option>`;
      }).join('');
      return `<optgroup label="${escHtml(label)}">${opts}</optgroup>`;
    }).join('');

    document.getElementById('customTopicCheck').checked = state.useCustomTopic;
    document.getElementById('preloadedTopicWrap').classList.toggle('hidden', state.useCustomTopic);
    document.getElementById('customTopicWrap').classList.toggle('hidden', !state.useCustomTopic);
    document.getElementById('customTopicInput').value = state.customTopic;
    document.getElementById('extraFocusInput').value = state.extraFocus;
  }

  function renderResourceAndOutputLang() {
    const rGrid = document.getElementById('resourceGrid');
    rGrid.innerHTML = RESOURCE_TYPES.map(r => `
      <button type="button" class="choice-card ${state.resourceType === r.id ? 'active' : ''}" data-res="${r.id}">
        <span class="choice-top">
          <span class="choice-icon">${r.icon}</span>
          <span>${txtHtml(r)}</span>
        </span>
        <span class="choice-desc">${txtHtml({ en: r.descEn, vn: r.descVn })}</span>
      </button>
    `).join('');

    rGrid.querySelectorAll('.choice-card').forEach(btn => {
      btn.onclick = () => {
        const res = RESOURCE_TYPES.find(x => x.id === btn.dataset.res);
        if (!res) return;
        state.resourceType = res.id;
        // Apply smart language default (worksheets in English, revision/parent guides bilingual)
        state.outputLang = res.defaultOutputLang;
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });

    const oGrid = document.getElementById('outputLangGrid');
    oGrid.innerHTML = OUTPUT_LANG_MODES.map(m => `
      <button type="button" class="out-lang-card ${state.outputLang === m.id ? 'active' : ''}" data-outlang="${m.id}">
        <strong>${txtHtml(m)}</strong>
        <small>${txtHtml({ en: m.hintEn, vn: m.hintVn })}</small>
      </button>
    `).join('');

    oGrid.querySelectorAll('.out-lang-card').forEach(btn => {
      btn.onclick = () => {
        state.outputLang = btn.dataset.outlang;
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });
  }

  function renderLearnerProfile() {
    // Working level
    const wGrid = document.getElementById('workingLevelGrid');
    wGrid.innerHTML = WORKING_LEVELS.map(w => `
      <button type="button" class="choice-card ${state.workingLevel === w.id ? 'active' : ''}" data-wl="${w.id}">
        <span class="choice-top">
          <span class="choice-icon">${w.icon}</span>
          <span>${txtHtml(w)}</span>
        </span>
        <span class="choice-desc">${txtHtml({ en: w.descEn, vn: w.descVn })}</span>
      </button>
    `).join('');

    wGrid.querySelectorAll('.choice-card').forEach(btn => {
      btn.onclick = () => {
        state.workingLevel = btn.dataset.wl;
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });

    // Challenge
    const cGrid = document.getElementById('challengeGrid');
    cGrid.innerHTML = CHALLENGE_LEVELS.map(c => `
      <button type="button" class="choice-card ${state.challenge === c.id ? 'active' : ''}" data-ch="${c.id}">
        <span class="choice-top">
          <span class="choice-icon">${c.icon}</span>
          <span>${txtHtml(c)}</span>
        </span>
        <span class="choice-desc">${txtHtml({ en: c.descEn, vn: c.descVn })}</span>
      </button>
    `).join('');

    cGrid.querySelectorAll('.choice-card').forEach(btn => {
      btn.onclick = () => {
        state.challenge = btn.dataset.ch;
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });

    // Session length
    const sPills = document.getElementById('sessionLengthPills');
    sPills.innerHTML = SESSION_LENGTHS.map(len => `
      <button type="button" class="pill-btn ${state.sessionLength === len.id ? 'active' : ''}" data-len="${len.id}">
        <span>⏱️</span>
        <span>${txtHtml(len)}</span>
      </button>
    `).join('');

    sPills.querySelectorAll('.pill-btn').forEach(btn => {
      btn.onclick = () => {
        state.sessionLength = btn.dataset.len;
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });
  }

  function renderThemeAndScaffolds() {
    const tBox = document.getElementById('themeChips');
    tBox.innerHTML = THEMES.map(th => `
      <button type="button" class="chip-btn ${state.theme === th.id && !state.customTheme.trim() ? 'active' : ''}" data-theme="${th.id}">
        <span>${th.icon}</span>
        <span>${txtHtml(th, '/')}</span>
      </button>
    `).join('');

    tBox.querySelectorAll('.chip-btn').forEach(btn => {
      btn.onclick = () => {
        state.theme = btn.dataset.theme;
        state.customTheme = '';
        document.getElementById('customThemeInput').value = '';
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });

    document.getElementById('customThemeInput').value = state.customTheme;

    const scBox = document.getElementById('scaffoldsGrid');
    scBox.innerHTML = SCAFFOLDS.map(sc => {
      const checked = state.scaffolds.includes(sc.id);
      return `
        <label class="check-tile ${checked ? 'checked' : ''}">
          <input type="checkbox" data-scaffold="${sc.id}" ${checked ? 'checked' : ''}>
          <span>${txtHtml(sc)}</span>
        </label>
      `;
    }).join('');

    scBox.querySelectorAll('input[type="checkbox"]').forEach(cb => {
      cb.onchange = () => {
        const id = cb.dataset.scaffold;
        if (cb.checked) {
          if (!state.scaffolds.includes(id)) state.scaffolds.push(id);
        } else {
          state.scaffolds = state.scaffolds.filter(x => x !== id);
        }
        state.manualPromptOverride = null;
        saveState();
        renderAll();
      };
    });
  }

  function renderLaunchPad() {
    const stageObj = STAGES.find(s => s.id === state.stage);
    const subjObj = SUBJECTS.find(s => s.id === state.subject);
    const resObj = RESOURCE_TYPES.find(r => r.id === state.resourceType);
    const levelObj = WORKING_LEVELS.find(w => w.id === state.workingLevel);
    const chalObj = CHALLENGE_LEVELS.find(c => c.id === state.challenge);
    const lenObj = SESSION_LENGTHS.find(l => l.id === state.sessionLength);
    const outObj = OUTPUT_LANG_MODES.find(o => o.id === state.outputLang);

    const tagsEl = document.getElementById('blueprintTags');
    const shortTxt = obj => state.uiLang === 'vn' ? obj.vn : obj.en;
    tagsEl.innerHTML = [
      `<span class="bp-tag subject-tag">${subjObj.icon} ${escHtml(shortTxt(subjObj))} · ${stageObj.badge}</span>`,
      `<span class="bp-tag">${resObj.icon} ${escHtml(shortTxt(resObj))}</span>`,
      `<span class="bp-tag">${levelObj.icon} ${escHtml(shortTxt(levelObj))}</span>`,
      `<span class="bp-tag">${chalObj.icon} ${escHtml(shortTxt(chalObj))}</span>`,
      `<span class="bp-tag">⏱️ ${escHtml(shortTxt(lenObj))}</span>`,
      `<span class="bp-tag">🌐 ${escHtml(shortTxt(outObj))}</span>`
    ].join('');

    document.getElementById('blueprintTopic').innerHTML = getActiveTopicDisplay();

    // Contextual AI tip
    const tipKey = resObj && resObj.isPrintable ? 'aiTipWorksheet' : 'aiTipWebApp';
    document.getElementById('aiTipBox').innerHTML = '💡 ' + uiHtml(tipKey);

    // Prompt preview textarea & edited indicator
    const activePrompt = getActivePrompt();
    const ta = document.getElementById('promptTextarea');
    if (document.activeElement !== ta) {
      ta.value = activePrompt;
    }
    document.getElementById('promptCharCount').textContent = `${activePrompt.length.toLocaleString()} chars`;

    const isEdited = state.manualPromptOverride !== null;
    document.getElementById('editedBadge').classList.toggle('hidden', !isEdited);
    document.getElementById('resetEditBtn').classList.toggle('hidden', !isEdited);

    document.getElementById('previewDrawer').classList.toggle('hidden', !state.previewOpen);
    document.getElementById('previewToggleBtn').setAttribute('aria-expanded', state.previewOpen ? 'true' : 'false');
    document.getElementById('previewToggleText').innerHTML = state.previewOpen
      ? uiHtml('previewToggleHide', '/')
      : uiHtml('previewToggleShow', '/');
  }

  function extractHtmlFromPaste(raw) {
    const text = (raw || '').trim();
    if (!text) return '';
    // 1. Prefer fenced ```html ... ``` block if present
    const fence = text.match(/```(?:html)?\s*([\s\S]*?)```/i);
    const candidate = fence ? fence[1].trim() : text;
    // 2. Slice from <!DOCTYPE html> or <html to </html> if present
    const startIdx = candidate.search(/<!doctype\s+html|<html[\s>]/i);
    if (startIdx !== -1) {
      const endMatch = candidate.match(/<\/html>/i);
      return endMatch
        ? candidate.slice(startIdx, endMatch.index + endMatch[0].length)
        : candidate.slice(startIdx);
    }
    // 3. If it looks like an HTML fragment with tags, wrap cleanly
    if (/<(div|section|main|style|script|h1|h2|table)\b/i.test(candidate)) {
      return `<!DOCTYPE html><html lang="en-GB"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head><body>${candidate}</body></html>`;
    }
    return '';
  }

  function simpleMarkdownToHtml(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    let out = [];
    let inList = false;
    const inline = s => escHtml(s)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>');

    for (const line of lines) {
      const t = line.trim();
      if (!t) {
        if (inList) { out.push('</ul>'); inList = false; }
        continue;
      }
      if (/^---+$/.test(t)) {
        if (inList) { out.push('</ul>'); inList = false; }
        out.push('<hr>');
        continue;
      }
      const h = t.match(/^(#{1,3})\s+(.*)$/);
      if (h) {
        if (inList) { out.push('</ul>'); inList = false; }
        const lvl = Math.min(h[1].length + 1, 4);
        out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
        continue;
      }
      const li = t.match(/^[-*•]\s+(.*)$/);
      if (li) {
        if (!inList) { out.push('<ul>'); inList = true; }
        out.push(`<li>${inline(li[1])}</li>`);
        continue;
      }
      if (inList) { out.push('</ul>'); inList = false; }
      out.push(`<p>${inline(t)}</p>`);
    }
    if (inList) out.push('</ul>');
    return out.join('\n');
  }

  function buildCambridgeA4FromText(rawText) {
    const topicTitle = getActiveTopicTitleEn() || 'Cambridge Primary Practice';
    const splitMatch = rawText.search(/(?:^|\n)(?:#+\s*)?(?:📄\s*)?(?:NEW PAGE\s*[—–-]\s*)?(?:SEPARATE\s+)?(?:PARENT\s+)?(?:ANSWER\s*(?:KEY|SHEET)|ĐÁP\s*ÁN)/i);
    const studentRaw = splitMatch > 40 ? rawText.slice(0, splitMatch).trim() : rawText.trim();
    const answerRaw = splitMatch > 40 ? rawText.slice(splitMatch).trim() : '';

    return `<!DOCTYPE html>
<html lang="en-GB">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${escHtml(topicTitle)} — Cambridge Printable Sheet</title>
<style>
  @page { size: A4; margin: 14mm; }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: 'Segoe UI', system-ui, -apple-system, Arial, sans-serif; background: #e2e8f0; color: #0f172a; line-height: 1.55; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
  .toolbar { position: sticky; top: 0; z-index: 20; background: #0b1630; color: #fff; padding: 10px 16px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: center; border-bottom: 2px solid #f59e0b; }
  .toolbar button { border: none; border-radius: 8px; padding: 8px 13px; font-weight: 700; font-size: 13px; cursor: pointer; background: #fbbf24; color: #0b1630; }
  .toolbar button.sec { background: #1e293b; color: #fff; border: 1px solid #475569; }
  .sheet { max-width: 210mm; margin: 18px auto; background: #fff; padding: 18mm 16mm; border-radius: 8px; box-shadow: 0 8px 24px rgba(15,23,42,.15); }
  .sheet-hdr { border-bottom: 3px solid #1e3a8a; padding-bottom: 10px; margin-bottom: 14px; display: flex; justify-content: space-between; align-items: flex-end; gap: 12px; flex-wrap: wrap; }
  .sheet-hdr h1 { margin: 0; font-size: 19px; color: #0b1630; }
  .meta { font-size: 12.5px; color: #475569; margin-top: 6px; }
  h2, h3, h4 { color: #1e3a8a; margin: 14px 0 6px; }
  p, li { font-size: 13.5px; margin: 6px 0; }
  ul { padding-left: 20px; }
  hr { border: none; border-top: 1px solid #cbd5e1; margin: 14px 0; }
  .answer-sheet { border-top: 4px solid #059669; }
  @media print {
    body { background: #fff; }
    .no-print { display: none !important; }
    .sheet { margin: 0; padding: 0; box-shadow: none; border-radius: 0; max-width: none; }
    .answer-sheet { page-break-before: always; break-before: page; border-top: none; }
    body.print-student-only .answer-sheet { display: none !important; }
    body.print-answers-only .student-sheet { display: none !important; }
  }
</style>
</head>
<body>
  <div class="toolbar no-print">
    <button onclick="doPrint('')">🖨️ Save Full PDF / Print</button>
    ${answerRaw ? `<button class="sec" onclick="doPrint('print-student-only')">📄 Student Sheet Only</button>
    <button class="sec" onclick="doPrint('print-answers-only')">✅ Answer Sheet Only</button>` : ''}
  </div>
  <section class="sheet student-sheet">
    <div class="sheet-hdr">
      <div>
        <h1>Mr Sam’s Cambridge Primary Practice Sheet</h1>
        <div class="meta">Topic: <strong>${escHtml(topicTitle)}</strong></div>
      </div>
      <div class="meta">Name: ___________________ &nbsp; Date: __________</div>
    </div>
    ${simpleMarkdownToHtml(studentRaw)}
  </section>
  ${answerRaw ? `<section class="sheet answer-sheet">
    <div class="sheet-hdr">
      <div><h1>Parent Answer Sheet (Separate Page)</h1></div>
    </div>
    ${simpleMarkdownToHtml(answerRaw)}
  </section>` : ''}
  <script>
    function doPrint(cls) {
      document.body.className = cls;
      window.print();
      setTimeout(() => { document.body.className = ''; }, 500);
    }
  <\/script>
</body>
</html>`;
  }

  function launchPastedHtml() {
    const raw = document.getElementById('runnerCodeInput').value.trim();
    if (!raw) {
      showToast('⚠️ ' + uiHtml('runnerNoHtmlToast'));
      return;
    }
    const html = extractHtmlFromPaste(raw) || buildCambridgeA4FromText(raw);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  function renderAll() {
    applySubjectAccent();
    renderStaticTexts();
    renderToolsMenu();
    renderPresets();
    renderStageAndSubject();
    renderTopicPicker();
    renderResourceAndOutputLang();
    renderLearnerProfile();
    renderThemeAndScaffolds();
    renderLaunchPad();
  }

  // ---- Event Listeners ----
  function bindEvents() {
    // 3-way language switcher
    document.querySelectorAll('.lang-seg-btn').forEach(btn => {
      btn.onclick = () => {
        state.uiLang = btn.dataset.lang;
        saveState();
        renderAll();
      };
    });

    // More Tools dropdown
    const toolsTrigger = document.getElementById('toolsTrigger');
    const toolsMenu = document.getElementById('toolsMenu');
    toolsTrigger.onclick = e => {
      e.stopPropagation();
      const open = toolsMenu.classList.toggle('open');
      toolsTrigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    document.addEventListener('click', e => {
      if (!document.getElementById('toolsDropdown').contains(e.target)) {
        toolsMenu.classList.remove('open');
        toolsTrigger.setAttribute('aria-expanded', 'false');
      }
    });

    // Topic select & custom topic toggle
    document.getElementById('topicSelect').onchange = e => {
      state.topicId = e.target.value;
      state.manualPromptOverride = null;
      saveState();
      renderLaunchPad();
    };

    document.getElementById('customTopicCheck').onchange = e => {
      state.useCustomTopic = e.target.checked;
      state.manualPromptOverride = null;
      renderTopicPicker();
      renderLaunchPad();
      if (state.useCustomTopic) {
        document.getElementById('customTopicInput').focus();
      }
    };

    document.getElementById('customTopicInput').oninput = e => {
      state.customTopic = e.target.value;
      state.manualPromptOverride = null;
      renderLaunchPad();
    };

    document.getElementById('extraFocusInput').oninput = e => {
      state.extraFocus = e.target.value;
      state.manualPromptOverride = null;
      renderLaunchPad();
    };

    document.getElementById('customThemeInput').oninput = e => {
      state.customTheme = e.target.value;
      state.manualPromptOverride = null;
      renderThemeAndScaffolds();
      renderLaunchPad();
    };

    // Preview accordion
    document.getElementById('previewToggleBtn').onclick = () => {
      state.previewOpen = !state.previewOpen;
      renderLaunchPad();
    };

    document.getElementById('promptTextarea').oninput = e => {
      state.manualPromptOverride = e.target.value;
      document.getElementById('promptCharCount').textContent = `${e.target.value.length.toLocaleString()} chars`;
      document.getElementById('editedBadge').classList.remove('hidden');
      document.getElementById('resetEditBtn').classList.remove('hidden');
    };

    document.getElementById('resetEditBtn').onclick = () => {
      state.manualPromptOverride = null;
      renderLaunchPad();
    };

    // Reset all selections
    document.getElementById('resetAllBtn').onclick = () => {
      const keepLang = state.uiLang;
      state = {
        ...DEFAULT_STATE,
        uiLang: keepLang,
        scaffolds: [...DEFAULT_STATE.scaffolds]
      };
      saveState();
      renderAll();
    };

    // Launch buttons
    document.getElementById('btnGemini').onclick = () => launchAI('gemini');
    document.getElementById('btnChatGPT').onclick = () => launchAI('chatgpt');
    document.getElementById('btnClaude').onclick = () => launchAI('claude');
    document.getElementById('btnCopy').onclick = () => launchAI('copy');

    // How it works modal
    const modal = document.getElementById('howModal');
    const closeModal = () => modal.classList.add('hidden');
    document.getElementById('howItWorksBtn').onclick = () => modal.classList.remove('hidden');
    document.getElementById('modalCloseX').onclick = closeModal;
    document.getElementById('modalCloseBtn').onclick = closeModal;
    modal.onclick = e => {
      if (e.target === modal) closeModal();
    };

    // Instant HTML / Text -> Printable PDF / Live App Runner modal
    const runnerModal = document.getElementById('runnerModal');
    const closeRunner = () => runnerModal.classList.add('hidden');
    document.getElementById('openRunnerBtn').onclick = () => {
      runnerModal.classList.remove('hidden');
      document.getElementById('runnerCodeInput').focus();
    };
    document.getElementById('runnerCloseX').onclick = closeRunner;
    document.getElementById('runnerPasteBtn').onclick = async () => {
      try {
        const clip = await navigator.clipboard.readText();
        if (clip) {
          document.getElementById('runnerCodeInput').value = clip;
        }
      } catch {
        document.getElementById('runnerCodeInput').focus();
      }
    };
    document.getElementById('runnerClearBtn').onclick = () => {
      document.getElementById('runnerCodeInput').value = '';
      document.getElementById('runnerCodeInput').focus();
    };
    document.getElementById('runnerGoBtn').onclick = launchPastedHtml;
    runnerModal.onclick = e => {
      if (e.target === runnerModal) closeRunner();
    };

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal();
        closeRunner();
        toolsMenu.classList.remove('open');
        toolsTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  bindEvents();
  renderAll();
})();
