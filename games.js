// The list of games, shared by the home page and the menu bar on every game page.
// To add a game:
//   1. upload its page to the repo,
//   2. add one line to GAMES below,
//   3. add <script src="games.js"></script> inside the new page's <head>.
// icon: short text (like '123'), or an array of colors for a swatch grid (home page only).
const GAMES=[
{href:'numeri.html',title:'Numeri',desc:'Numbers from 0 to 999: read, listen, type.',icon:'123'},
{href:'colori.html',title:'Colori',desc:'Which colors change with gender and number.',icon:['#14181f','#7b4a2b','#f4cf2b','#d62d2d','#4fb2e8','#2f9e55']},
{href:'verbi.html',title:'Verbi',desc:'Present tense: -are, -ere, -ire and -isc verbs.',icon:'-ire'}
];

// Menu bar: shown on every page except the home page.
document.addEventListener('DOMContentLoaded',function(){
const here=location.pathname.split('/').pop();
if(here===''||here==='index.html')return;
const css=document.createElement('style');
css.textContent=
'.gnav{--n-ink:var(--ink,var(--tx,#14213d));--n-line:var(--line,var(--bd,#d9dccf));--n-mut:var(--mut,#5d6679);--n-card:var(--card,#fff);background:var(--n-card);border-bottom:1px solid var(--n-line);font-family:inherit;font-weight:600;font-size:.9375rem;line-height:1.2}'+
'.gnav .gin{max-width:560px;margin:0 auto;padding:0 8px;display:flex;align-items:stretch;gap:2px;overflow-x:auto;white-space:nowrap}'+
'.gnav a{color:var(--n-mut);text-decoration:none;padding:14px 10px 11px;border-bottom:3px solid transparent;margin-bottom:-1px}'+
'.gnav a:hover{color:var(--n-ink)}'+
'.gnav a:focus-visible{outline:3px solid var(--n-ink);outline-offset:-3px}'+
'.gnav a[aria-current=page]{color:var(--n-ink);border-bottom-color:var(--n-ink)}'+
'.gnav .home{color:var(--n-ink);margin-right:8px}'+
'.gnav .sep{width:1px;background:var(--n-line);margin:10px 6px 10px 0}';
document.head.appendChild(css);
const nav=document.createElement('nav');
nav.className='gnav';nav.setAttribute('aria-label','Games');
const inner=document.createElement('div');inner.className='gin';
const home=document.createElement('a');home.className='home';home.href='./';home.textContent='\u2190 All games';
const sep=document.createElement('span');sep.className='sep';sep.setAttribute('aria-hidden','true');
inner.append(home,sep);
GAMES.forEach(function(g){
const a=document.createElement('a');a.href=g.href;a.textContent=g.title;
if(g.href===here)a.setAttribute('aria-current','page');
inner.appendChild(a)});
nav.appendChild(inner);
document.body.insertBefore(nav,document.body.firstChild);
});
