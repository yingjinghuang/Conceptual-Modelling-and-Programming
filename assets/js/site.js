const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeKey = 'cmp-theme';
try { const saved = localStorage.getItem(themeKey); if (saved === 'dark' || saved === 'light') root.dataset.theme = saved; } catch {}
function updateThemeIcon(){ if(themeToggle){ const dark=root.dataset.theme==='dark'; themeToggle.textContent=dark?'☀':'☾'; themeToggle.setAttribute('aria-label', dark?'Switch to light mode':'Switch to dark mode'); } }
updateThemeIcon();
themeToggle?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem(themeKey,root.dataset.theme)}catch{}updateThemeIcon()});
const sidebar=document.getElementById('sidebar'), backdrop=document.getElementById('backdrop'), menu=document.getElementById('menuToggle');
function setMenu(open){sidebar?.classList.toggle('open',open);backdrop?.classList.toggle('show',open);menu?.setAttribute('aria-expanded',String(open));menu?.setAttribute('aria-label',open?'Close navigation':'Open navigation')}
menu?.addEventListener('click',()=>setMenu(!sidebar?.classList.contains('open')));
backdrop?.addEventListener('click',()=>setMenu(false));
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
sidebar?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
