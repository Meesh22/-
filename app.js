(() => {
  'use strict';

  const DAY_TITLES = [
    'البداية الحلوة',
    'أصدقاء الكتاب',
    'رحلة الحكايات',
    'فرسان الكلمات',
    'مستكشفو الصفحات',
    'لغز الشخصية',
    'حكاية قصيرة',
    'تحدّي القراءة',
    'نؤلّف حكاية',
    'مكتبة الفريق',
    'يوم التتويج'
  ];

  const DEFAULT_SENTENCES = [
    { text: 'الكتاب صديق وفيّ', level: 'easy' },
    { text: 'نلعب معاً ونجمع النقاط', level: 'easy' },
    { text: 'الحكاية تبدأ بسطر واحد', level: 'easy' },
    { text: 'كل يوم نكتشف كلمة جديدة', level: 'easy' },
    { text: 'الطفل القارئ يحب الحكايات الجميلة', level: 'medium' },
    { text: 'في المكتبة نقرأ قصصاً ممتعة كل يوم', level: 'medium' },
    { text: 'أصدقاء القراءة يتشاركون القصص الجميلة', level: 'medium' },
    { text: 'نادي الطفل القارئ مكان ممتع للجميع', level: 'medium' },
    { text: 'عندما نفتح كتاباً جديداً نكتشف عالماً مليئاً بالمغامرات', level: 'hard' },
    { text: 'كل حكاية جميلة تبدأ بفكرة صغيرة ثم تكبر بخيالنا', level: 'hard' }
  ];

  const DEFAULT_WORDS = [
    { word: 'كتاب', clue: 'نقرأ فيه الحكايات والقصص', level: 'easy' },
    { word: 'قلم', clue: 'نكتب به على الورقة', level: 'easy' },
    { word: 'نجمة', clue: 'تلمع في السماء ليلاً', level: 'easy' },
    { word: 'صديق', clue: 'من يحبنا ويلعب معنا', level: 'easy' },
    { word: 'حكاية', clue: 'قصة جميلة ترويها لنا', level: 'medium' },
    { word: 'مكتبة', clue: 'مكان تجتمع فيه الكتب', level: 'medium' },
    { word: 'صفحة', clue: 'ورقة من داخل الكتاب', level: 'medium' },
    { word: 'خيال', clue: 'نطير به في عالم القصص', level: 'medium' },
    { word: 'مغامرة', clue: 'رحلة مليئة بالمفاجآت', level: 'hard' },
    { word: 'مؤلف', clue: 'من يكتب الكتب والحكايات', level: 'hard' },
    { word: 'قارئ', clue: 'من يحب القراءة ويتعلّم منها', level: 'hard' },
    { word: 'معرفة', clue: 'ما نكتسبه بالقراءة والتعلّم', level: 'hard' }
  ];


  const ORIGINAL_ART = {
    sentence: { title: 'عالم ورشة الحكايات', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="90" cy="62" r="48" fill="#C4A449" fill-opacity="0.12"/>
        <line x1="42" y1="0" x2="42" y2="34" stroke="#B99648" stroke-opacity="0.7"/>
        <path d="M34 34h16l-2 22H36l-2-22Z" fill="#E9C97E" fill-opacity="0.35" stroke="#C4A449"/>
        <circle cx="42" cy="46" r="4" fill="#F4D78D"/>
        <path d="M36 92c22-10 44-9 54 2v28c-10-11-32-12-54-2V92Z" fill="#FDF6E3" stroke="#D4B67C" stroke-width="1.4"/>
        <path d="M144 92c-22-10-44-9-54 2v28c10-11 32-12 54-2V92Z" fill="#F8EED5" stroke="#D4B67C" stroke-width="1.4"/>
        <path d="M32 96c22-10 46-9 58 2v30c-12-11-36-12-58-2V96Z" fill="#C8954E"/>
        <path d="M148 96c-22-10-46-9-58 2v30c12-11 36-12 58-2V96Z" fill="#B98541"/>
        <g stroke="#D6C39C" stroke-width="1.7" stroke-linecap="round">
          <path d="M44 104c12-5 25-5 35 1M44 112c12-5 25-5 35 1"/>
          <path d="M101 105c12-6 25-6 35-1M101 113c12-6 25-6 35-1"/>
        </g>
        <text x="104" y="34" font-family="Amiri, serif" font-size="17" font-weight="700" fill="#C4A449" transform="rotate(10 104 34)">حكاية</text>
        <text x="62" y="32" font-family="Amiri, serif" font-size="15" font-weight="700" fill="#35746C" transform="rotate(-10 62 32)">كلمة</text>
        <path d="M132 54l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#E4C77B"/>
        <circle cx="150" cy="26" r="2" fill="#E4C77B"/>
        <circle cx="72" cy="16" r="1.8" fill="#E4C77B"/>
      </svg>` },
    'word-order': { title: 'عالم حديقة الحروف', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="138" cy="30" r="16" fill="#E9D98A" fill-opacity="0.55"/>
        <path d="M16 108h148" stroke="#8EB274" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 108V64" stroke="#4A7A46" stroke-width="3" stroke-linecap="round"/>
        <path d="M90 82C90 66 103 56 118 56c0 14-10 26-28 26Z" fill="#A5CC8C" stroke="#4A7A46" stroke-width="1.5"/>
        <path d="M90 90C90 77 80 67 66 67c0 12 8 23 24 23Z" fill="#C4DEAA" stroke="#4A7A46" stroke-width="1.5"/>
        <g font-family="Amiri, serif" font-weight="700" font-size="19" fill="#2E5B36">
          <text x="36" y="70" transform="rotate(-12 36 70)">ك</text>
          <text x="126" y="92" transform="rotate(10 126 92)">ت</text>
          <text x="66" y="38" transform="rotate(8 66 38)">ا</text>
          <text x="136" y="62" transform="rotate(-8 136 62)">ب</text>
        </g>
        <path d="M54 50l2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" fill="#E9D98A"/>
      </svg>` },
    'letter-catch': { title: 'عالم سماء الحروف', art: `<svg viewBox="0 0 180 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="128" cy="34" r="18" fill="#F0D794" fill-opacity="0.9"/>
        <circle cx="135" cy="30" r="15" fill="#1B4A5A"/>
        <path d="M44 16l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5 2.5-7Z" fill="#F0D794"/>
        <circle cx="88" cy="24" r="2" fill="#F0D794"/>
        <circle cx="158" cy="74" r="2" fill="#F0D794"/>
        <g font-family="Amiri, serif" font-weight="700" font-size="20" fill="#FFF9EA">
          <rect x="30" y="54" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="47" y="79" text-anchor="middle">ك</text>
          <rect x="78" y="78" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="95" y="103" text-anchor="middle">ت</text>
          <rect x="122" y="58" width="34" height="34" rx="9" fill="#F0D794" fill-opacity="0.25" stroke="#F0D794"/>
          <text x="139" y="83" text-anchor="middle">ا</text>
        </g>
      </svg>` }
  };

  const DAYS = 11;
  const LEVELS = ['الأول', 'الثاني', 'الثالث'];
  const OLD_LEVELS = ['easy', 'medium', 'hard'];
  const STORAGE = 'kid_reader_club_state_v1';
  const LOCK = 'kid_reader_club_supervisor_v1';
  const SECTIONS = {interactive:'المسابقات التفاعلية',reading:'المسابقات القرائية',individual:'القراءة الفردية',achievement:'ملف الإنجاز'};
  const READING = [
    {key:'story', name:'قراءة القصة', icon:'book', note:'اقرؤوا القصة معًا، وانتبهوا للشخصيات والأحداث.'},
    {key:'questions', name:'الإجابة عن الأسئلة', icon:'quiz', note:'ارجعوا إلى القصة وناقشوا الإجابات مع مجموعتكم.'},
    {key:'retell', name:'القصة بأسلوبك', icon:'pen', note:'أعيدوا رواية القصة بكلماتكم مع ترتيب أحداثها.'}
  ];
  const GAMES = [
    {id:'sentence-builder', type:'sentence', title:'تركيب الجمل', desc:'رتّب الكلمات لتعود الجملة إلى سطرها.', icon:'pen', mood:'sand', bank:'sentences', duration:90, points:5},
    {id:'word-order', type:'word-order', title:'رتّب الحروف', desc:'اقرأ اللغز ورتّب الحروف لتكتمل الكلمة.', icon:'leaf', mood:'leaf', bank:'words', duration:75, points:5},
    {id:'letter-catch', type:'letter-catch', title:'التقط الحروف', desc:'اختر من الحروف العشرة وأكمل المربعات الناقصة.', icon:'star', mood:'sky', bank:'words', duration:60, points:5},
    {id:'memory', type:'memory', title:'لعبة الذاكرة', desc:'اقلب البطاقات واعثر على أزواج الكلمات المتطابقة.', icon:'cards', mood:'plum', bank:'memory', duration:90, points:5},
    {id:'synonyms', type:'synonyms', title:'مسابقة المرادفات', desc:'اختر الكلمة الأقرب في المعنى.', icon:'quiz', mood:'sand', bank:'synonyms', duration:60, points:5},
    {id:'speed', type:'speed', title:'مسابقة أسرع قراءة', desc:'اقرؤوا النص بصوت مسموع. يقيس المشرف الوقت والدقة.', icon:'timer', mood:'leaf', bank:'passages', duration:60, points:5}
  ];
  const GAME_BY_ID = Object.fromEntries(GAMES.map(g => [g.id, g]));
  const BANKS = {
    sentences: {name:'تركيب الجمل', fields:[['text','الجملة']], defaults:DEFAULT_SENTENCES},
    words: {name:'بنك الحروف المشترك', fields:[['word','الكلمة'],['clue','اللغز أو الوصف']], defaults:DEFAULT_WORDS},
    memory: {name:'الذاكرة', fields:[['text','كلمات الجولة (٤ إلى ٨، افصل بينها بفاصلة)']], defaults:[
      {text:'كتاب، قمر، باب، نجم',level:'easy'}, {text:'قلم، شمس، بيت، زهرة',level:'easy'}, {text:'حصان، غيمة، مطر، شجرة',level:'easy'},
      {text:'مكتبة، حكاية، مركب، صديق، صفحة',level:'medium'}, {text:'حديقة، طائر، فراشة، جدول، بذرة',level:'medium'},
      {text:'مغامرة، مخطوطة، اكتشاف، رواية، معرفة، مدينة',level:'hard'}, {text:'مجرة، محيط، متحف، أسطورة، جزيرة، خريطة',level:'hard'}]},
    synonyms: {name:'المرادفات', fields:[['word','الكلمة'],['answer','المرادف الصحيح'],['choices','إجابتان بديلتان على الأقل، مفصولتان بفاصلة']], defaults:[
      {word:'فرِح',answer:'سعيد',choices:'حزين، خائف، هادئ',level:'easy'}, {word:'سريع',answer:'عاجل',choices:'بطيء، ثقيل، قصير',level:'easy'},
      {word:'صديق',answer:'رفيق',choices:'ضيف، جار، تلميذ',level:'easy'}, {word:'واسع',answer:'فسيح',choices:'ضيّق، عالٍ، قريب',level:'medium'},
      {word:'أنجز',answer:'أتمّ',choices:'أجّل، نسي، بدأ',level:'medium'}, {word:'اقترب',answer:'دنا',choices:'ابتعد، لبث، غاب',level:'medium'},
      {word:'تأمّل',answer:'تدبّر',choices:'تجاهل، تعجّل، تراجع',level:'hard'}, {word:'ازدهر',answer:'نما',choices:'تلاشى، هبط، تعثّر',level:'hard'},
      {word:'يزخر',answer:'يمتلئ',choices:'ينقص، ينتهي، يهدأ',level:'hard'}]},
    passages: {name:'نصوص أسرع قراءة', fields:[['text','النص المقروء']], defaults:[
      {text:'فتحت ريم كتابًا صغيرًا. قرأت فيه قصة عن عصفور عاد إلى عشه قبل المطر. ثم حدّثت صديقتها عما قرأت.',level:'easy'},
      {text:'خرج سالم إلى الحديقة. سقى شجرة صغيرة وجلس تحتها يقرأ. عاد بعد أسبوع فوجد على أغصانها أوراقًا جديدة.',level:'easy'},
      {text:'في آخر المكتبة ركن صغير يطل على حديقة المدرسة. جلست هند هناك تقرأ قصة عجيبة، ثم لاحظت عصفورًا يبني عشّه غصنًا غصنًا. فكّرت أن الصبر يجمع الأشياء الصغيرة حتى تصبح شيئًا كبيرًا.',level:'medium'},
      {text:'رسم مازن خريطة بسيطة للحي، ووضع عليها علامة عند كل مكان يحب زيارته. حين وصل إلى المكتبة وجدها تستقبل الأطفال لحكاية جديدة، فعاد في المساء ومعه قصة يقرؤها لأخته.',level:'medium'},
      {text:'لم يكن في الصندوق كنز من ذهب، بل رسائل كتبها أطفال الحي قبل سنوات. وصف بعضهم الألعاب التي جمعَتهم، وكتب آخرون أسماء الكتب التي تبادلوها في المكتبة. قرأت ليلى الرسائل، ثم اقترحت على أصدقائها أن يضيفوا رسالة جديدة تحكي عن يومهم.',level:'hard'},
      {text:'وجد فهد في دفتر الرحلات خريطة ناقصة. لم يَرَ على الخريطة سوى طريق ينتهي بشجرة كبيرة وسهم يشير إلى الشمال. اقترح على أصدقائه المقارنة بين الوصف وما يرونه في الطريق، فاكتشفوا عند المنعطف جسرًا صغيرًا لم يرسمه صاحب الخريطة.',level:'hard'}]}
  };
  const ICONS = {
    book:'<path d="M12 6c-3-2.2-6-2.4-9-1v13c3-1.4 6-1.2 9 1 3-2.2 6-2.4 9-1V5c-3-1.4-6-1.2-9 1Zm0 0v13M6 8h3m-3 3h3m6-3h3m-3 3h3"/>',
    games:'<path d="M6 8h12a4 4 0 0 1 4 4l-1 4a2.2 2.2 0 0 1-3.8 1l-2.3-2.2H9.1L6.8 17A2.2 2.2 0 0 1 3 16l-1-4a4 4 0 0 1 4-4Zm2 1.8v5m-2.5-2.5h5m6-.9h.1m2 2.1h.1"/>',
    quiz:'<path d="M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm3.5 4.6a2.7 2.7 0 0 1 5.2.8c0 2-2.7 2-2.7 3.8m0 3h.01"/>',
    pen:'<path d="m15.4 5.6 3 3M5 15.7 15.9 4.8a2.1 2.1 0 0 1 3 3L8 18.7l-4 1 1-4ZM12 20h8"/>',
    trophy:'<path d="M8 4h8v6.8a4 4 0 1 1-8 0V4Zm0 2H4v2.7a3 3 0 0 0 4 2.9m8-5.6h4v2.7a3 3 0 0 1-4 2.9M12 15v5m-4 0h8"/>',
    calendar:'<path d="M5 6h14a2 2 0 0 1 2 2v11H3V8a2 2 0 0 1 2-2Zm3-2v4m8-4v4M3 10h18m-13 4h3m2 0h3"/>',
    file:'<path d="M6 3h8l4 4v14H6V3Zm7 0v5h5m-9 5h6m-6 4h6"/>',
    star:'<path d="m12 3 2.6 5.7 6.2.7-4.6 4.2 1.3 6.2-5.5-3.1-5.5 3.1 1.3-6.2L3.2 9.4l6.2-.7L12 3Z"/>',
    cards:'<path d="m4 7 8-3 4 12-8 3L4 7Zm11-1h5v14h-8v-2m-3.1-8.2 2.2 1.15m-1.7-1.55-1.15 2.2"/>',
    leaf:'<path d="M12 21v-6m0 2c-5 0-8-2.5-8-7 5 0 8 2.5 8 7Zm0-2c0-5.8 2.5-9 8-10 0 6-3 9-8 10Z"/>',
    timer:'<path d="M10 3h4m-2 0v3m5.5 1.5 1-1M12 10v4l2 1m5-1a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>',
    back:'<path d="M4 12h16m-6-6 6 6-6 6"/>'
  };
  const HOME = [
    ['program','التعريف بالبرنامج','١١ يومًا مع القراءة','book','leaf'],
    ['interactive',SECTIONS.interactive,'ألغاز وألعاب وتحدّيات','games','sand'],
    ['reading',SECTIONS.reading,'اقرأ القصة وناقشها','quiz','sky'],
    ['individual',SECTIONS.individual,'وقت لكل قارئ مع كتابه','pen','plum'],
    ['results','النتائج','ترتيب المجموعات ودرجاتها','trophy','gold']
  ];
  const POINT_KEYS = ['interactive','story','questions','retell','individual','achievement'];
  const FIXED = POINT_KEYS.slice(1);
  const STRATEGIES = {difficulty:'صعوبة الكلمات',time:'المدة',count:'عدد الأسئلة'};
  const $ = s => document.querySelector(s);
  const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const num = n => Number(n).toLocaleString('ar-SA-u-nu-arab', {useGrouping:false,maximumFractionDigits:2});
  const uid = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
  const clamp = (n, min, max, fallback) => n !== '' && n != null && Number.isFinite(Number(n)) ? Math.min(max, Math.max(min, Math.trunc(Number(n)))) : fallback;
  const clean = (n, max=100) => String(n ?? '').trim().slice(0,max);
  const icon = name => `<svg class="club-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;
  const btn = (label, action, attrs='', cls='btn') => `<button type="button" class="${cls}" data-do="${action}" ${attrs}>${label}</button>`;
  const words = t => t.trim().split(/\s+/u);
  const letters = t => [...t.normalize('NFC').replace(/[\p{Mark}\s]/gu,'')];
  const csv = t => [...new Set(t.split(/[،,]/u).map(w => w.trim()).filter(Boolean))];
  const sum = nums => nums.reduce((a,b) => a+b,0);
  const attr = (k,v) => `data-${k}="${esc(v)}"`;
  const shuffled = list => {
    const copy = [...list];
    for (let i=copy.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]]; }
    return copy;
  };
  const group = id => state.groups.find(g => g.id === id);
  const blankScores = () => Object.fromEntries(POINT_KEYS.map(key => [key,0]));
  const readingTotal = g => sum(READING.map(s => g.scores[s.key]));
  const total = g => sum(POINT_KEYS.map(k => g.scores[k]));
  const sorted = () => [...state.groups].sort((a,b)=>total(b)-total(a)||a.name.localeCompare(b.name,'ar'));
  const getStored = key => { try { return localStorage.getItem(key); } catch { return null; } };
  const setStored = (key,value) => { try { localStorage.setItem(key,value); return true; } catch { return false; } };
  const parse = text => { try { return JSON.parse(text); } catch { return null; } };

  function defaults() {
    return {
      version:2,savedAt:0,currentDay:1,groups:['رواد الحكايات','أصدقاء الكتب','مستكشفو الصفحات','فرسان الكلمات'].map((name,i)=>({id:`group-${i+1}`,name,members:[],scores:blankScores()})),
      days:Object.fromEntries(DAY_TITLES.map((title,i)=>[i+1,{title,note:''}])),
      games:GAMES.map(({id,title,desc,duration,points})=>({id,title,desc,duration,points})),
      ...Object.fromEntries(Object.entries(BANKS).map(([k,b])=>[k,b.defaults.map((entry,i)=>({...entry,id:`${k}-${i+1}`}))])),
      strategy:'difficulty',times:[125,100,75],counts:[1,2,3],questions:[],story:'',history:[],customGames:[],
    };
  }
  function normalize(raw) {
    const out=defaults();
    if (!raw || typeof raw !== 'object') return out;
    out.savedAt=clamp(raw.savedAt,0,Number.MAX_SAFE_INTEGER,0);
    out.currentDay=clamp(raw.currentDay,1,DAYS,out.currentDay);
    if (Array.isArray(raw.groups)) {
      const seen=new Set();
      out.groups=raw.groups.slice(0,60).map(g=>{
        let id=clean(g?.id)||uid(); if(seen.has(id)) id=uid(); seen.add(id);
        const scores=blankScores();
        POINT_KEYS.forEach(k=>{scores[k]=clamp(g?.scores?.[k],0,999999,k==='interactive'?clamp(g?.points,0,999999,0):0);});
        return {id,name:clean(g?.name,80)||'مجموعة',members:Array.isArray(g?.members)?g.members.slice(0,100).map(m=>clean(m,80)).filter(Boolean):[],scores};
      });
    }
    for (let i=1;i<=DAYS;i++) if(raw.days?.[i]) out.days[i]={title:clean(raw.days[i].title)||out.days[i].title,note:clean(raw.days[i].note,400)};
    if(Array.isArray(raw.games)) {
      const records=raw.games;
      out.games=out.games.map(g=>{
        const old=records.find(r=>r?.id===g.id || (raw.version!==2 && r?.type===GAME_BY_ID[g.id].type));
        if(!old) return g;
        const legacy=raw.version!==2;
        return {...g,title:legacy&&g.id==='letter-catch'?g.title:clean(old.title)||g.title,desc:legacy?g.desc:clean(old.desc,250)||g.desc,duration:clamp(old.duration,1,1800,g.duration),points:clamp(old.points,0,100,g.points)};
      });
    }
    const customs=raw.version===2?raw.customGames:raw.games?.filter?.(r=>r?.type==='custom');
    if(Array.isArray(customs)) {
      const used=new Set(GAMES.map(g=>g.id));
      out.customGames=customs.slice(0,30).map(g=>{
        let id=clean(g?.id)||uid(); if(used.has(id)) id=uid(); used.add(id);
        return {id,title:clean(g?.title)||'مسابقة مضافة',desc:clean(g?.desc??g?.description,250),duration:clamp(g?.duration,1,1800,60),points:clamp(g?.points,0,100,5)};
      });
    }
    Object.entries(BANKS).forEach(([k,b])=>{
      if(!Array.isArray(raw[k])) return;
      const seen=new Set();
      out[k]=raw[k].slice(0,200).filter(v=>v!=null).map(v=>{
        let id=clean(v.id)||uid(); if(seen.has(id)) id=uid(); seen.add(id);
        const item={id,level:OLD_LEVELS.includes(v.level)?v.level:'easy',...Object.fromEntries(b.fields.map(([key])=>[key,clean(typeof v==='string'?v:v[key],key==='text'?4000:250)]))};
        return validBank(k,item)?item:null;
      }).filter(Boolean);
    });
    if(Object.hasOwn(STRATEGIES,raw.strategy)) out.strategy=raw.strategy;
    if(Array.isArray(raw.times)) out.times=out.times.map((v,i)=>clamp(raw.times[i],25,300,v));
    if(Array.isArray(raw.counts)) out.counts=out.counts.map((v,i)=>clamp(raw.counts[i],1,12,v));
    out.story=clean(raw.story,12000);
    if(Array.isArray(raw.questions)) out.questions=raw.questions.slice(0,100).filter(v=>v?.text).map(v=>({id:clean(v.id)||uid(),text:clean(v.text,500)}));
    if(Array.isArray(raw.history)) out.history=raw.history.slice(0,300).filter(x=>x?.groupId && Number.isFinite(Number(x.delta))).map(x=>({id:clean(x.id)||uid(),groupId:clean(x.groupId),key:POINT_KEYS.includes(x.key)?x.key:'interactive',delta:clamp(x.delta,-999999,999999,0),reason:clean(x.reason,160),at:clamp(x.at,0,Number.MAX_SAFE_INTEGER,0)}));
    return out;
  }
  function validBank(k,v) {
    if(k==='words') return /^[\p{Script=Arabic}\p{Mark}]{2,20}$/u.test(v.word) && letters(v.word).length>=2;
    if(k==='sentences') return v.text.length>0 && words(v.text).length>=2 && words(v.text).length<=24;
    if(k==='memory') return csv(v.text).length>=4 && csv(v.text).length<=8 && csv(v.text).every(w=>w.length<=20);
    if(k==='synonyms') return Boolean(v.word&&v.answer&&csv(v.choices).filter(w=>w!==v.answer).length>=2);
    return Boolean(v.text);
  }
  const initStored=parse(getStored(STORAGE));
  const initEmbedded=parse($('#club-embedded-data')?.textContent);
  let state=normalize(initEmbedded && (!initStored || Number(initEmbedded.savedAt)>Number(initStored.savedAt)) ? initEmbedded : initStored);
  let supervisor=false, lockVerifier=parse(getStored(LOCK)), activeDay=state.currentDay;
  let tab='setup', selectedBank='sentences', readingKey='story', showAchievementScores=false;
  let game=null, clock=null, noticeTimeout=null, documentToken=0, pdfURL=null;
  const route=()=> ['program','interactive','reading','individual','results','achievement'].includes(location.hash.slice(1))?location.hash.slice(1):'home';
  const save=()=> {state.savedAt=Date.now(); if(!setStored(STORAGE,JSON.stringify(state))) notify('لم يُحفظ التعديل في المتصفح. نزّل نسخة احتياطية من لوحة التحكم.');writeLinked();};
  function notify(text) {
    const el=$('#notice'); const receiver=document.querySelector('dialog[open]')||document.body;
    receiver.append(el);el.textContent=text;el.classList.add('visible');
    clearTimeout(noticeTimeout); noticeTimeout=setTimeout(()=>el.classList.remove('visible'),3200);
  }
  function changeScore(id,key,delta,reason) {
    const g=group(id);
    if(!supervisor||!g||!POINT_KEYS.includes(key)||!Number.isSafeInteger(delta)) return 0;
    const applied=clamp(g.scores[key]+delta,0,999999,0)-g.scores[key];
    if(!applied) return 0;
    g.scores[key]+=applied;
    state.history.unshift({id:uid(),groupId:id,key,delta:applied,reason,at:Date.now()});
    state.history=state.history.slice(0,300); save(); return applied;
  }

  function sectionTitle(title,tag,description,actions='') {
    return `<div class="section-intro"><a class="back-link" href="#home">${icon('back')}<span>الرئيسية</span></a>
      <div class="section-title-row"><div><span class="eyebrow">${tag}</span><h1 tabindex="-1" id="sectionTitle">${title}</h1><p>${description}</p></div>${actions}</div></div>`;
  }
  function render(focus=false) {
    const page=route(); $('#welcome').hidden=page!=='home';
    $('#screen').innerHTML=({home,program,interactive,reading,individual,results,achievement})[page]();
    if(page==='achievement') loadAchievement(); else { ++documentToken; releasePdf(); }
    if(focus) {
      window.scrollTo(0,0);
      $(page==='home'?'#heroTitle':'#sectionTitle')?.focus({preventScroll:true});
    }
  }
  function home() {
    return `<nav class="home-nav" aria-label="أقسام النادي">${HOME.map(([key,title,desc,symbol,mood])=>`<a class="home-card tone-${mood}" href="#${key}">
      <span class="tile-icon">${icon(symbol)}</span><strong>${title}</strong><span>${desc}</span><span class="tile-arrow" aria-hidden="true">‹</span></a>`).join('')}</nav>`;
  }
  function program() {
    const day=state.days[activeDay];
    const steps=[['book','نقرأ','نختار كتابًا أو قصة ونخصص وقتًا للقراءة.'],['games','نتشارك ونتنافس','نناقش ما قرأنا ونشارك في أنشطة المجموعات.'],['file','نوثّق ونراجع','نسجل ما أنجزناه ونتابع نتائج المجموعات.']];
    return sectionTitle('التعريف بالبرنامج','رحلة على مدى ١١ يومًا','برنامج قرائي للصغار يجمع القراءة الفردية، ومناقشة القصص، والتحديات بين المجموعات.')+
      `<div class="step-grid">${steps.map(([sym,title,desc],i)=>`<article class="surface step"><span class="tile-icon tone-leaf">${icon(sym)}</span><span class="step-no">٠${num(i+1)}</span><h2>${title}</h2><p>${desc}</p></article>`).join('')}</div>
      <section class="surface journey"><div class="section-title-row"><div><h2>أيام الرحلة</h2><p>اختر يومًا للاطلاع على عنوانه وملاحظاته.</p></div><span class="badge">اليوم ${num(state.currentDay)} من ${num(DAYS)}</span></div>
      <div class="days" aria-label="أيام الرحلة">${Object.entries(state.days).map(([i,item])=>btn(num(i),'day',`${attr('index',i)} aria-pressed="${Number(i)===activeDay}" aria-label="اليوم ${num(i)}: ${esc(item.title)}"`,'day')).join('')}</div>
      <div class="day-detail"><span class="tile-icon tone-leaf">${icon('calendar')}</span><div><p class="eyebrow">اليوم ${num(activeDay)}</p><h3>${esc(day.title)}</h3>${day.note?`<p>${esc(day.note)}</p>`:''}</div></div></section>`;
  }
  function levelDescription(i) {
    if(state.strategy==='time') return `${num(state.times[i])}٪ من الوقت الأساسي للمسابقة`;
    if(state.strategy==='count') return `${num(state.counts[i])} من أسئلة أو جولات المسابقة`;
    return ['كلمات ونصوص أقصر ومألوفة','مفردات وتراكيب أكثر تنوعًا','مفردات ونصوص تحتاج إلى قراءة أدق'][i];
  }
  function levelsSummary() {
    return `<div class="levels" aria-label="الفرق بين مستويات التحدي">${LEVELS.map((name,i)=>`<div><strong>المستوى ${name}</strong><span>${levelDescription(i)}</span></div>`).join('')}</div>`;
  }
  function interactive() {
    const cards=[...state.games,...state.customGames].map(g=>{
      const def=GAME_BY_ID[g.id]||{mood:'gold',icon:'star'};
      const themed=ORIGINAL_ART[def.type];
      return `<article class="surface game-tile tone-${def.mood}"><div class="game-art">${themed?themed.art:icon(def.icon)}</div>
        <div class="game-copy"><span class="eyebrow">${themed?.title|| (def.type?'تحدٍّ قرائي':'مسابقة يديرها المشرف')}</span><h2>${esc(g.title)}</h2><p>${esc(g.desc)}</p>
        <div class="game-meta"><span>${icon('timer')} ${num(g.duration)} ث أساسيًا</span><span>${icon('star')} ${num(g.points)} لكل جولة</span></div>
        ${btn('اختيار المجموعات','open-game',`${attr('id',g.id)} aria-label="اختيار المجموعات: ${esc(g.title)}"`,'btn btn-primary')}</div></article>`;
    });
    return sectionTitle(SECTIONS.interactive,'تحدّيات المجموعات','اختَر مسابقة، ثم حدّد مستوى التحدي والمجموعات المشاركة.')+levelsSummary()+`<div class="game-grid">${cards.join('')}</div>`;
  }
  function scoreForm(key) {
    if(!supervisor) return `<div class="read-only-note">${btn('دخول المشرف','admin','','btn btn-secondary btn-small')}<span>إدخال الدرجات متاح للمشرف على جهازه.</span></div>`;
    if(!state.groups.length) return '<p class="empty">أضف مجموعة من لوحة التحكم أولًا.</p>';
    return `<form data-form="section-score" class="score-form"><input type="hidden" name="key" value="${key}">
      ${state.groups.map(g=>`<label class="score-row"><span>${esc(g.name)}</span><span class="sr-only">الدرجة</span><input class="input" type="number" min="0" max="999999" step="1" inputmode="numeric" required name="score" data-id="${esc(g.id)}" value="${g.scores[key]}"></label>`).join('')}
      <button class="btn btn-primary" type="submit">حفظ الدرجات</button></form>`;
  }
  function reading() {
    const step=READING.find(s=>s.key===readingKey);
    let content='';
    if(step.key==='story') content=state.story?`<p class="reading-passage">${esc(state.story)}</p>`:'<p class="empty">لم يُضَف نص القصة بعد. يمكن للمشرف إضافته من لوحة التحكم.</p>';
    if(step.key==='questions') content=state.questions.length?`<ol class="reading-questions">${state.questions.map(q=>`<li>${esc(q.text)}</li>`).join('')}</ol>`:'<p class="empty">لم تُضَف أسئلة القصة بعد.</p>';
    if(step.key==='retell') content='<ul class="retell-tips"><li>من الشخصيات؟ وأين حدثت القصة؟</li><li>ماذا حدث أولًا، ثم ماذا حدث بعده؟</li><li>كيف انتهت القصة؟</li></ul>';
    return sectionTitle(SECTIONS.reading,'من القصة إلى الحكاية','ثلاث خطوات مرتبة: القراءة، ثم النقاش، ثم الرواية بأسلوبكم.')+
      `<div class="step-grid reading-nav" aria-label="مراحل المسابقة القرائية">${READING.map((s,i)=>btn(`<span class="tile-icon tone-sand">${icon(s.icon)}</span><span><small>الخطوة ${num(i+1)}</small><strong>${s.name}</strong></span>`,'reading-step',`${attr('key',s.key)} aria-pressed="${s.key===step.key}"`,'surface step reading-step')).join('')}</div>
      <section class="surface content-panel"><h2>${step.name}</h2><p class="subtext">${step.note}</p>${content}<h3 class="score-heading">درجات المجموعات</h3>${scoreForm(step.key)}</section>`;
  }
  function individual() {
    return sectionTitle(SECTIONS.individual,'بين القارئ وكتابه','يقرأ كل مشارك كتابه المختار. يسجّل المشرف درجة المجموعة بعد مراجعة قراءاتها.')+
      `<section class="surface content-panel"><h2>درجات القراءة الفردية</h2><p class="subtext">تُضاف هذه الدرجات إلى مجموع كل مجموعة في النتائج.</p>${scoreForm('individual')}</section>`;
  }
  function achievement() {
    return sectionTitle(SECTIONS.achievement,'عرض الملف وشرح طريقته','يعرض هذا القسم ملف الإنجاز للمشاركين، وتظهر درجاته ضمن نتائج المجموعات.',
      btn(`${icon('star')} درجات ملف الإنجاز`,'achievement-scores',`aria-expanded="${showAchievementScores}" aria-controls="achievementScores"`,'btn btn-secondary btn-small'))+
      `<section class="surface content-panel"><div class="file-slot" id="documentPreview" aria-live="polite"><span class="tile-icon tone-sand">${icon('file')}</span><p>يجري التحقق من ملف الإنجاز.</p></div></section>
      <section class="surface content-panel" id="achievementScores" ${showAchievementScores?'':'hidden'}><h2>درجات ملف الإنجاز</h2>${showAchievementScores?scoreForm('achievement'):''}</section>`;
  }
  function results() {
    const groups=sorted(), top=groups[0];
    return sectionTitle('النتائج','حصيلة الرحلة','مجموع درجات كل مجموعة في المسابقات التفاعلية والقرائية، والقراءة الفردية وملف الإنجاز.')+
      (groups.length?`<section class="surface results-panel"><div class="results-head"><div><h2>ترتيب المجموعات</h2><p>تُعرض الدرجات المحفوظة على هذا الجهاز، وتتشارك المجموعات المركز عند تساوي المجموع.</p></div>${top&&total(top)>0?`<span class="badge">${icon('trophy')} أعلى مجموع: ${num(total(top))}</span>`:''}</div>
      <div class="results-list">${groups.map(g=>{const rank=1+groups.findIndex(x=>total(x)===total(g));return `<article class="result-row ${rank===1&&total(g)>0?'leading':''}"><span class="rank" aria-label="المركز ${num(rank)}">${num(rank)}</span><h3>${esc(g.name)}</h3><div class="result-breakdown">
        ${Object.entries(SECTIONS).map(([key,label])=>`<div><span>${label}</span><strong>${num(key==='reading'?readingTotal(g):g.scores[key])}</strong></div>`).join('')}
        </div><div class="result-total"><span>المجموع</span><strong data-total="${total(g)}">${num(total(g))}</strong></div></article>`;}).join('')}</div></section>`:'<p class="surface empty">لا توجد مجموعات بعد.</p>');
  }

  function pdfTransaction(mode,value) {
    return new Promise((resolve,reject)=>{
      const request=indexedDB.open('kid_reader_achievement_v1',1);
      request.onupgradeneeded=()=>request.result.createObjectStore('files');
      request.onerror=()=>reject(request.error);
      request.onsuccess=()=>{
        const db=request.result;
        const tx=db.transaction('files',mode==='read'?'readonly':'readwrite');
        const store=tx.objectStore('files');
        const query=mode==='read'?store.get('achievement'):mode==='delete'?store.delete('achievement'):store.put(value,'achievement');
        tx.oncomplete=()=>{db.close();resolve(query.result);};
        tx.onabort=()=>{db.close();reject(tx.error);};
      };
    });
  }
  const validPdf=async file=> file instanceof Blob && file.size>=5 && await file.slice(0,5).text()==='%PDF-';
  function releasePdf(){if(pdfURL) URL.revokeObjectURL(pdfURL); pdfURL=null;}
  async function loadAchievement() {
    const target=$('#documentPreview'), token=++documentToken;
    releasePdf();
    const local=await pdfTransaction('read').catch(()=>null);
    let file=null, publicFile=false;
    if(await validPdf(local?.file)) file=local.file;
    else if(location.protocol!=='file:') {
      try {
        const res=await fetch('./achievement-file.pdf',{cache:'no-cache',signal:AbortSignal.timeout(3500)});
        if(res.ok&&!res.headers.get('Content-Type')?.includes('text/html')) {
          const blob=await res.blob(); if(await validPdf(blob)) {file=blob;publicFile=true;}
        }
      } catch { /* Keep the visible empty state if the document is unavailable. */ }
    }
    if(token!==documentToken||!target?.isConnected) return;
    if(!file) {
      target.innerHTML=`<span class="tile-icon tone-sand">${icon('file')}</span><h2>لم يُرفَع ملف الإنجاز بعد</h2><p>سيظهر الملف هنا بعد إرفاق النسخة المعتمدة.</p>${supervisor?btn('إرفاق ملف على هذا الجهاز','admin-file','','btn btn-secondary btn-small'):''}`;
      return;
    }
    pdfURL=URL.createObjectURL(new Blob([file],{type:'application/pdf'}));
    target.innerHTML=`<div class="pdf-head"><div><h2>ملف الإنجاز</h2><p>${publicFile?'النسخة المرفقة بالموقع':'نسخة محلية · تظهر على هذا المتصفح فقط'}</p></div><a class="btn btn-primary btn-small" href="${publicFile?'./achievement-file.pdf':pdfURL}" target="_blank" rel="noopener">فتح ملف PDF</a></div>
      <iframe title="عرض ملف الإنجاز (PDF)" src="${pdfURL}"></iframe>`;
  }

  /* Game session: one timed turn per team, the same source deck for every team. */
  function openGame(id) {
    const config=[...state.games,...state.customGames].find(g=>g.id===id);
    if(!config) return;
    const def=GAME_BY_ID[id]||{type:'manual',mood:'gold'};
    game={config:{...config},def,level:0,selectionMode:'all',selected:state.groups.slice(0,Math.min(2,state.groups.length)).map(g=>g.id),phase:'setup',operator:supervisor};
    const stage=$('#stage'); stage.dataset.mood=def.mood;
    $('#stageTitle').textContent=config.title;
    $('#stageTheme').textContent=ORIGINAL_ART[def.type]?.title||'المسابقات التفاعلية';
    renderStage(); stage.showModal();
  }
  function stageContent(markup,focus=null) {
    const el=$('#stageContent'); const oldTop=el.scrollTop;
    el.innerHTML=markup; el.scrollTop=focus?0:oldTop;
    if(focus) el.querySelector(focus)?.focus({preventScroll:true});
  }
  function effectiveDuration() {
    return Math.max(1,Math.round(game.config.duration*(state.strategy==='time'?state.times[game.level]/100:1)));
  }
  function bankEntries() {
    if(game.def.type==='manual') return [null];
    const entries=state[game.def.bank];
    return state.strategy==='difficulty'?entries.filter(r=>r.level===OLD_LEVELS[game.level]):entries;
  }
  function itemBudget() {return game.def.type==='manual'?1:state.strategy==='count'?state.counts[game.level]:1;}
  function stageSetup() {
    const n=game.selectionMode==='all'?state.groups.length:game.selected.length;
    const enough=game.selectionMode==='all'?n>0:n>=2&&n<=4;
    const options=bankEntries();
    return `<div class="stage-stack"><p class="stage-description">${esc(game.config.desc)}</p>
      <fieldset class="game-field"><legend>مستوى التحدي</legend><div class="stage-levels">${LEVELS.map((name,i)=>`<label><input type="radio" name="match-level" value="${i}" ${i===game.level?'checked':''}><span><strong>${name}</strong><small>${levelDescription(i)}</small></span></label>`).join('')}</div></fieldset>
      <fieldset class="game-field"><legend>المجموعات المشاركة</legend><div class="mode-row">
        <label><input type="radio" name="selection-mode" value="all" ${game.selectionMode==='all'?'checked':''}> جميع المجموعات (${num(state.groups.length)})</label>
        <label><input type="radio" name="selection-mode" value="custom" ${game.selectionMode==='custom'?'checked':''}> اختيار مجموعتين إلى أربع</label></div>
        ${game.selectionMode==='custom'?`<div class="group-picks">${state.groups.map(g=>`<label><input type="checkbox" name="match-team" value="${esc(g.id)}" ${game.selected.includes(g.id)?'checked':game.selected.length>=4?'disabled':''}> ${esc(g.name)}</label>`).join('')}</div>`:''}
      </fieldset>
      <div class="match-brief"><span>${icon('timer')} ${num(effectiveDuration())} ثانية لكل مجموعة</span><span>${icon('cards')} ${num(itemBudget())} ${itemBudget()===1?'جولة':'جولات'} لكل مجموعة</span><span>${icon('star')} ${num(game.config.points)} درجة متاحة لكل جولة</span></div>
      ${!game.operator?'<p class="practice-note">وضع التدريب: لن تُسجّل الدرجات. لتسجيلها، ادخل إلى لوحة التحكم قبل بدء المسابقة.</p>':''}
      ${options.length<itemBudget()?`<p class="practice-note">بنك المسابقة فيه ${num(options.length)} من الجولات المطلوبة. يضيف المشرف المزيد أو يختار مستوى آخر.</p>`:''}
      ${!enough?'<p class="practice-note">حدّد مجموعتين على الأقل، أو اختر جميع المجموعات.</p>':''}
      <div class="button-row">${btn('متابعة','prepare-match',(!enough||options.length<itemBudget())?'disabled':'','btn btn-primary')}</div></div>`;
  }
  function startMatch() {
    const groupIds=game.selectionMode==='all'?state.groups.map(g=>g.id):game.selected.filter(id=>group(id));
    const entries=bankEntries(), count=itemBudget();
    if(!groupIds.length||entries.length<count||(game.selectionMode!=='all'&&(groupIds.length<2||groupIds.length>4))) return;
    game.teams=groupIds.map(id=>({id,earned:0,manual:0,completed:0,errors:0,hints:0,elapsed:0}));
    game.deck=shuffled(entries).slice(0,count);
    game.duration=effectiveDuration(); game.teamIndex=0; game.phase='ready'; game.message='';
    renderStage('#currentTurn');
  }
  function renderStage(focus=null) {
    if(!game) return;
    let content='';
    if(game.phase==='setup') content=stageSetup();
    else if(game.phase==='ready') {
      const team=game.teams[game.teamIndex];
      content=`<section class="turn-ready"><span class="tile-icon">${icon('timer')}</span><p class="eyebrow">المجموعة ${num(game.teamIndex+1)} من ${num(game.teams.length)}</p><h3 tabindex="-1" id="currentTurn">دور ${esc(group(team.id)?.name)}</h3>
        <p>الوقت ${num(game.duration)} ثانية. يبدأ العدّ عند الضغط على «ابدأ الآن».</p>${btn('ابدأ الآن','begin-turn','','btn btn-primary')}</section>`;
    } else if(game.phase==='playing') content=renderPlay();
    else if(game.phase==='turnEnd') {
      const team=game.teams[game.teamIndex];
      content=`<section class="turn-ready"><span class="tile-icon">${icon('trophy')}</span><p class="eyebrow">${game.expired?'انتهى الوقت':'انتهى دور المجموعة'}</p><h3 tabindex="-1" id="currentTurn">${esc(group(team.id)?.name)}</h3>
        <p>${num(team.completed)} من ${num(game.deck.length)} جولات مكتملة، و${num(team.earned+team.manual)} درجة في هذه المسابقة.</p>
        ${btn(game.teamIndex+1<game.teams.length?'المجموعة التالية':'عرض نتيجة المسابقة','next-turn','','btn btn-primary')}</section>`;
    } else content=renderGameFinish();
    stageContent(content,focus); if(game.phase==='playing') updateClock();
  }
  const currentTeam=()=>game.teams[game.teamIndex];
  function beginTurn() {
    if(game.phase!=='ready') return;
    game.phase='playing'; game.itemIndex=0; game.message=''; game.expired=false;
    game.awardNote='';
    game.turnStarts=performance.now(); game.deadline=game.turnStarts+game.duration*1000;
    prepareItem(); renderStage('#roundTitle');
    clearInterval(clock); clock=setInterval(updateClock,125);
  }
  function prepareItem() {
    const entry=game.deck[game.itemIndex], type=game.def.type;
    const rd={entry,available:game.config.points,selected:[],fixed:[],shown:[],matched:[],mismatch:false,locked:false,feedback:'',positive:false};
    if(type==='sentence'||type==='word-order') {
      rd.answer=type==='sentence'?words(entry.text):letters(entry.word);
      const indices=rd.answer.map((_,i)=>i); rd.pool=shuffled(indices);
      if(rd.pool.every((x,i)=>rd.answer[x]===rd.answer[i])) {
        const different=rd.pool.findIndex(i=>rd.answer[i]!==rd.answer[rd.pool[0]]);
        if(different>0) [rd.pool[0],rd.pool[different]]=[rd.pool[different],rd.pool[0]];
      }
    } else if(type==='letter-catch') {
      rd.answer=letters(entry.word);
      const missing=Math.min(rd.answer.length-1,3,Math.max(1,Math.floor(rd.answer.length/2)));
      rd.blanks=shuffled(rd.answer.map((_,i)=>i)).slice(0,missing).sort((a,b)=>a-b);
      rd.revealed=new Set();
      const required=[...new Set(rd.blanks.map(i=>rd.answer[i]))];
      const decoys=shuffled([...new Set(letters('ابتثجحخدذرزسشصضطظعغفقكلمنهويءأإآؤئةى'))].filter(ch=>!required.includes(ch)));
      rd.pool=shuffled([...required,...decoys.slice(0,10-required.length)]);
    } else if(type==='memory') {
      const pairs=csv(entry.text); rd.answer=pairs;
      rd.pool=shuffled(pairs.flatMap((w,i)=>[{w,i},{w,i}]));
    } else if(type==='synonyms') {
      rd.pool=shuffled([entry.answer,...shuffled(csv(entry.choices).filter(w=>w!==entry.answer)).slice(0,3)]);
      rd.eliminated=new Set();
    }
    rd.starts=performance.now(); game.rd=rd;
  }
  function renderPlay() {
    const {rd,config,def}=game;
    const team=currentTeam();
    const spent=Math.max(0,config.points-rd.available);
    let prompt=''; const bc=(value,action,i,extra='',cls='choice')=>btn(value,action,`${attr('index',i)} ${extra}`,cls);
    if(def.type==='letter-catch') {
      const next=rd.blanks.find(i=>!rd.revealed.has(i));
      prompt=`<div class="choices letter-pool" aria-label="الحروف المتاحة">${rd.pool.map((char,i)=>bc(esc(char),'pick',i,`aria-label="الحرف ${esc(char)}"`)).join('')}</div>
        ${rd.entry.clue?`<p class="game-clue">${esc(rd.entry.clue)}</p>`:''}
        <div class="word-slots" aria-label="مربعات الكلمة">${rd.answer.map((char,i)=>{const missing=rd.blanks.includes(i)&&!rd.revealed.has(i);return `<span class="letter-slot ${i===next?'active':''}" aria-label="${missing?'حرف ناقص':esc(char)}">${missing?'؟':esc(char)}</span>`;}).join('')}</div>`;
    } else if(def.type==='memory') {
      prompt=`<div class="memory-grid" aria-label="بطاقات الذاكرة">${rd.pool.map((card,i)=>{
        const matched=rd.matched.includes(i), shown=matched||rd.shown.includes(i);
        return bc(shown?esc(card.w):'؟','pick',i,`aria-label="${shown?esc(card.w)+(matched?'، مطابقة':''):`البطاقة ${num(i+1)}`}" ${shown||rd.mismatch?'disabled':''}`,`choice memory-card ${shown?'revealed':''} ${matched?'matched':''}`);
      }).join('')}</div>`;
    } else if(def.type==='synonyms') {
      prompt=`<p class="game-keyword">${esc(rd.entry.word)}</p><div class="choices synonym-choices">${rd.pool.map((choice,i)=>bc(esc(choice),'pick',i,rd.eliminated.has(i)?'disabled':'')).join('')}</div>`;
    } else if(def.type==='sentence'||def.type==='word-order') {
      const selected=[...rd.fixed,...rd.selected];
      prompt=`${def.type==='word-order'&&rd.entry.clue?`<p class="game-clue">${esc(rd.entry.clue)}</p>`:''}
        <div class="word-slots ${def.type==='sentence'?'sentence-slots':''}" aria-label="الترتيب الحالي">${rd.answer.map((_,i)=>`<span class="letter-slot ${i===selected.length?'active':''}" ${selected[i]==null?'aria-label="خانة فارغة"':''}>${selected[i]==null?'·':esc(rd.answer[selected[i]])}</span>`).join('')}</div>
        <div class="choices" aria-label="${def.type==='sentence'?'الكلمات المبعثرة':'الحروف المبعثرة'}">${rd.pool.map(i=>bc(esc(rd.answer[i]),'pick',i,selected.includes(i)||selected.length>=rd.answer.length?'disabled':'')).join('')}</div>
        <div class="button-row">${btn('تحقّق','check-order',selected.length!==rd.answer.length?'disabled':'','btn btn-primary')}${btn('إزالة الاختيار الأخير','undo-pick',rd.selected.length?'':'disabled','btn btn-secondary')}</div>`;
    } else if(def.type==='speed') {
      prompt=`<p class="reading-passage speed-passage">${esc(rd.entry.text)}</p><div class="button-row">${btn('أنهت المجموعة القراءة','speed-done','','btn btn-primary')}${btn('خطأ في القراءة −١','mark-error','','btn btn-secondary')}</div>`;
    } else {
      prompt=`<p class="game-clue">يدير المشرف هذه المسابقة خارج الشاشة.</p><div class="button-row">${btn('إكمال الجولة','speed-done','','btn btn-primary')}${btn('تسجيل خطأ −١','mark-error','','btn btn-secondary')}</div>`;
    }
    const instructions={sentence:'رتّب الكلمات ثم اضغط «تحقّق».','word-order':'رتّب الحروف ثم اضغط «تحقّق».','letter-catch':'اختر الحرف الذي يُكمل المربع المحدّد.','memory':'اقلب بطاقتين مختلفتين للعثور على كل زوج.','synonyms':'اختر المرادف الصحيح للكلمة التالية.','speed':'يقرأ المتسابق بصوتٍ مسموع. يوقف المشرف العد عند آخر كلمة.','manual':'أنهِ الجولة عند اكتمال المهمة.'};
    const hintDisabled=rd.locked||rd.mismatch;
    return `<div class="stage-stack playing"><div class="game-status" aria-label="الوقت والدرجات"><div><small>دور المجموعة</small><strong>${esc(group(team.id)?.name)}</strong></div>
      <div class="timer-box"><small>الوقت المتبقي</small><strong id="gameClock" role="timer">${num(game.duration)}</strong></div>
      <div><small>درجة الجولة المتاحة</small><strong id="roundScore" data-score="${rd.available}">${num(rd.available)} من ${num(config.points)}</strong></div>
      <div><small>مجموع هذه المسابقة</small><strong id="teamScore" data-score="${team.earned+team.manual}">${num(team.earned+team.manual)}</strong></div></div>
      <section class="question-box"><p class="eyebrow">الجولة ${num(game.itemIndex+1)} من ${num(game.deck.length)}</p><h3 id="roundTitle" tabindex="-1">${instructions[def.type]}</h3>${prompt}
      <p class="feedback ${rd.positive?'positive':''}" role="status">${esc(rd.feedback)}${spent?` <span>(${num(spent)} خصم من الجولة)</span>`:''}</p>
      <div class="button-row">${btn('تلميح −١','hint',hintDisabled?'disabled':'','btn btn-secondary btn-small')}${btn('تخطي الجولة','skip','','btn btn-quiet btn-small')}</div></section>
      ${game.operator?`<section class="manual-award"><div><h4>إضافة مباشرة للمجموعة</h4><p role="status">${game.awardNote||'اختر من ١ إلى ١٠ لإضافة الدرجة فورًا.'}</p></div><div class="award-chips" aria-label="إضافة درجات للمجموعة">${Array.from({length:10},(_,i)=>btn(`+${num(i+1)}`,'award',`${attr('value',i+1)} aria-label="إضافة ${num(i+1)}"`,'chip')).join('')}</div></section>`:''}</div>`;
  }
  function renderGameFinish() {
    const speed=game.def.type==='speed';
    const order=[...game.teams].sort((a,b)=>speed?b.completed-a.completed||a.errors-b.errors||a.elapsed-b.elapsed||a.hints-b.hints:(b.earned+b.manual)-(a.earned+a.manual));
    return `<div class="stage-stack"><div class="turn-ready compact"><span class="tile-icon">${icon('trophy')}</span><p class="eyebrow">نهاية التحدّي</p><h3 tabindex="-1" id="currentTurn">نتيجة المسابقة</h3>
      <p>${speed?'الترتيب حسب عدد النصوص المكتملة، ثم أقل الأخطاء، ثم الزمن الأقصر.':game.operator?'أضيفت درجات المجموعات إلى نتائج المسابقات التفاعلية.':'انتهى التدريب دون تغيير درجات المجموعات.'}</p></div>
      <div class="finish-list">${order.map(t=>`<div class="finish-row"><strong>${esc(group(t.id)?.name)}</strong>${speed?`<span>${num(t.completed)} نص · ${num(t.errors)} خطأ · ${num(Math.round(t.elapsed/100)/10)} ثانية</span>`:''}<b>${num(t.earned+t.manual)} درجة</b></div>`).join('')}</div>
      <div class="button-row">${btn('إغلاق المسابقة','close-game','','btn btn-primary')}${game.operator?'<a class="btn btn-secondary" data-do="close-game" href="#results">كل النتائج</a>':''}</div></div>`;
  }
  function updateClock() {
    if(game?.phase!=='playing') return;
    const rem=Math.max(0,Math.ceil((game.deadline-performance.now())/1000));
    const clockNode=$('#gameClock');
    if(clockNode) {clockNode.textContent=`${num(rem)} ث`;clockNode.parentElement.classList.toggle('urgent',rem<=8);}
    if(rem===0) endTurn(true);
  }
  function endTurn(expired=false) {
    if(game?.phase!=='playing') return;
    clearInterval(clock); clock=null;
    if(game.def.type==='speed' || game.def.type==='manual') {
      const rd=game.rd;
      if(!rd.locked) currentTeam().elapsed+=Math.max(0,Math.min(performance.now(),game.deadline)-rd.starts);
    }
    game.expired=expired; game.phase='turnEnd'; renderStage('#currentTurn');
  }
  function nextTurn() {
    if(game.phase!=='turnEnd') return;
    game.teamIndex++; game.phase=game.teamIndex>=game.teams.length?'finish':'ready'; renderStage('#currentTurn');
  }
  function paintPlay(focusSel=null) {
    if(game?.phase!=='playing') return;
    const active=document.activeElement;
    const selector=focusSel || (active?.dataset.do && active.closest('#stageContent')?`[data-do="${active.dataset.do}"]${active.dataset.index!=null?`[data-index="${active.dataset.index}"]`:active.dataset.value!=null?`[data-value="${active.dataset.value}"]`:''}`:null);
    renderStage();
    if(game?.phase!=='playing') return;
    const target=selector&&$('#stageContent').querySelector(selector);
    if(target&&!target.disabled) target.focus({preventScroll:true});
    else if(selector) ($('#stageContent .choices .choice:not(:disabled), #stageContent .memory-card:not(:disabled)')||$('#roundTitle'))?.focus({preventScroll:true});
  }
  function penalty(reason,hint=false) {
    const {rd}=game;
    rd.available=Math.max(0,rd.available-1); rd.feedback=reason; rd.positive=false;
    if(hint) currentTeam().hints++; else currentTeam().errors++;
  }
  function solve(summary='إجابة صحيحة!') {
    const {rd}=game; if(rd.locked) return;
    rd.locked=true; rd.feedback=summary; rd.positive=true;
    const t=currentTeam(); t.completed++;
    const earned=game.operator?changeScore(t.id,'interactive',rd.available,game.config.title):rd.available;
    t.earned+=earned;
    if(game.def.type==='speed'||game.def.type==='manual') t.elapsed+=Math.max(0,performance.now()-rd.starts);
    clearInterval(clock); clock=null;
    game.remaining=Math.max(0,game.deadline-performance.now());
    game.phase='solved';
    game.completedItem={summary,earned}; paintSolved('[data-do="advance"]');
  }
  function paintSolved(focus=null) {
    const {summary,earned}=game.completedItem;
    const previous=renderPlay().replace('<section class="question-box">','<section class="question-box" inert>');
    stageContent(`${previous}<div class="solved-actions"><strong>${esc(summary)} ${num(earned)} درجة</strong>${btn(game.itemIndex+1>=game.deck.length?'إنهاء دور المجموعة':'الجولة التالية','advance','','btn btn-primary')}</div>`,focus);
    const clockNode=$('#gameClock'); if(clockNode) clockNode.textContent=`${num(Math.ceil(game.remaining/1000))} ث`;
  }
  function awardDirect(points) {
    if(!game.operator||!supervisor||!Number.isInteger(points)||points<1||points>10)return;
    const team=currentTeam();
    const amount=changeScore(team.id,'interactive',points,`${game.config.title} · إضافة مباشرة`);
    team.manual+=amount;
    game.awardNote=amount?`أُضيفت ${num(amount)} درجة إلى المجموعة.`:'بلغ رصيد هذه المجموعة الحد الأعلى.';
  }
  function advance(skipping=false) {
    if(!(skipping?game.phase==='playing':game.phase==='solved')) return;
    if(skipping && (game.def.type==='speed'||game.def.type==='manual')) {
      currentTeam().elapsed+=Math.max(0,performance.now()-game.rd.starts);game.rd.locked=true;
    }
    if(game.itemIndex+1>=game.deck.length) {
      if(!skipping) game.phase='playing'; endTurn(false); return;
    }
    if(!skipping) {game.phase='playing';game.deadline=performance.now()+game.remaining;}
    game.itemIndex++; prepareItem(); renderStage('#roundTitle');
    if(!clock&&game.phase==='playing') clock=setInterval(updateClock,125);
  }
  function checkOrder() {
    const rd=game.rd; const combined=[...rd.fixed,...rd.selected];
    if(combined.length!==rd.answer.length) return;
    if(combined.every((x,i)=>rd.answer[x]===rd.answer[i])) solve();
    else {penalty('الترتيب غير صحيح. جرّب من جديد.');rd.selected=[];paintPlay();}
  }
  function choose(i) {
    const {rd,def}=game;
    if(!Number.isInteger(i)||i<0||i>=rd.pool.length||rd.locked) return;
    if(def.type==='letter-catch') {
      const blank=rd.blanks.find(j=>!rd.revealed.has(j));
      if(rd.pool[i]!==rd.answer[blank]) penalty('الحرف لا يناسب المربع. جرّب مرة أخرى.');
      else {
        rd.revealed.add(blank); rd.feedback='اختيار صحيح!';rd.positive=true;
        if(rd.revealed.size===rd.blanks.length) {solve('اكتملت الكلمة!');return;}
      }
    } else if(def.type==='synonyms') {
      if(rd.eliminated.has(i)) return;
      if(rd.pool[i]===rd.entry.answer) {solve();return;}
      rd.eliminated.add(i);penalty('هذه الكلمة ليست المرادف الصحيح.');
    } else if(def.type==='memory') {
      if(rd.mismatch||rd.matched.includes(i)||rd.shown.includes(i)) return;
      rd.shown.push(i); rd.feedback='';
      if(rd.shown.length===2) {
        const [a,b]=rd.shown;
        if(rd.pool[a].i===rd.pool[b].i) {
          rd.matched.push(a,b);rd.shown=[];rd.feedback='وجدتم زوجًا متطابقًا!';rd.positive=true;
          if(rd.matched.length===rd.pool.length){solve('وجدتم جميع الأزواج!');return;}
        } else {
          penalty('البطاقتان غير متطابقتين.'); rd.mismatch=true;
          setTimeout(()=>{if(game?.phase==='playing'&&game.rd===rd){rd.shown=[];rd.mismatch=false;paintPlay();}},700);
        }
      }
    } else {
      if(!rd.pool.includes(i)||[...rd.fixed,...rd.selected].includes(i)||rd.fixed.length+rd.selected.length>=rd.answer.length) return;
      rd.selected.push(i);
    }
    paintPlay();
  }
  function hint() {
    const {rd,def}=game; if(rd.mismatch||rd.locked)return;
    if(def.type==='letter-catch') {
      const blank=rd.blanks.find(i=>!rd.revealed.has(i));
      penalty(`الحرف التالي: ${rd.answer[blank]}.`,true);
    } else if(def.type==='sentence'||def.type==='word-order') {
      const expected=rd.answer[rd.fixed.length];
      if(expected==null) return;
      rd.selected=[]; const i=rd.pool.find(i=>rd.answer[i]===expected&&!rd.fixed.includes(i));
      rd.fixed.push(i);penalty('أُضيف العنصر التالي في موضعه الصحيح.',true);
      if(rd.fixed.length===rd.answer.length){solve('اكتملت الجولة بالتلميح.');return;}
    } else if(def.type==='synonyms') {
      const wrong=rd.pool.findIndex((w,i)=>w!==rd.entry.answer&&!rd.eliminated.has(i));
      if(wrong>=0) {rd.eliminated.add(wrong);penalty('استبعدنا خيارًا غير صحيح.',true);}
      else {penalty(`المرادف الصحيح: ${rd.entry.answer}.`,true);}
    } else if(def.type==='memory') {
      const a=rd.shown[0]??rd.pool.findIndex((_,i)=>!rd.matched.includes(i));
      if(a<0) return;
      const b=rd.pool.findIndex((c,i)=>i!==a&&c.i===rd.pool[a].i);
      rd.shown=[a,b];rd.mismatch=true;penalty('انظر إلى البطاقتين المتطابقتين قبل إخفائهما.',true);
      setTimeout(()=>{if(game?.phase==='playing'&&game.rd===rd){rd.shown=[];rd.mismatch=false;paintPlay();}},850);
    } else {
      penalty(def.type==='speed'?'اقرأ كل جملة حتى نهايتها، وخذ نفسًا عند علامة الوقف.':'يمكن للمشرف توضيح المهمة للمجموعة.',true);
    }
    paintPlay();
  }

  /* Supervisor controls are local to this browser profile; there is no server. */
  const ADMIN_TABS={setup:'المجموعات والأيام',settings:'المسابقات والمستويات',bank:'بنك الأسئلة',scores:'الدرجات',data:'ملف الإنجاز والحفظ'};
  function openAdmin(which) {
    if(which && Object.hasOwn(ADMIN_TABS,which)) tab=which;
    if(!supervisor) lockVerifier=parse(getStored(LOCK));
    renderAdmin(); const d=$('#admin'); if(!d.open)d.showModal();
  }
  async function passVerifier(value,salt) {
    const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(value),'PBKDF2',false,['deriveBits']);
    const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',salt:Uint8Array.from(salt),iterations:600000,hash:'SHA-256'},key,256);
    return Array.from(new Uint8Array(bytes),x=>x.toString(16).padStart(2,'0')).join('');
  }
  function renderAdmin(focus=null) {
    const el=$('#adminContent');
    if(!supervisor) {
      el.innerHTML=`<div class="access-panel"><span class="tile-icon tone-leaf">${icon('quiz')}</span><h3>${lockVerifier?'دخول المشرف':'إعداد المشرف على هذا الجهاز'}</h3>
        <p>الدرجات والإعدادات محفوظة في هذا المتصفح فقط. قفل الإشراف يحمي واجهة التحرير على هذا الجهاز؛ لا توجد حسابات مشتركة بين الأجهزة.</p>
        ${!globalThis.crypto?.subtle?'<p class="empty">افتح الموقع عبر HTTPS أو على جهاز العرض محليًا لإعداد القفل.</p>':`<form data-form="unlock" class="access-form"><label>كلمة مرور الإشراف<input type="password" name="phrase" class="input" autocomplete="${lockVerifier?'current-password':'new-password'}" minlength="8" maxlength="200" required></label>
          ${lockVerifier?'':'<label>أعد إدخال كلمة المرور<input type="password" name="confirm" class="input" autocomplete="new-password" minlength="8" maxlength="200" required></label>'}
          <p class="form-status" role="status"></p><button type="submit" class="btn btn-primary">${lockVerifier?'دخول':'إعداد وفتح اللوحة'}</button></form>`}</div>`;
    } else {
      const tabs=Object.entries(ADMIN_TABS).map(([key,label])=>btn(label,'admin-tab',`${attr('key',key)} aria-pressed="${tab===key}"`,'admin-tab')).join('');
      el.innerHTML=`<div class="admin-caption"><span class="badge">وضع المشرف · حفظ محلي</span>${btn('قفل التحرير','lock-admin','','btn btn-secondary btn-small')}</div>
        <nav class="admin-tabs" aria-label="أقسام لوحة التحكم">${tabs}</nav><div class="admin-pane">${({setup:editSetup,settings:editSettings,bank:editBank,scores:editScores,data:editData})[tab]()}</div>`;
    }
    if(focus) {el.scrollTop=0;el.querySelector(focus)?.focus({preventScroll:true});}
  }
  function field(label,name,value,attrs='',type='text') {
    return `<label class="edit-field"><span>${label}</span><input class="input" name="${name}" type="${type}" value="${esc(value)}" ${attrs}></label>`;
  }
  function area(label,name,value,attrs='') {
    return `<label class="edit-field"><span>${label}</span><textarea class="input" name="${name}" ${attrs}>${esc(value)}</textarea></label>`;
  }
  function adminBox(title,description,content) {
    return `<section class="admin-box"><h3>${title}</h3>${description?`<p class="subtext">${description}</p>`:''}${content}</section>`;
  }
  const submitBtn=(label='حفظ')=>`<button type="submit" class="btn btn-primary btn-small">${label}</button>`;
  function editSetup() {
    return adminBox('المجموعات','تظهر أسماء المجموعات ودرجاتها في الصفحات. احتفظ بأسماء المشاركين في ملفك المحلي، ولا تنشر النسخة الاحتياطية.',
      `<div class="admin-records">${state.groups.map(g=>`<form data-form="edit-group" ${attr('id',g.id)} class="record">${field('اسم المجموعة','name',g.name,'maxlength="80" required')}${area('أسماء المشاركين (اختياري، اسم في كل سطر)','members',g.members.join('\n'),'rows="2" maxlength="8100"')}
        <div class="button-row">${submitBtn()}${btn('حذف المجموعة','delete-group',attr('id',g.id),'btn btn-danger btn-small')}</div></form>`).join('')}</div>
      <form data-form="add-group" class="inline-form">${field('مجموعة جديدة','name','','maxlength="80" required')}${submitBtn('إضافة مجموعة')}</form>`)+
      adminBox('أيام البرنامج','يمكن تعديل عناوين الأيام وملاحظاتها.',`<form data-form="current-day" class="inline-form"><label class="edit-field">اليوم الحالي<select class="input" name="day">${Object.entries(state.days).map(([d])=>`<option value="${d}" ${Number(d)===state.currentDay?'selected':''}>اليوم ${num(d)}</option>`).join('')}</select></label>${submitBtn('تعيين اليوم الحالي')}</form>
      <div class="admin-records">${Object.entries(state.days).map(([d,info])=>`<form data-form="edit-day" ${attr('id',d)} class="record">${field(`عنوان اليوم ${num(d)}`,'title',info.title,'maxlength="100" required')}${field('ملاحظة اليوم','note',info.note,'maxlength="400"')}${submitBtn()}</form>`).join('')}</div>`);
  }
  function editSettings() {
    return adminBox('طريقة التفريق بين المستويات','تطبّق الطريقة المختارة على المسابقات التفاعلية كلها. عند اختيار الصعوبة أو المدة، يستخدم كل دور جولة واحدة.',
      `<form data-form="levels" class="record"><label class="edit-field">الفرق بين المستويات<select name="strategy" class="input">${Object.entries(STRATEGIES).map(([key,title])=>`<option value="${key}" ${key===state.strategy?'selected':''}>${title}</option>`).join('')}</select></label>
      <div class="settings-grid">${LEVELS.map((name,i)=>`<fieldset><legend>المستوى ${name}</legend>${field('المدة (٪ من الأساسي)','time'+i,state.times[i],'min="25" max="300" required','number')}${field('عدد الأسئلة أو الجولات','count'+i,state.counts[i],'min="1" max="12" required','number')}</fieldset>`).join('')}</div><p class="subtext">تُضبط صعوبة النصوص والكلمات بتصنيفها في بنك الأسئلة. المسابقات اليدوية تتكوّن من جولة واحدة.</p>${submitBtn('حفظ المستويات')}</form>`)+
      adminBox('إعدادات كل مسابقة','الوقت الأساسي لكل مجموعة. درجة الجولة تُمنح عند إكمالها، بعد خصم الأخطاء والتلميحات.',
      `<div class="admin-records">${[...state.games,...state.customGames].map(g=>`<form data-form="edit-game" ${attr('id',g.id)} class="record"><h4>${esc(GAME_BY_ID[g.id]?.title||'مسابقة مضافة')}</h4><div class="edit-grid">${field('الاسم','title',g.title,'maxlength="100" required')}${field('الوصف','desc',g.desc,'maxlength="250"')}${field('الوقت بالثواني','duration',g.duration,'min="1" max="1800" step="1" required','number')}${field('درجة الجولة','points',g.points,'min="0" max="100" step="1" required','number')}</div>
      <div class="button-row">${submitBtn()}${GAME_BY_ID[g.id]?'':btn('حذف المسابقة','delete-game',attr('id',g.id),'btn btn-danger btn-small')}</div></form>`).join('')}</div>
      <form data-form="add-game" class="record"><h4>إضافة مسابقة يديرها المشرف</h4><div class="edit-grid">${field('عنوان المسابقة','title','','maxlength="100" required')}${field('الوصف','desc','','maxlength="250"')}${field('الوقت بالثواني','duration',60,'min="1" max="1800" required','number')}${field('درجة الجولة','points',5,'min="0" max="100" required','number')}</div>${submitBtn('إضافة المسابقة')}</form>`);
  }
  function editBank() {
    if(selectedBank==='reading') return bankPicker()+adminBox('القصة وأسئلة المسابقة القرائية','تُعرض القصة في الخطوة الأولى والأسئلة في الخطوة الثانية.',
      `<form data-form="story" class="record">${area('نص القصة','story',state.story,'rows="6" maxlength="12000"')}${submitBtn('حفظ القصة')}</form>
      <div class="admin-records">${state.questions.map(q=>`<form data-form="edit-question" ${attr('id',q.id)} class="record">${field('السؤال','question',q.text,'required maxlength="500"')}<div class="button-row">${submitBtn()}${btn('حذف السؤال','delete-question',attr('id',q.id),'btn btn-danger btn-small')}</div></form>`).join('')}</div>
      <form data-form="add-question" class="inline-form">${field('سؤال جديد','question','','required maxlength="500"')}${submitBtn('إضافة سؤال')}</form>`);
    const bank=BANKS[selectedBank];
    const row=(item,create=false)=>`<form data-form="${create?'add-item':'edit-item'}" ${create?'':attr('id',item.id)} class="record"><div class="edit-grid">${bank.fields.map(([key,label])=>(selectedBank==='passages'?area(label,key,item[key],'rows="3" maxlength="4000" required'):field(label,key,item[key],`maxlength="${key==='text'?4000:250}" ${key==='clue'?'':'required'}`))).join('')}
      <label class="edit-field">مستوى المحتوى<select class="input" name="level">${LEVELS.map((n,i)=>`<option value="${OLD_LEVELS[i]}" ${item.level===OLD_LEVELS[i]?'selected':''}>${n}</option>`).join('')}</select></label></div>
      <div class="button-row">${submitBtn(create?'إضافة إلى البنك':'حفظ')}${create?'':btn('حذف','delete-item',attr('id',item.id),'btn btn-danger btn-small')}</div></form>`;
    return bankPicker()+adminBox(bank.name,`عدد المدخلات: ${num(state[selectedBank].length)}. لتطبيق مستوى الصعوبة، صنّف محتوى البنك حسب المستويات.`,
      `<div class="admin-records">${state[selectedBank].map(item=>row(item)).join('')}</div>${row({level:'easy'},true)}`);
  }
  function bankPicker(){return `<nav class="bank-tabs" aria-label="بنوك الأسئلة">${Object.entries({...Object.fromEntries(Object.entries(BANKS).map(([k,v])=>[k,v.name])),reading:'القصة والأسئلة القرائية'}).map(([k,name])=>btn(name,'bank-tab',`${attr('key',k)} aria-pressed="${selectedBank===k}"`,'admin-tab')).join('')}</nav>`;}
  const scoreName=k=>READING.find(s=>s.key===k)?.name||SECTIONS[k];
  function editScores() {
    return adminBox('درجات كل مجموعة','يمكن تعديل الدرجات حسب كل قسم. المسابقة القرائية تجمع درجات خطواتها الثلاث.',state.groups.length?
      `<div class="admin-records">${state.groups.map(g=>`<form data-form="admin-score" ${attr('id',g.id)} class="record"><h4>${esc(g.name)} <span class="badge">المجموع ${num(total(g))}</span></h4><div class="edit-grid">${POINT_KEYS.map(k=>field(scoreName(k),k,g.scores[k],'min="0" max="999999" step="1" inputmode="numeric" required','number')).join('')}</div>${submitBtn('حفظ الدرجات')}</form>`).join('')}</div>`:'<p class="empty">لا توجد مجموعات.</p>')+
      adminBox('آخر تعديلات الدرجات','يمكن التراجع عن آخر تعديل في كل قسم لكل مجموعة.',
      `<div class="history-list">${state.history.filter(h=>group(h.groupId)).slice(0,35).map(h=>{
        const latest=state.history.find(v=>v.groupId===h.groupId&&v.key===h.key);
        return `<div><span><strong>${esc(group(h.groupId)?.name)}</strong> · ${esc(h.reason)}</span><span class="delta">${h.delta>0?'+':'−'}${num(Math.abs(h.delta))}</span>${latest===h?btn('تراجع','undo-score',attr('id',h.id),'btn btn-secondary btn-small'):''}</div>`;
      }).join('')||'<p class="empty">لا توجد تعديلات درجات بعد.</p>'}</div>${btn('تصفير كل الدرجات','clear-scores','','btn btn-danger btn-small')}`);
  }
  function editData() {
    return adminBox('ملف الإنجاز','إرفاق PDF هنا يعرضه على جهاز العرض الحالي فقط. للعرض على كل الأجهزة، أضف النسخة المعتمدة باسم achievement-file.pdf إلى ملفات الموقع.',
      `<form data-form="pdf" class="inline-form"><label class="edit-field">ملف PDF (حتى ٢٠ م.ب)<input class="input" name="file" type="file" accept=".pdf,application/pdf" required></label>${submitBtn('حفظ نسخة العرض المحلية')}</form>
      ${btn('إزالة نسخة العرض المحلية','remove-pdf','','btn btn-secondary btn-small')}`)+
      adminBox('النسخ الاحتياطي','ملف JSON يتضمن إعدادات النادي ودرجاته وأسماء المشاركين المضافة. لا يشمل كلمة المرور أو ملف PDF المحلي. احفظه في مكان خاص.',
      `<div class="button-row">${btn('تنزيل نسخة احتياطية','backup','','btn btn-primary btn-small')}${btn('تنزيل HTML خاص','export-html','','btn btn-secondary btn-small')}${btn('ربط ملف JSON محليًا','link-backup','','btn btn-secondary btn-small')}</div><p class="subtext">نسخة HTML الخاصة تعمل بجانب ملفات الموقع ولا تشمل PDF. لا ترفعها إلى مستودع أو رابط مشترك.</p>
      <form data-form="import" class="inline-form"><label class="edit-field">استعادة نسخة JSON<input class="input" name="file" type="file" accept=".json,application/json" required></label>${submitBtn('استعادة البيانات')}</form>`);
  }
  function downloadBackup() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download='نادي-الطفل-القارئ.json';document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  const confirmLocal=text=>window.confirm(text);
  function afterEdit(text='حُفظ التعديل.',rerender=true) {
    save(); render(); if(rerender)renderAdmin(); notify(text);
  }
  async function unlock(form, fd) {
    const display=form.querySelector('.form-status'), submit=form.querySelector('[type=submit]');
    const phrase=String(fd.get('phrase')||'');
    if(phrase.length<8) {display.textContent='استخدم ثمانية أحرف أو أكثر.';return;}
    if(!lockVerifier&&phrase!==fd.get('confirm')) {display.textContent='كلمتا المرور غير متطابقتين.';return;}
    submit.disabled=true;display.textContent='يجري التحقق…';
    try {
      const creating=!lockVerifier;
      const salt=creating?Array.from(crypto.getRandomValues(new Uint8Array(16))):lockVerifier.salt;
      const hash=await passVerifier(phrase,salt);
      if(!creating&&hash!==lockVerifier.hash){display.textContent='كلمة المرور غير صحيحة.';return;}
      if(creating) {
        const next={salt,hash};
        if(!setStored(LOCK,JSON.stringify(next))) {display.textContent='تعذّر حفظ القفل في هذا المتصفح.';return;}
        lockVerifier=next;
      }
      if(!$('#admin').open) return;
      supervisor=true; render();renderAdmin('.admin-tab[aria-pressed="true"]');
    } catch {display.textContent='تعذّر إعداد الإشراف. جرّب متصفحًا حديثًا.';}
    finally {submit.disabled=false;}
  }
  document.addEventListener('submit',async e=>{
    const f=e.target, name=f.dataset.form;
    if(!name) return;
    e.preventDefault();const data=new FormData(f),id=f.dataset.id;
    if(name==='unlock') {await unlock(f,data);return;}
    if(!supervisor) return;
    const val=(key,max=100)=>clean(data.get(key),max);
    const int=(key,min,max,df)=>clamp(data.get(key),min,max,df);
    if(name==='section-score') {
      const k=val('key'); if(!FIXED.includes(k))return;
      f.querySelectorAll('input[name="score"]').forEach(el=>{const g=group(el.dataset.id);if(g)changeScore(g.id,k,clamp(el.value,0,999999,g.scores[k])-g.scores[k],scoreName(k));});
      notify('حُفظت الدرجات.');return;
    }
    if(name==='edit-group'||name==='add-group') {
      const n=val('name',80); if(!n)return;
      if(name==='edit-group') {const g=group(id);if(!g)return;g.name=n;g.members=val('members',8100).split(/\r?\n/u).map(x=>clean(x,80)).filter(Boolean).slice(0,100);}
      else {if(state.groups.length>=60)return notify('وصلت إلى الحد الأقصى للمجموعات.');state.groups.push({id:uid(),name:n,members:[],scores:blankScores()});}
    } else if(name==='current-day') {state.currentDay=int('day',1,DAYS,1); activeDay=state.currentDay;}
    else if(name==='edit-day') {if(!state.days[id]||!val('title'))return;state.days[id]={title:val('title'),note:val('note',400)};}
    else if(name==='levels') {
      if(!Object.hasOwn(STRATEGIES,val('strategy'))) return;
      state.strategy=val('strategy');state.times=state.times.map((x,i)=>int('time'+i,25,300,x));state.counts=state.counts.map((x,i)=>int('count'+i,1,12,x));
    } else if(name==='edit-game'||name==='add-game') {
      if(!val('title')) return;
      const fields={title:val('title'),desc:val('desc',250),duration:int('duration',1,1800,60),points:int('points',0,100,5)};
      if(name==='add-game') {if(state.customGames.length>=30)return notify('وصلت إلى الحد الأقصى للمسابقات المضافة.');state.customGames.push({id:uid(),...fields});}
      else {const r=[...state.games,...state.customGames].find(g=>g.id===id);if(!r)return;Object.assign(r,fields);}
    } else if(name==='edit-item'||name==='add-item') {
      const b=BANKS[selectedBank]; if(!b)return;
      const entry={id:name==='add-item'?uid():id,level:val('level'),...Object.fromEntries(b.fields.map(([k])=>[k,val(k,k==='text'?4000:250)]))};
      if(!validBank(selectedBank,entry)||!OLD_LEVELS.includes(entry.level))return notify('تحقق من حقول السؤال ومن تعليمات بنك الأسئلة.');
      if(name==='edit-item') state[selectedBank]=state[selectedBank].map(v=>v.id===id?entry:v);
      else {if(state[selectedBank].length>=200)return notify('وصلت إلى الحد الأقصى لهذا البنك.');state[selectedBank].push(entry);}
    } else if(name==='story') state.story=val('story',12000);
    else if(name==='edit-question'||name==='add-question') {
      const text=val('question',500);if(!text)return;
      if(name==='edit-question') {const q=state.questions.find(q=>q.id===id);if(!q)return;q.text=text;}
      else {if(state.questions.length>=100)return notify('وصلت إلى الحد الأقصى للأسئلة.');state.questions.push({id:uid(),text});}
    } else if(name==='admin-score') {
      const g=group(id);if(!g)return;
      POINT_KEYS.forEach(k=>changeScore(id,k,int(k,0,999999,g.scores[k])-g.scores[k],`تعديل ${scoreName(k)}`));
    } else if(name==='pdf') {
      const file=data.get('file');
      if(!file||file.size>20*1024*1024||!(await validPdf(file)))return notify('اختر ملف PDF صالحًا لا يتجاوز ٢٠ م.ب.');
      try {await pdfTransaction('write',{file}); f.reset(); render();notify('حُفظ ملف العرض على هذا المتصفح.');} catch {notify('تعذّر حفظ الملف محليًا.');}
      return;
    } else if(name==='import') {
      const file=data.get('file');if(!file?.size||file.size>4*1024*1024)return notify('اختر نسخة JSON يقل حجمها عن ٤ م.ب.');
      const raw=parse(await file.text());if(!raw||!Array.isArray(raw.groups)||![1,2].includes(raw.version))return notify('هذه ليست نسخة احتياطية صالحة للنادي.');
      if(!confirmLocal('استعادة النسخة ستستبدل درجات هذا الجهاز وإعداداته. متابعة؟'))return;
      state=normalize(raw);activeDay=state.currentDay;
    } else return;
    afterEdit();
  });

  function closeGame(ask=false) {
    if(!game)return;
    if(ask&&['playing','solved','turnEnd'].includes(game.phase)&&!confirmLocal('هل تريد الخروج؟ تبقى الدرجات المسجّلة، لكن لا يمكن متابعة هذا الدور.'))return;
    clearInterval(clock);clock=null;game=null;$('#stage').close();
  }
  $('#stage').addEventListener('cancel',e=>{e.preventDefault();closeGame(true);});
  document.querySelectorAll('dialog').forEach(d=>d.addEventListener('close',()=>{const n=d.querySelector('#notice');if(n){n.classList.remove('visible');document.body.append(n);}}));
  $('#openAdminBtn').addEventListener('click',()=>openAdmin());
  document.addEventListener('click',async e=>{
    const button=e.target.closest('[data-do]'); if(!button||button.disabled)return;
    const {do:action,id,key,index,value}=button.dataset;
    switch(action) {
      case 'day': activeDay=clamp(index,1,DAYS,1);render();$(`[data-do="day"][data-index="${activeDay}"]`)?.focus({preventScroll:true});break;
      case 'reading-step': if(READING.some(x=>x.key===key)) {readingKey=key;render();$(`[data-do="reading-step"][data-key="${key}"]`)?.focus({preventScroll:true});}break;
      case 'achievement-scores': showAchievementScores=!showAchievementScores;render();$('[data-do="achievement-scores"]')?.focus({preventScroll:true});break;
      case 'admin': openAdmin('scores');break;
      case 'admin-file': openAdmin('data');break;
      case 'open-game': openGame(id);break;
      case 'exit-game': closeGame(true);break;
      case 'close-game': closeGame();break;
      case 'prepare-match': if(game?.phase==='setup')startMatch();break;
      case 'begin-turn': if(game?.phase==='ready')beginTurn();break;
      case 'next-turn': if(game?.phase==='turnEnd')nextTurn();break;
      case 'advance': if(game?.phase==='solved')advance();break;
      default:
        if(game&&$('#stage').open) {
          if(game.phase==='solved'&&action==='award') {awardDirect(Number(value));paintSolved(`[data-do="award"][data-value="${Number(value)}"]`);return;}
          if(game.phase!=='playing') return;
          if(performance.now()>=game.deadline) {endTurn(true);return;}
          if(action==='pick')choose(Number(index));
          else if(action==='check-order')checkOrder();
          else if(action==='undo-pick') {game.rd.selected.pop();paintPlay();}
          else if(action==='skip')advance(true);
          else if(action==='hint')hint();
          else if(action==='speed-done')solve(game.def.type==='speed'?'سُجّل وقت القراءة.':'اكتملت الجولة.');
          else if(action==='mark-error') {penalty('سُجّل خطأ.');paintPlay();}
          else if(action==='award') {awardDirect(Number(value));paintPlay();}
          return;
        }
        if(!supervisor||!$('#admin').open) return;
        if(action==='admin-tab'&&Object.hasOwn(ADMIN_TABS,key)) {tab=key;renderAdmin('.admin-tab[aria-pressed="true"]');return;}
        if(action==='bank-tab'&&(['reading',...Object.keys(BANKS)].includes(key))) {selectedBank=key;renderAdmin('.bank-tabs .admin-tab[aria-pressed="true"]');return;}
        if(action==='lock-admin') {supervisor=false;render();renderAdmin();return;}
        if(action==='backup') {downloadBackup();return;}
        if(action==='export-html') {downloadPermanent();return;}
        if(action==='link-backup') {await linkBackup();return;}
        if(action==='remove-pdf') {
          if(!confirmLocal('إزالة نسخة PDF المحفوظة في هذا المتصفح؟'))return;
          try {await pdfTransaction('delete');render();notify('أُزيلت نسخة العرض المحلية.');}catch{notify('تعذّرت إزالة الملف.');}return;
        }
        if(action==='delete-group') {
          const g=group(id);if(!g||!confirmLocal(`حذف «${g.name}» ودرجاتها من هذا الجهاز؟`))return;
          state.groups=state.groups.filter(g=>g.id!==id);state.history=state.history.filter(h=>h.groupId!==id);
        } else if(action==='delete-game') {if(!confirmLocal('حذف المسابقة المضافة؟ ستبقى الدرجات المسجلة.'))return;state.customGames=state.customGames.filter(g=>g.id!==id);}
        else if(action==='delete-item'&&Object.hasOwn(BANKS,selectedBank)) {if(!confirmLocal('حذف هذا المدخل من بنك الأسئلة؟'))return;state[selectedBank]=state[selectedBank].filter(item=>item.id!==id);}
        else if(action==='delete-question') {if(!confirmLocal('حذف سؤال القصة؟'))return;state.questions=state.questions.filter(q=>q.id!==id);}
        else if(action==='clear-scores') {
          if(!confirmLocal('تصفير درجات جميع المجموعات من دون حذف أسمائها؟ لا يمكن التراجع عن التصفير.'))return;
          state.groups.forEach(g=>{g.scores=blankScores();});state.history=[];
        } else if(action==='undo-score') {
          const h=state.history.find(v=>v.id===id),g=h&&group(h.groupId);
          if(!g||state.history.find(v=>v.groupId===h.groupId&&v.key===h.key)!==h)return;
          g.scores[h.key]=clamp(g.scores[h.key]-h.delta,0,999999,0);state.history=state.history.filter(v=>v.id!==id);
        } else return;
        afterEdit();
    }
  });
  $('#stageContent').addEventListener('change',e=>{
    const el=e.target;
    if(game?.phase!=='setup')return;
    if(el.name==='match-level')game.level=clamp(el.value,0,2,0);
    else if(el.name==='selection-mode')game.selectionMode=el.value==='custom'?'custom':'all';
    else if(el.name==='match-team'){
      if(el.checked&&game.selected.length<4&&!game.selected.includes(el.value))game.selected.push(el.value);
      if(!el.checked)game.selected=game.selected.filter(x=>x!==el.value);
    } else return;
    const name=el.name,value=el.value;renderStage();
    [...$('#stageContent').querySelectorAll('input')].find(input=>input.name===name&&input.value===value)?.focus({preventScroll:true});
  });
  window.addEventListener('hashchange',()=>render(true));
  window.addEventListener('storage',e=>{
    if(e.key===LOCK) {supervisor=false;lockVerifier=parse(e.newValue);if(game)game.operator=false; if($('#admin').open)renderAdmin();}
    if(e.key===STORAGE&&!game&&!$('#admin').open) {state=normalize(parse(e.newValue));activeDay=state.currentDay;render();}
  });

  function downloadPermanent() {
    const copy=document.documentElement.cloneNode(true);
    ['screen','adminContent','stageContent','notice'].forEach(id=>copy.querySelector(`#${id}`).textContent='');
    copy.querySelector('#welcome').hidden=false;
    copy.querySelectorAll('dialog').forEach(d=>d.removeAttribute('open'));
    copy.querySelector('#club-embedded-data')?.remove();
    const tag=document.createElement('script');tag.type='application/json';tag.id='club-embedded-data';
    tag.textContent=JSON.stringify(state).replaceAll('<','\\u003c');copy.querySelector('body').append(tag);
    const href=URL.createObjectURL(new Blob(['<!DOCTYPE html>\n'+copy.outerHTML],{type:'text/html;charset=utf-8'}));
    const a=document.createElement('a');a.href=href;a.download='نادي-الطفل-القارئ-نسخة-خاصة.html';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);
  }
  let linkedFile=null, linkedWrite=Promise.resolve();
  function writeLinked() {
    if(!linkedFile)return;
    const handle=linkedFile, payload=JSON.stringify(state,null,2);
    linkedWrite=linkedWrite.catch(()=>{}).then(async()=>{const writer=await handle.createWritable();await writer.write(payload);await writer.close();}).catch(()=>{linkedFile=null;notify('توقّف الحفظ في الملف المرتبط. لم تتغير بيانات المتصفح.');});
  }
  async function linkBackup() {
    if(!window.showSaveFilePicker)return notify('الربط غير متاح في هذا المتصفح. استخدم تنزيل نسخة JSON.');
    try {
      linkedFile=await window.showSaveFilePicker({suggestedName:'نادي-الطفل-القارئ.json',types:[{description:'JSON',accept:{'application/json':['.json']}}]});
      writeLinked();notify('يرتبط الملف بالنسخ الاحتياطية حتى تغلق هذه الصفحة.');
    } catch(e) {if(e.name!=='AbortError')notify('تعذّر ربط ملف النسخ الاحتياطي.');}
  }

  render();
})();
