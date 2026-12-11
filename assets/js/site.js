(function(){
  var root=document.documentElement;
  function store(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function read(k){try{return localStorage.getItem(k)}catch(e){return null}}

  /* ---------- Language ---------- */
  /* Each language is its own static page (/ and /tr/) so search engines index both.
     Remember the choice so the English page stops redirecting Turkish browsers. */
  var lang=root.lang==='tr'?'tr':'en';
  var langLink=document.getElementById('lang');
  var body=document.body,HOME=body.dataset.home||'/',BLOG=body.dataset.blog||'/blog/';
  /* The link points at this page's other-language version. Section anchors only exist on the homepage. */
  function gotoLang(){store('lang',langLink.dataset.lang);location.href=langLink.getAttribute('href')+(body.classList.contains('home')?location.hash:'')}
  langLink.addEventListener('click',function(e){e.preventDefault();gotoLang()});

  /* ---------- Copy link (articles) ---------- */
  [].forEach.call(document.querySelectorAll('.copy-link'),function(b){
    b.addEventListener('click',function(){
      var label=b.textContent,done=function(){b.textContent=b.dataset.done;setTimeout(function(){b.textContent=label},1800)};
      if(navigator.clipboard)navigator.clipboard.writeText(b.dataset.url).then(done,function(){});
    });
  });

  /* ---------- Theme ---------- */
  var themeBtn=document.getElementById('theme');
  var mq=window.matchMedia('(prefers-color-scheme: dark)');
  function isDark(){var t=root.dataset.theme;return t?t==='dark':mq.matches}
  function syncThemeBtn(){
    var d=isDark();themeBtn.textContent=d?'☀':'☾';
    themeBtn.setAttribute('aria-label',d?(lang==='tr'?'Açık temaya geç':'Switch to light theme'):(lang==='tr'?'Koyu temaya geç':'Switch to dark theme'));
  }
  function setTheme(t){root.dataset.theme=t;store('theme',t);syncThemeBtn()}
  themeBtn.addEventListener('click',function(){setTheme(isDark()?'light':'dark')});
  if(mq.addEventListener)mq.addEventListener('change',syncThemeBtn);
  syncThemeBtn();

  /* ---------- Terminal ---------- */
  var term=document.getElementById('term'),open=document.getElementById('termOpen'),
      log=document.getElementById('termLog'),input=document.getElementById('termIn'),
      history=[],hi=0,greeted=false;
  function esc(s){return s.replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function out(html,cls){var d=document.createElement('div');if(cls)d.className=cls;d.innerHTML=html;log.appendChild(d);log.scrollTop=log.scrollHeight}
  function t(en,tr){return lang==='tr'?tr:en}
  function go(id){var el=document.getElementById(id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});else location.href=HOME+'#'+id}
  var posts=[];try{posts=JSON.parse(document.getElementById('termPosts').textContent)}catch(e){}
  var cmds={
    help:function(){out(t(
      "commands:\n  whoami     who is this?\n  ai         what I build with AI\n  work       career\n  stack      tools of the trade\n  blog       latest articles\n  contact    get in touch\n  lang tr|en switch language\n  theme      toggle dark / light\n  clear      clear screen\n  exit       close terminal",
      "komutlar:\n  whoami     bu kim?\n  ai         AI ile neler yapıyorum\n  work       kariyer\n  stack      kullandığım araçlar\n  blog       son yazılar\n  contact    iletişim\n  lang tr|en dili değiştir\n  theme      koyu / açık tema\n  clear      ekranı temizle\n  exit       terminali kapat"),'h')},
    whoami:function(){out(t("Ufuk Özdemir — Senior Software Developer @ Nesine.com.\n15+ years of backend, now building agentic coding tools and AI servers.","Ufuk Özdemir — Senior Software Developer @ Nesine.com.\n15+ yıl backend; şimdi agentic kodlama araçları ve AI server'lar geliştiriyor."));go('about')},
    ai:function(){out(t("→ agentic coding tools\n→ AI servers\n→ AI for monitoring\n→ AI for performance","→ agentic kodlama araçları\n→ AI server'lar\n→ izleme için AI\n→ performans için AI"));go('ai')},
    work:function(){out(t("2021 → now   Nesine.com            Senior Software Developer\n2012 → 2021  Türkiye Jokey Kulübü  Senior Software Developer","2021 → bugün Nesine.com            Senior Software Developer\n2012 → 2021  Türkiye Jokey Kulübü  Senior Software Developer"));go('work')},
    stack:function(){out("ai:      agentic coding · AI servers · agent tooling\nbackend: C# · .NET Core · microservices\ndata:    SQL Server · MongoDB · Redis · RabbitMQ\nops:     Docker · Kubernetes");go('stack')},
    contact:function(){out('mail     <a href="mailto:ufuko@icloud.com">ufuko@icloud.com</a>\nlinkedin <a href="https://www.linkedin.com/in/ufuko/">linkedin.com/in/ufuko</a>\nx        <a href="https://twitter.com/ufukblog">@ufukblog</a>');go('contact')},
    lang:function(a){var l=a[0]||(lang==='tr'?'en':'tr');if(l!=='tr'&&l!=='en'){out(t("usage: lang tr|en","kullanım: lang tr|en"),'e');return}if(l===lang){out(t("already in English","zaten Türkçe"));return}out(l==='tr'?"dil: Türkçe →":"language: English →");setTimeout(gotoLang,250)},
    blog:function(){
      if(!posts.length){out(t("no articles yet — soon.","henüz yazı yok — yakında."));return}
      out(posts.map(function(p){return p.d+'  <a href="'+esc(p.u)+'">'+esc(p.t)+'</a>'}).join('\n')+'\n'+t('→ all: ','→ tümü: ')+'<a href="'+BLOG+'">'+BLOG+'</a>');
    },
    theme:function(a){var w=a[0];if(w!=='dark'&&w!=='light')w=isDark()?'light':'dark';setTheme(w);out(t("theme: ","tema: ")+w)},
    clear:function(){log.innerHTML=''},
    exit:function(){setTimeout(close,0)},
    sudo:function(){out(t("nice try. this incident will be reported to the agents.","güzel deneme. bu olay agent'lara bildirilecek."),'e')},
    ls:function(){out("about/  ai/  blog/  work/  stack/  contact/")}
  };
  cmds.hello=cmds.hi=function(){out(t("hey 👋  try 'contact'","selam 👋  'contact' yazmayı dene"))};
  function run(raw){
    var line=raw.trim();if(!line)return;
    history.push(line);hi=history.length;
    out(esc(line),'c');
    var parts=line.toLowerCase().split(/\s+/),fn=cmds[parts[0]];
    if(fn)fn(parts.slice(1));else out(t("command not found: ","komut bulunamadı: ")+esc(parts[0])+t(" — try 'help'"," — 'help' yaz"),'e');
  }
  function show(){
    term.classList.add('on');open.style.display='none';open.setAttribute('aria-expanded','true');
    if(!greeted){greeted=true;out(t("Welcome! Type 'help' to see what you can do.","Hoş geldin! Neler yapabileceğini görmek için 'help' yaz."),'h')}
    input.focus();
  }
  function close(){term.classList.remove('on');open.style.display='';open.setAttribute('aria-expanded','false');open.focus()}
  open.addEventListener('click',show);
  document.querySelector('.term-link').addEventListener('click',show);
  document.getElementById('termClose').addEventListener('click',close);
  input.addEventListener('keydown',function(e){
    if(e.key==='Enter'){e.preventDefault();run(input.value);input.value=''}
    else if(e.key==='ArrowUp'){if(hi>0){hi--;input.value=history[hi]}e.preventDefault()}
    else if(e.key==='ArrowDown'){if(hi<history.length){hi++;input.value=history[hi]||''}e.preventDefault()}
    else if(e.key==='Escape'){close()}
  });
  /* Backtick opens the terminal; on keyup so the character is not typed into the prompt. */
  document.addEventListener('keyup',function(e){
    if(e.key==='`'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!term.classList.contains('on')&&!/input|textarea|select/i.test(document.activeElement.tagName))show();
  });
})();

// Days since agentic coding started; the build writes a fallback, this keeps it current.
(function () {
  var el = document.getElementById('agenticDays');
  if (!el) return;
  var p = (el.getAttribute('data-since') || '').split('-');
  if (p.length !== 3) return;
  var start = Date.UTC(+p[0], p[1] - 1, +p[2]);
  var now = new Date();
  var today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  var days = Math.floor((today - start) / 86400000);
  if (days > 0) el.textContent = days;
})();
