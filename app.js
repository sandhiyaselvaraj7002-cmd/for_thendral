// Base endpoints for the parallel Aruljohn database repositories
const TAMIL_REPO_URL = "https://raw.githubusercontent.com/aruljohn/Bible-tamil/master";
const KJV_REPO_URL = "https://raw.githubusercontent.com/aruljohn/Bible-niv/main";

// Comprehensive Bilingual Metadata Configuration matching filenames exactly
const bibleMetadata = {
  "Genesis": { name: "ஆதியாகமம்", engName: "Genesis", chapters: 50 },
  "Exodus": { name: "யாத்திராகமம்", engName: "Exodus", chapters: 40 },
  "Leviticus": { name: "லேவியராகமம்", engName: "Leviticus", chapters: 27 },
  "Numbers": { name: "எண்ணாகமம்", engName: "Numbers", chapters: 36 },
  "Deuteronomy": { name: "உபாகமம்", engName: "Deuteronomy", chapters: 34 },
  "Joshua": { name: "யோசுவா", engName: "Joshua", chapters: 24 },
  "Judges": { name: "நியாயாதிபதிகள்", engName: "Judges", chapters: 21 },
  "Ruth": { name: "ரூத்", engName: "Ruth", chapters: 4 },
  "1 Samuel": { name: "1 சாமுவேல்", engName: "1 Samuel", chapters: 31 },
  "2 Samuel": { name: "2 சாமுவேல்", engName: "2 Samuel", chapters: 24 },
  "1 Kings": { name: "1 இராஜாக்கள்", engName: "1 Kings", chapters: 22 },
  "2 Kings": { name: "2 இராஜாக்கள்", engName: "2 Kings", chapters: 25 },
  "1 Chronicles": { name: "1 நாளாகமம்", engName: "1 Chronicles", chapters: 29 },
  "2 Chronicles": { name: "2 நாளாகமம்", engName: "2 Chronicles", chapters: 36 },
  "Ezra": { name: "எஸ்றா", engName: "Ezra", chapters: 10 },
  "Nehemiah": { name: "நெகேமியா", engName: "Nehemiah", chapters: 13 },
  "Esther": { name: "எஸ்தர்", engName: "Esther", chapters: 10 },
  "Job": { name: "யோபு", engName: "Job", chapters: 42 },
  "Psalms": { name: "சங்கீதம்", engName: "Psalms", chapters: 150 },
  "Proverbs": { name: "நீதிமொழிகள்", engName: "Proverbs", chapters: 31 },
  "Ecclesiastes": { name: "பிரசங்கி", engName: "Ecclesiastes", chapters: 12 },
  "Song of Solomon": { name: "உன்னதப்பாட்டு", engName: "Song of Solomon", chapters: 8 },
  "Isaiah": { name: "ஏசாயா", engName: "Isaiah", chapters: 66 },
  "Jeremiah": { name: "எரேமியா", engName: "Jeremiah", chapters: 52 },
  "Lamentations": { name: "புலம்பல்", engName: "Lamentations", chapters: 5 },
  "Ezekiel": { name: "எசேக்கியேல்", engName: "Ezekiel", chapters: 48 },
  "Daniel": { name: "தானியேல்", engName: "Daniel", chapters: 12 },
  "Hosea": { name: "ஓசியா", engName: "Hosea", chapters: 14 },
  "Joel": { name: "யோவேல்", engName: "Joel", chapters: 3 },
  "Amos": { name: "ஆமோஸ்", engName: "Amos", chapters: 9 },
  "Obadiah": { name: "ஒபதியா", engName: "Obadiah", chapters: 1 },
  "Jonah": { name: "யோனா", engName: "Jonah", chapters: 4 },
  "Micah": { name: "மீகா", engName: "Micah", chapters: 7 },
  "Nahum": { name: "நாகூம்", engName: "Nahum", chapters: 3 },
  "Habakkuk": { name: "ஆபகூக்", engName: "Habakkuk", chapters: 3 },
  "Zephaniah": { name: "செப்பனியா", engName: "Zephaniah", chapters: 3 },
  "Haggai": { name: "ஆகாய்", engName: "Haggai", chapters: 2 },
  "Zechariah": { name: "சகரியா", engName: "Zechariah", chapters: 14 },
  "Malachi": { name: "மல்கியா", engName: "Malachi", chapters: 4 },
  
  "Matthew": { name: "மத்தேயு", engName: "Matthew", chapters: 28 },
  "Mark": { name: "மாற்கு", engName: "Mark", chapters: 16 },
  "Luke": { name: "லூக்கா", engName: "Luke", chapters: 24 },
  "John": { name: "யோவான்", engName: "John", chapters: 21 },
  "Acts": { name: "அப்போஸ்தலர் நடபடிகள்", engName: "Acts", chapters: 28 },
  "Romans": { name: "ரோமர்", engName: "Romans", chapters: 16 },
  "1 Corinthians": { name: "1 கொரிந்தியர்", engName: "1 Corinthians", chapters: 16 },
  "2 Corinthians": { name: "2 கொரிந்தியர்", engName: "2 Corinthians", chapters: 13 },
  "Galatians": { name: "கலாத்தியர்", engName: "Galatians", chapters: 6 },
  "Ephesians": { name: "எபேசியர்", engName: "Ephesians", chapters: 6 },
  "Philippians": { name: "பிலிப்பியர்", engName: "Philippians", chapters: 6 },
  "Colossians": { name: "கொলোசெயர்", engName: "Colossians", chapters: 4 },
  "1 Thessalonians": { name: "1 தெசலோனிக்கேயர்", engName: "1 Thessalonians", chapters: 5 },
  "2 Thessalonians": { name: "2 தெசலோனிக்கேயர்", engName: "2 Thessalonians", chapters: 3 },
  "1 Timothy": { name: "1 தீமோத்தேயு", engName: "1 Timothy", chapters: 6 },
  "2 Timothy": { name: "2 தீமோத்தேயு", engName: "2 Timothy", chapters: 6 },
  "Titus": { name: "தீத்து", engName: "Titus", chapters: 3 },
  "Philemon": { name: "பிலேமோன்", engName: "Philemon", chapters: 1 },
  "Hebrews": { name: "எபிரெயர்", engName: "Hebrews", chapters: 13 },
  "James": { name: "யாக்கோபு", engName: "James", chapters: 5 },
  "1 Peter": { name: "1 பேதுரு", engName: "1 Peter", chapters: 5 },
  "2 Peter": { name: "2 பேதுரு", engName: "2 Peter", chapters: 3 },
  "1 John": { name: "1 யோவான்", engName: "1 John", chapters: 5 },
  "2 John": { name: "2 யோவான்", engName: "2 John", chapters: 1 },
  "3 John": { name: "3 யோவான்", engName: "3 John", chapters: 1 },
  "Jude": { name: "யூதா", engName: "Jude", chapters: 1 },
  "Revelation": { name: "வெளிப்படுத்தின விசேஷம்", engName: "Revelation", chapters: 22 }
};

