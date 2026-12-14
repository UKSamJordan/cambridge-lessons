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
    const stageObj = STAGES.find(s => s.id === state.stage);
    const subjObj = SUBJECTS.find(s => s.id === state.subject);
    const resObj = RESOURCE_TYPES.find(r => r.id === state.resourceType);
    const levelObj = WORKING_LEVELS.find(w => w.id === state.workingLevel);
    const chalObj = CHALLENGE_LEVELS.find(c => c.id === state.challenge);
    const lenObj = SESSION_LENGTHS.find(l => l.id === state.sessionLength);
    const themeObj = THEMES.find(t => t.id === state.theme);
    const topicTitle = getActiveTopicTitleEn() || '[Insert Topic Here]';
    const foundUnit = !state.useCustomTopic ? getSelectedTopicObj() : null;
    const customThemeText = state.customTheme.trim();
    const extraFocusText = state.extraFocus.trim();

    const ageRange = state.stage === 'stage5' ? '9–10 years old (Grade 4 / Cambridge Primary Stage 5)' : '10–11 years old (Grade 5 / Cambridge Primary Stage 6)';

    // Output language instructions
    let languageBlock = '';
    if (state.outputLang === 'en_child_only') {
      languageBlock = [
        '- LANGUAGE RULE (100% ENGLISH): Write the entire resource in clear, natural, child-friendly **British English** (e.g. colour, maths, full stop, brackets, centimetre) aligned with Cambridge Primary expectations.',
        '- Keep instructions short, clear, and accessible for a Vietnamese ESL learner studying in an international Cambridge programme — avoid overly dense or colloquial idioms unless that is the target skill.'
      ].join('\n');
    } else if (state.outputLang === 'en_child_bi_key') {
      languageBlock = [
        '- LANGUAGE RULE (ENGLISH FOR CHILD + BILINGUAL PARENT SUPPORT):',
        '  1. ALL student-facing instructions, texts, and questions MUST be written **strictly in British English** (zero Vietnamese inside the child’s practice section) so the student practises authentic Cambridge Primary English.',
        '  2. At the very end, add a clearly separated section titled **"Parent Answer Key & Bilingual Support (Đáp Án & Hỗ Trợ Phụ Huynh)"** containing full step-by-step answers plus brief Vietnamese explanations for tricky concepts and a mini English–Vietnamese glossary of 5–8 key terms.'
      ].join('\n');
    } else {
      languageBlock = [
        '- LANGUAGE RULE (ENGLISH + VIETNAMESE BILINGUAL REVISION SUPPORT):',
        '  1. Keep all official Cambridge academic vocabulary, formulas, grammar labels, and sample questions in **British English**.',
        '  2. Pair every key concept, explanation, tip, and parent note with clear, natural **Vietnamese** explanations so both the student and Vietnamese-speaking parents can understand and revise together confidently.',
        '  3. Include a clean bilingual Key Vocabulary table (English Term | Simple English Meaning | Nghĩa Tiếng Việt).'
      ].join('\n');
    }

    // Working level guidance
    const levelGuidance = {
      developing: 'Current Working Level: **Developing (Needs Support)**. Break tasks into small, manageable steps, use clear accessible English sentences, provide helpful visual cues/hints, and build core accuracy before introducing complexity.',
      secure: 'Current Working Level: **Secure (Working at Expected Cambridge Standard)**. Match core Cambridge Primary Stage expectations with solid conceptual understanding, standard academic vocabulary, and balanced independent practice.',
      exceeding: 'Current Working Level: **Exceeding (Mastery)**. Include deeper reasoning, multi-step problems, rich academic vocabulary, error-spotting ("Find and fix the mistake"), and open-ended extension thinking.'
    }[state.workingLevel];

    // Challenge & confidence guidance
    const challengeGuidance = {
      confidence: 'Confidence & Challenge Goal: **Confidence Builder**. Start with gentle, high-success warm-up questions to build momentum, keep the tone warm and encouraging, and gradually step up without overwhelming the learner.',
      steady: 'Confidence & Challenge Goal: **Steady Practice**. Follow a smooth progression: quick warm-up (20%), solid core practice (60%), and a thoughtful check/mini-challenge at the end (20%).',
      stretch: 'Confidence & Challenge Goal: **Stretch & Challenge**. Keep warm-up brief, focus on Cambridge Checkpoint-style reasoning ("Show how you know" / "Explain why"), non-routine twists, and end with a "Boss Challenge" question.'
    }[state.challenge];

    // Session length calibration
    const lengthGuidance = {
      '10min': 'Target Session Length: **10 minutes (Quick Boost)** — keep it crisp and focused (e.g., 5–6 targeted questions or a compact 1-page mini-session so the child finishes feeling proud).',
      '20min': 'Target Session Length: **20 minutes (Standard Home Session)** — well-paced set of ~8–12 varied items or a complete 2-page printable resource.',
      '35min': 'Target Session Length: **30–40 minutes (Deep Dive)** — thorough multi-part session (~12–16 varied questions across fluency, application, and reasoning, or a full revision pack).'
    }[state.sessionLength];

    // Resource-specific blueprint
    const resourceBlueprint = {
      worksheet: [
        'FORMAT: **Printable A4-Ready Worksheet**',
        '- Start with a clean header block (`Name: _____________  Date: _____________  Score: ____ / ____`) and a 1-sentence "Today’s Learning Goal".',
        '- Organise into clear, numbered sections (e.g. Part A: Warm-Up, Part B: Core Practice, Part C: Think Deeper / Apply).',
        '- Use clean formatting, bullet alignment, tables, or clearly indicated blank lines (`________`) so a parent can print or copy directly into Word / Google Docs.',
        '- Keep visual layout uncluttered with generous spacing for a primary student to write answers.'
      ].join('\n'),
      revision: [
        'FORMAT: **Bilingual Revision & Study Sheet (Cheat Sheet)**',
        '- Structure clearly into 5 scannable blocks:',
        '  1. **The Big Idea** (plain-English summary + clear Vietnamese explanation).',
        '  2. **Key Vocabulary & Rules Table** (English Cambridge Term | Example | Vietnamese Explanation).',
        '  3. **Step-by-Step Worked Examples** (2 clear examples showing the exact method taught in Cambridge Primary).',
        '  4. **Watch Out! Common Mistakes** (especially pitfalls Vietnamese ESL learners often make in this topic).',
        '  5. **Quick 5-Question Self-Check** (in English) with an answer key at the bottom so the child can test themselves immediately.'
      ].join('\n'),
      webapp: [
        'FORMAT: **Single-File Interactive Web App / Mini-Game (HTML + CSS + JavaScript in ONE self-contained file)**',
        '- Output ONE complete, ready-to-run `index.html` code block with all CSS and JavaScript inline (zero external libraries or internet assets required — use clean inline SVG or emoji visuals) so it runs immediately in Gemini Canvas, Claude Artifacts, ChatGPT Canvas, or any browser.',
        '- Design a bright, friendly, touch-ready interface suitable for a 9–11 year old on iPad or laptop:',
        '  • Start screen with topic title, short kid-friendly instructions, and a big "Start" button.',
        '  • Interactive rounds (e.g. multiple-choice, fill-in-the-blank, sorting/matching, or step-by-step challenge depending on the topic) with a progress bar, star/score counter, and optional "Hint" button.',
        '  • Instant, encouraging feedback explaining *why* an answer is right or gently guiding them if they miss it.',
        '  • End summary screen showing score, stars earned, any missed questions to review, and a "Play Again" button.'
      ].join('\n'),
      slides: [
        'FORMAT: **Visual Teaching Slides / Study Flashcards**',
        '- Create 8–10 crisp, structured slides (or printable Q&A flashcards) suitable for a parent and child to go through together on screen or turn into PowerPoint / Google Slides:',
        '  • Slide 1: Engaging Title + Learning Objective.',
        '  • Slides 2–6: One bite-sized concept per slide (max 4 short bullets per slide + a concrete visual/diagram idea described in `[Visual idea: ...]`).',
        '  • Slides 7–9: Interactive "Your Turn!" mini-check slides (question first, then revealed answer).',
        '  • Final Slide: Key Takeaways & Home Challenge.',
        '- Beneath each slide, include concise **Parent Speaker Notes** (with Vietnamese support if bilingual mode is selected) so the parent knows exactly what to say and ask.'
      ].join('\n'),
      reading: [
        'FORMAT: **Levelled Reading Passage & Comprehension Pack**',
        '- Write an original, engaging reading text tailored to Cambridge Primary Stage 5/6 ESL learners (~180–320 words depending on session length and working level) that naturally connects to the topic.',
        '- Include:',
        '  1. **Pre-Reading Vocabulary Box** (5–6 key words from the text).',
        '  2. **The Reading Text** (clear paragraphs, British English spelling, rich yet accessible phrasing).',
        '  3. **Comprehension Questions** progressing through: Literal (find it in the text) → Vocabulary in Context → Inference ("Why do you think...?") → 1 short Personal/Writing Response.',
        '  4. **Parent Answer Key** with exact evidence quotes from the text.'
      ].join('\n'),
      parent_guide: [
        'FORMAT: **Parent Home Coaching Guide**',
        '- Write a warm, practical, jargon-free guide empowering a Vietnamese parent to support their child at home (even if the parent is not a fluent English speaker):',
        '  1. **What Your Child Is Learning** (clear overview in English + Vietnamese).',
        '  2. **How Cambridge Teaches This Step-by-Step** (1–2 crystal-clear worked examples so the parent uses the same method as school).',
        '  3. **3 Common Mistakes & How to Gently Help** (specifically highlighting English-language or conceptual traps for Vietnamese learners).',
        '  4. **5-Minute Everyday Home Practice** (3 quick oral questions or mini-activities parents can do at the dinner table or in the car — with expected answers).',
        '  5. **Encouraging Phrases** (useful positive English & Vietnamese prompts to boost confidence without giving away the answer).'
      ].join('\n')
    }[state.resourceType];

    // Theme line
    let themeLine = '';
    if (customThemeText) {
      themeLine = `- Engaging Theme: Weave in examples, names, and scenarios inspired by **"${customThemeText}"** to make the practice fun and motivating for the child.`;
    } else if (themeObj && themeObj.id !== 'none') {
      themeLine = `- Engaging Theme: Weave in kid-friendly scenarios and examples around **${themeObj.en}** to boost engagement.`;
    }

    // Scaffolds list
    const scaffoldPrompts = {
      worked_example: 'Include a clear, step-by-step **Worked Example** before the child attempts independent questions.',
      word_bank: 'Include a helpful **Key Vocabulary / Word Bank** box with key Cambridge terms.',
      answer_key: 'Include a complete **Parent Answer Key** at the end with brief explanations (not just final answers).',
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
      `Act as an experienced Cambridge Primary teacher in Vietnam creating a high-quality home learning resource for a parent to use with their child.`,
      ``,
      `### STUDENT & CURRICULUM PROFILE`,
      `- Learner: Vietnamese ESL student studying Cambridge Primary (${ageRange}).`,
      `- Subject: **Cambridge Primary ${subjObj.en}**`,
      `- Topic: **${topicTitle}**${foundUnit ? ` (${foundUnit.unitEn})` : ''}`,
      extraFocusText ? `- Specific Parent Note / Focus Area: **${extraFocusText}**` : null,
      `- ${levelGuidance}`,
      `- ${challengeGuidance}`,
      `- ${lengthGuidance}`,
      themeLine || null,
      ``,
      `### RESOURCE SPECIFICATION`,
      resourceBlueprint,
      ``,
      `### LANGUAGE & QUALITY STANDARDS`,
      languageBlock,
      `- Use **British English** spelling, grammar terminology, and metric units (cm, m, kg, °C, £/VND where appropriate) throughout.`,
      `- Double-check every mathematical calculation, scientific fact, and grammar answer so there are zero errors.`,
      activeScaffolds ? `\n### REQUIRED LEARNING SUPPORTS\n${activeScaffolds}` : null,
      ``,
      `Please create the complete resource cleanly now, ready to use straight away.`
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
    document.getElementById('launchButtonsLabel').innerHTML = uiHtml('launchButtonsLabel', '·');

    document.getElementById('openGeminiText').innerHTML = uiHtml('openGemini', '/');
    document.getElementById('openGeminiSub').innerHTML = uiHtml('openGeminiSub');
    document.getElementById('openChatGPTText').innerHTML = uiHtml('openChatGPT', '/');
    document.getElementById('openChatGPTSub').innerHTML = uiHtml('openChatGPTSub');
    document.getElementById('openClaudeText').innerHTML = uiHtml('openClaude', '/');
    document.getElementById('openClaudeSub').innerHTML = uiHtml('openClaudeSub');
    document.getElementById('copyPromptText').innerHTML = uiHtml('copyPromptBtn', '/');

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
    const tipKey = state.resourceType === 'webapp'
      ? 'aiTipWebApp'
      : state.resourceType === 'worksheet'
        ? 'aiTipWorksheet'
        : 'aiTipDefault';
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
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal();
        toolsMenu.classList.remove('open');
        toolsTrigger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  bindEvents();
  renderAll();
})();