// UI DOM References
const langViewSelect = document.getElementById('lang-view-select');
const bookSelect = document.getElementById('book-select');
const chapterSelect = document.getElementById('chapter-select');
const chapterTitle = document.getElementById('chapter-title');
const scriptureContent = document.getElementById('scripture-content');
const themeBtn = document.getElementById('theme-btn');
const todoListContainer = document.getElementById('todo-list');

// In-Memory runtime buffer cache
let cachedTamilData = null;
let cachedEnglishData = null;

// Tab panel view management switching
document.getElementById('nav-reader').addEventListener('click', (e) => togglePanels(e, 'view-reader'));
document.getElementById('nav-plan').addEventListener('click', (e) => togglePanels(e, 'view-plan'));

function togglePanels(event, targetView) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.view-panel').forEach(p => p.classList.add('hidden'));
  event.target.classList.add('active');
  document.getElementById(targetView).classList.remove('hidden');
}

// Dark Mode setup configurations
if (localStorage.getItem('bilingual_theme_dark') === 'yes') {
  document.documentElement.setAttribute('data-theme', 'dark');
  themeBtn.textContent = '☀️';
}
themeBtn.addEventListener('click', () => {
  let isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('bilingual_theme_dark', isDark ? 'no' : 'yes');
  themeBtn.textContent = isDark ? '🌙' : '☀️';
});

// Parallel dynamic data pipeline loader
async function fetchAndRenderBilingualSource(selectedBookKey, chapterNum) {
  scriptureContent.innerHTML = "<p class='text-english'>Loading parallel datasets...</p>";
  
  const encodedBook = encodeURIComponent(selectedBookKey);
  
  try {
    // Simultaneously request both target endpoints
    const [resTamil, resEnglish] = await Promise.all([
      fetch(`${TAMIL_REPO_URL}/${encodedBook}.json`),
      fetch(`${KJV_REPO_URL}/${encodedBook}.json`)
    ]);

    cachedTamilData = resTamil.ok ? await resTamil.json() : null;
    cachedEnglishData = resEnglish.ok ? await resEnglish.json() : null;

    buildChapterDropdownList(selectedBookKey);
    chapterSelect.value = chapterNum;

    renderCurrentBilingualChapter(chapterNum, selectedBookKey);

  } catch (err) {
    scriptureContent.innerHTML = "<p style='color:red; font-weight:600;'>Error connecting to translation hubs. Please check network settings.</p>";
    console.error(err);
  }
}

// Robust text extraction engine capable of handling strings, object maps, or object structures
function renderCurrentBilingualChapter(chapterNum, bookKey) {
  scriptureContent.innerHTML = "";
  const currentMode = langViewSelect.value;
  
  const meta = bibleMetadata[bookKey];
  chapterTitle.textContent = `${meta.name} ${chapterNum} / ${meta.engName} ${chapterNum}`;

  const chapterIdx = parseInt(chapterNum) - 1;
  
  // Safely grab structural verse arrays
  const tamilVerses = cachedTamilData && cachedTamilData.chapters?.[chapterIdx]?.verses || [];
  const englishVerses = cachedEnglishData && cachedEnglishData.chapters?.[chapterIdx]?.verses || [];
  
  // Map Tamil structure dynamically by tracking real verse identity
  const tamilMap = {};
  tamilVerses.forEach((v, idx) => {
    const vNum = (typeof v === 'object' && v !== null && v.verse) ? parseInt(v.verse) : (idx + 1);
    let text = "";
    if (typeof v === 'string') {
      text = v;
    } else if (typeof v === 'object' && v !== null) {
      text = v.text || v.verse_text || Object.values(v)[0] || ""; 
    }
    tamilMap[vNum] = text;
  });

  // Map English structural mutations (handles variations in 1 Samuel, 2 Kings, etc.)
  const englishMap = {};
  englishVerses.forEach((v, idx) => {
    const vNum = (typeof v === 'object' && v !== null && v.verse) ? parseInt(v.verse) : (idx + 1);
    
    let text = "";
    if (typeof v === 'string') {
      text = v;
    } else if (typeof v === 'object' && v !== null) {
      text = v.text || v.verse_text || "";
      
      // Fallback fallback selector map iteration
      if (!text) {
        const keys = Object.keys(v);
        const textKey = keys.find(k => k !== 'verse');
        if (textKey) text = v[textKey];
      }
    }
    englishMap[vNum] = text;
  });

  // Determine standard baseline loop scale threshold
  const allVerseNumbers = [...Object.keys(tamilMap), ...Object.keys(englishMap)].map(Number);
  const maxVerseNumber = allVerseNumbers.length > 0 ? Math.max(...allVerseNumbers) : 0;

  // Layout presentation delivery engine loop
  for (let vNum = 1; vNum <= maxVerseNumber; vNum++) {
    const tamilText = tamilMap[vNum] || "";
    const englishText = englishMap[vNum] || "";

    if (!tamilText && !englishText) continue;

    const rowWrapper = document.createElement('div');
    rowWrapper.className = `verse-row ${currentMode === 'parallel' ? 'layout-parallel' : ''}`;

    let innerContentHTML = `<span class="verse-num">${vNum}</span>`;
    innerContentHTML += `<div class="verse-split-container">`;

    if (currentMode === 'tamil' || currentMode === 'parallel') {
      innerContentHTML += `<div class="text-tamil">${tamilText || '<span style="color:var(--text-muted); font-style:italic;">(இந்த வசனம் இப்பகுதியில் இல்லை)</span>'}</div>`;
    }
    if (currentMode === 'english' || currentMode === 'parallel') {
      innerContentHTML += `<div class="text-english">${englishText || '<span style="color:var(--text-muted); font-style:italic;">(Verse not present in this chapter version)</span>'}</div>`;
    }

    innerContentHTML += `</div>`;
    rowWrapper.innerHTML = innerContentHTML;
    scriptureContent.appendChild(rowWrapper);
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function buildChapterDropdownList(bookKey) {
  const count = bibleMetadata[bookKey].chapters;
  chapterSelect.innerHTML = "";
  for(let index = 1; index <= count; index++) {
    const optionNode = document.createElement('option');
    optionNode.value = index;
    optionNode.textContent = `Chapter / அதிகாரம் ${index}`;
    chapterSelect.appendChild(optionNode);
  }
}

// Global reading plan tracking system setup
function buildBibleChecklist() {
  todoListContainer.innerHTML = "";
  const progress = JSON.parse(localStorage.getItem('bilingual_bible_progress')) || {};
  let globalDay = 1;

  for (const [bookKey, info] of Object.entries(bibleMetadata)) {
    const sectionHeader = document.createElement('div');
    sectionHeader.style.cssText = "font-weight:700; font-size:1rem; color:var(--text-muted); margin: 1.6rem 0 0.5rem 0.4rem; padding-bottom:0.3rem; border-bottom:1px dashed var(--border-color);";
    sectionHeader.textContent = `${info.name} (${info.engName})`;
    todoListContainer.appendChild(sectionHeader);

    for (let ch = 1; ch <= info.chapters; ch++) {
      const key = `${bookKey}_Ch_${ch}`;
      const checked = progress[key] ? 'checked' : '';
      const cardClass = progress[key] ? 'completed' : '';

      const card = document.createElement('div');
      card.className = `todo-card ${cardClass}`;
      card.id = `card-node-${key}`;
      card.innerHTML = `
        <div class="todo-info">
          <span class="todo-day">Day ${globalDay}</span>
          <span class="todo-reading">${info.name} - ${ch}</span>
        </div>
        <div class="checkbox-wrapper">
          <input type="checkbox" data-storage-key="${key}" ${checked} onchange="processCheckAction(this, event)">
        </div>
      `;

      card.addEventListener('click', (e) => {
        if(e.target.type !== 'checkbox') {
          bookSelect.value = bookKey;
          chapterSelect.value = ch;
          fetchAndRenderBilingualSource(bookKey, ch);
          document.getElementById('nav-reader').click();
        }
      });

      todoListContainer.appendChild(card);
      globalDay++;
    }
  }
}

window.processCheckAction = function(target, event) {
  event.stopPropagation();
  const storageKey = target.getAttribute('data-storage-key');
  const cardElement = document.getElementById(`card-node-${storageKey}`);
  const progress = JSON.parse(localStorage.getItem('bilingual_bible_progress')) || {};

  if(target.checked) {
    progress[storageKey] = true;
    cardElement.classList.add('completed');
  } else {
    delete progress[storageKey];
    cardElement.classList.remove('completed');
  }
  localStorage.setItem('bilingual_bible_progress', JSON.stringify(progress));
};

// Layout configurations user event change triggers
bookSelect.addEventListener('change', () => fetchAndRenderBilingualSource(bookSelect.value, 1));
chapterSelect.addEventListener('change', () => renderCurrentBilingualChapter(chapterSelect.value, bookSelect.value));
langViewSelect.addEventListener('change', () => renderCurrentBilingualChapter(chapterSelect.value, bookSelect.value));

// Bootstrap application configuration settings
fetchAndRenderBilingualSource('Psalms', 1);
buildBibleChecklist();

// Register Service Worker for PWA compliance and offline functionality
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => console.log("[Service Worker] Registered successfully:", reg.scope))
      .catch((err) => console.error("[Service Worker] Registration failed:", err));
  });
}