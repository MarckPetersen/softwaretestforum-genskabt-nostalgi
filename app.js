{
// ---------- Hjælpere ----------
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MD = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DAG = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
// phpBB's engelske datoformat, fx "Sat Aug 16, 2008 9:14 pm"
const dato = s => {
  const [d, t] = s.split(' '), [y, m, dd] = d.split('-').map(Number);
  const u = DAG[new Date(Date.UTC(y, m - 1, dd)).getUTCDay()];
  let ud = `${u} ${MD[m - 1]} ${String(dd).padStart(2, '0')}, ${y}`;
  if (t) { const [h, n] = t.split(':').map(Number); ud += ` ${h % 12 || 12}:${String(n).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; }
  return ud;
};
const kortDato = s => { const [y, m, d] = s.split('-').map(Number); return `${d}. ${['januar','februar','marts','april','maj','juni','juli','august','september','oktober','november','december'][m - 1]} ${y}`; };
const SMIL = {':)':'smile',';)':'wink',':D':'biggrin',':lol:':'lol',':cry:':'cry',':cool:':'cool',':eek:':'eek',':roll:':'rolleyes',':twisted:':'twisted',':wink:':'wink',':idea:':'idea'};
const smil = s => esc(s).replace(/:lol:|:cry:|:cool:|:eek:|:roll:|:twisted:|:wink:|:idea:|:\)|;\)|:D/g, k => `<img src="img/smiles/icon_${SMIL[k]}.gif" alt="${k}" width="15" height="15">`);

// ---------- Tal, der regnes ud af indholdet ----------
const emner = Object.entries(EMNER).map(([id, [f, titel, vis, p]]) => ({id: +id, f, titel, vis, p, sidst: p[p.length - 1]}));
const alleIndlaeg = emner.flatMap(e => e.p);
const nyest = (a, b) => b.sidst[1].localeCompare(a.sidst[1]);
const iForum = f => emner.filter(e => e.f === f).sort(nyest);
const antal = u => alleIndlaeg.filter(p => p[0] === u).length;
const bruger = u => `<a href="#bruger-${u}">${esc(BRUGERE[u][0])}</a>`;
const rang = u => {
  if (u === 1) return ['Site Admin', 5];
  const n = antal(u);
  return n >= 8 ? ['Testguru', 4] : n >= 6 ? ['Senior tester', 3] : n >= 4 ? ['Tester', 2] : ['Testspire', 1];
};
const sidste = e => `${dato(e.sidst[1])}<br>${bruger(e.sidst[0])} <a href="#emne-${e.id}" aria-label="Vis seneste indlæg i ${esc(e.titel)}">&#9658;</a>`;

// ---------- Ikoner (tegnet på ny, de originale ligger i forum/templates) ----------
const ikon = laast => `<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11.5" fill="#fff" stroke="#6d93ab" stroke-width="2"/>${laast
  ? '<path d="M9.5 12V9.5a3.5 3.5 0 0 1 7 0V12" fill="none" stroke="#444" stroke-width="2"/><rect x="7.5" y="11.5" width="11" height="8" fill="#444"/>'
  : '<path d="M6.5 9h5l1.500 1.500h6.500v8h-13z" fill="#d1d7dc" stroke="#555"/>'}</svg>`;
const mini = '<svg viewBox="0 0 12 13" aria-hidden="true"><path d="M1.500.5h6l3 3v9h-9z" fill="#dee3e7" stroke="#069"/><path d="M3.500 5.500h5M3.500 7.500h5M3.500 9.500h3" stroke="#069"/></svg>';

// ---------- Forsiden og dens undersider ----------
const modul = (titel, indhold) => `<section class="module"><h2>${titel}</h2><div>${indhold}</div></section>`;
const liste = o => `<ul>${Object.entries(o).map(([id, a]) => `<li><a href="#artikel-${id}">${esc(a[0])}</a></li>`).join('')}</ul>`;
const MENU = [['forside','Home'],['forum','Virtuelle forum'],['blogs','Blogs'],['links','Links'],['kontakt','Kontakt']];
const side = (aktiv, sti, indhold) => `<div id="site"><div id="container"><div id="container2">
<div id="header"><span id="date">Saturday, 16 August 2008</span><span>${sti ? `<a href="#forside">Home</a> &#8250; ${esc(sti)}` : 'Home'}</span></div>
<div id="banner_out"><div id="sitetitle"><a href="#forside">Software Test Forum</a></div></div>
<div id="topmenu"></div>
<div id="maincontent">
<div id="left">${modul('Main Menu', `<nav aria-label="Hovedmenu">${MENU.map(([h, n]) => `<a class="mainlevel" href="#${h}"${h === aktiv ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav>`)}${modul('Nyheder &amp; Artikler', liste(ARTIKLER))}</div>
<main id="content">${indhold}</main>
<div id="right">${modul('Konferencer', liste(MOEDER))}${modul('Job og karriere', liste(JOB))}${modul('Test værktøjer', '<ul><li><a href="#emne-14">Fejlliste i regneark?</a></li><li><a href="#emne-8">Når alle scripts er røde</a></li></ul>')}</div>
</div>
<div id="bottom"></div>
<div id="footer"><p>Nostalgisk genskabelse. Ikke et aktivt forum. <a href="#om">Læs mere</a></p><p>&copy; 2008 Software Test Forum</p><p>Design by <a href="http://www.ueberkrass.de">www.ueberkrass.de</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>, tilpasset)</p></div>
</div></div></div>`;
const tilbage = '<a class="back_button" href="#forside">Tilbage</a>';

const forside = () => side('forside', '', `<h1>Velkommen til "Software Test Forum" et virtuelle netværks forum</h1>
<div class="thumbs"><a href="#forum">Forum<img src="img/thumb-forum.png" alt="Forummet" width="200" height="120"></a><a href="#blogs">Blogs<img src="img/thumb-blog.png" alt="Bloggen Testerens dagbog" width="200" height="140"></a></div>
<p>Arbejder du professionelt med software test og mangler du et virtuelle netværks forum, hvor du kan dele dine test succes'er, udfordringer og finde nye ideer, så er det her "softwaretestforum.dk" noget for dig.</p>
<p>Dette virtuelle forum er for dem der arbejder professionelt med software test. Omdrejningspunktet er det tilhørende gratis virtuelle forum og mulighed for at følge forskellige personers professionelle synsvinkler og erfaringer via Blogs.</p>
<p>Under menuen til venstre vil du finde et menu punkt der hedder <a href="#forum">"Virtuelle forum"</a>. Her vil du kunne dele viden ved at stille og svare på spørgsmål, med en bred vifte af udfordringer i forhold til at arbejde professionelt med software test. Du vil eksempelvis kunne se følgende kategorier: Teknikker til test, Test Automatisering, Test Management, Kvalitetssikring, Test værktøjer og kurser, certificering, jobs.</p>
<p>Under menuen til venstre vil du også finde et menu punkt der hedder <a href="#blogs">"Blogs"</a>. Her vil forskellige personer publicere deres Blog og fortælle om erfaringer fra professionen som tester.</p>
<p><br>Hilsen<br>Softwaretestforum</p>
<section id="sponsorer" aria-labelledby="sponsortitel"><h2 id="sponsortitel">Sponsorer</h2>
<p>Forummet blev sponsoreret af firmaer, der så en interesse i at styrke vidensdelingen og opbygningen af et forum om softwaretest til gavn for hele branchen.</p>
<ul>${SPONSORER.map(([navn, slogan, logo]) => `<li><svg viewBox="0 0 64 64" aria-hidden="true">${logo}</svg><b>${esc(navn)}</b><span>${esc(slogan)}</span></li>`).join('')}</ul>
<p class="small">Firmaerne og logoerne her er opdigtede.</p></section>`);

const artikel = id => {
  const a = ARTIKLER[id] || JOB[id] || MOEDER[id];
  return a && side('', a[0], `<h1>${esc(a[0])}</h1><p class="small">${kortDato(a[1])}</p>${a[2].map(p => `<p>${esc(p)}</p>`).join('')}${tilbage}`);
};
const links = () => side('links', 'Links', `<h1>Links</h1><p>Her lå links til blogs, foreninger og værktøjer for testere. De gamle links er ikke taget med, da mange af siderne er væk i dag.</p><p>Forummets gruppe på LinkedIn og to steder at læse om softwaretest i dag:</p><ul><li><a href="https://www.linkedin.com/groups/82683/">Software Test Forum på LinkedIn</a></li><li><a href="https://www.istqb.org">ISTQB</a></li><li><a href="https://www.dstb.dk">Danish Software Testing Board</a></li></ul>${tilbage}`);
const kontakt = () => side('kontakt', 'Kontakt', `<h1>Kontakt</h1><p><b>Formularen er kun til pynt.</b> Den viser, hvordan kontaktsiden kunne se ud dengang. Det, du skriver, bliver hverken sendt eller gemt.</p><form id="kontaktform"><label for="k-navn">Dit navn</label><input id="k-navn" autocomplete="off"><label for="k-tekst">Besked</label><textarea id="k-tekst" rows="6"></textarea><button class="button">Send</button></form><p id="kontaktsvar" role="status"></p>`);
const om = () => side('', 'Historien bag forummet', `<h1>Historien bag softwaretestforum.dk</h1>
<p>Jeg er iværksætter, teknologientusiast og community manager, og i 2008 grundlagde jeg softwaretestforum.dk. Det blev et af Danmarks første netfællesskaber om softwaretest og kvalitetssikring.</p>
<h2>Et sted at dele viden</h2>
<p>Forummet var for dem, der arbejdede professionelt med softwaretest, testledelse og de værktøjer, der hører til. Her kunne man stille spørgsmål, dele erfaringer og møde andre fra faget på tværs af brancher.</p>
<h2>Det voksede</h2>
<p>Forummet blev kendt i testmiljøet og nåede op på over 600 medlemmer og 2.500 debattråde. Det blev sponsoreret af førende navne i branchen: TestHuset, 7N, TestExpo, Sogeti Danmark, Delta, Ative, DANSK-IT og Softwaretest.dk.</p>
<h2>Fra forum til LinkedIn</h2>
<p>softwaretestforum.dk kørte fra 2008 til 2018. Undervejs gik det over til at være <a href="https://www.linkedin.com/groups/82683/">en gruppe på LinkedIn</a>.</p>
<h2>Hvorfor genskabe det?</h2>
<p>Af ren nostalgi. Siden viser, hvordan det så ud og føltes at klikke rundt i sommeren 2008. Forummet er ikke aktivt, og det er ikke meningen, at det skal blive det.</p>
<h2>Det, der er ægte</h2>
<p>Forsidens grafik, farver og opbygning kommer fra en backup af den rigtige side. Velkomstteksten, menuerne og de første forumkategorier er læst af fra små, gamle skærmbilleder.</p>
<h2>Det, der er genskabt</h2>
<p>Forummets tabeller, farver og ikoner er tegnet på ny efter et gammelt skærmbillede. Resten af kategorierne er et bud.</p>
<h2>Det, der er opdigtet</h2>
<p>Alle brugere, indlæg, artikler, jobopslag, møder og blogindlæg er fundet på til lejligheden. Det samme er de fire sponsorer på forsiden. Ligheder med rigtige testere skyldes, at testere ligner hinanden.</p>
<p>Man kan klikke rundt, men ikke logge ind, søge eller skrive. Siden gemmer ingenting om dig.</p>${tilbage}`);

// ---------- Bloggen ----------
const blogs = () => `<div id="blog"><header><h1>Testerens dagbog</h1><p>Små historier fra et langt liv med fejl. Et supplement til debatten på Software Test Forum.</p></header><div class="cols"><main>${BLOG.map(([t, d, p]) => `<article><div class="d">${d}</div><h2>${esc(t)}</h2>${p.map(x => `<p>${esc(x)}</p>`).join('')}</article>`).join('')}</main><aside><h2>Blogarkiv</h2><p>2008 (2)<br>&nbsp; august (1)<br>&nbsp; juli (1)</p><h2>Om mig</h2><p>Opdigtet tester med rigtig kaffe i koppen.</p><p>Nostalgisk genskabelse. Ikke et aktivt forum. <a href="#om">Læs mere</a></p><p><a href="#forside">Til Software Test Forum</a></p></aside></div></div>`;

// ---------- Forummet ----------
const NAV = [['faq','FAQ'],['ikke-aktiv','Search'],['medlemmer','Memberlist'],['ikke-aktiv','Usergroups'],['ikke-aktiv','Register'],['ikke-aktiv','Profile'],['ikke-aktiv','Log in to check your private messages'],['ikke-aktiv','Log in']];
const ramme = indhold => `<div id="forum"><div id="top"><a id="logo" href="#forum">Software Test Forum</a><div><b>www.softwaretestforum.dk</b><p>Virtuelle netværks Forum for dem som arbejder professionelt med software test.</p><nav aria-label="Forummenu">${NAV.map(([h, n]) => `<a href="#${h}">${mini}${n}</a>`).join(' ')}</nav></div></div><main>${indhold}</main><p class="copy">Nostalgisk genskabelse. Ikke et aktivt forum. <a href="#om">Læs mere</a><br><br><a class="tilbage" href="#forside">Tilbage til forsiden</a><br><br>Udseende efter phpBB 2 (subSilver) &copy; phpBB Group</p></div>`;
const sti = (...dele) => `<div class="nav"><a href="#forum">www.softwaretestforum.dk Forum Index</a>${dele.map(d => ' -&gt; ' + d).join('')}</div>`;

const oversigt = () => ramme(`<div class="bar"><div>The time now is ${dato(NU)}${sti()}</div><div class="r"><a href="#ubesvarede">View unanswered posts</a></div></div>
<table class="line"><thead><tr><th colspan="2">Forum</th><th class="h">Topics</th><th>Posts</th><th class="h">Last Post</th></tr></thead><tbody>${KATEGORIER.map(([navn, fs]) => `<tr class="cat"><td colspan="5">${esc(navn)}</td></tr>${fs.map(f => {
  const e = iForum(f);
  return `<tr><td class="ic">${ikon(FORA[f][2])}</td><td><a class="fl" href="#forum-${f}">${esc(FORA[f][0])}</a><span class="ds">${esc(FORA[f][1])}</span></td><td class="r2 n h">${e.length}</td><td class="r2 n">${e.reduce((s, x) => s + x.p.length, 0)}</td><td class="r2 l h">${e.length ? sidste(e[0]) : 'No Posts'}</td></tr>`;
}).join('')}`).join('')}</tbody></table>
<div class="bar"><span>All times are GMT + 1 Hour</span></div>
<table class="line"><tbody><tr class="cat"><td colspan="2"><a href="#medlemmer">Who is Online</a></td></tr><tr><td class="ic">${ikon(0)}</td><td class="sm">Our users have posted a total of <b>${alleIndlaeg.length}</b> articles<br>We have <b>${Object.keys(BRUGERE).length}</b> registered users<br>The newest registered user is <b>${bruger(Math.max(...Object.keys(BRUGERE)))}</b></td></tr></tbody></table>`);

const emneTabel = (es, medForum) => `<table class="line"><thead><tr><th colspan="2">Topics</th><th>Replies</th><th class="h">Author</th><th class="h">Views</th><th class="h">Last Post</th></tr></thead><tbody>${es.map(e => `<tr><td class="ic">${ikon(FORA[e.f][2])}</td><td><a class="fl" href="#emne-${e.id}">${esc(e.titel)}</a>${medForum ? `<span class="ds">${esc(FORA[e.f][0])}</span>` : ''}</td><td class="r2 n">${e.p.length - 1}</td><td class="r3 n h" style="width:110px">${bruger(e.p[0][0])}</td><td class="r2 n h">${e.vis}</td><td class="r3 l h">${sidste(e)}</td></tr>`).join('')}</tbody></table>`;
const knapper = (laast, svar) => `<div><a class="btn" href="#ikke-aktiv">${laast ? 'locked' : 'new topic'}</a>${svar && !laast ? ' <a class="btn" href="#ikke-aktiv">post reply</a>' : ''}</div>`;

const forumside = f => FORA[f] && ramme(`<h1>${esc(FORA[f][0])}</h1><div class="bar">${knapper(FORA[f][2])}</div><div class="bar">${sti(`<a href="#forum-${f}">${esc(FORA[f][0])}</a>`)}</div>${emneTabel(iForum(f))}<div class="bar"><span>Page <b>1</b> of <b>1</b></span><span class="r">All times are GMT + 1 Hour</span></div>`);
const ubesvarede = () => ramme(`<h1>Unanswered posts</h1><div class="bar">${sti()}</div>${emneTabel(emner.filter(e => e.p.length === 1).sort(nyest), 1)}`);

const forfatter = u => { const [r, n] = rang(u); return `<b>${bruger(u)}</b><span class="sm">${r}</span><br><img src="img/star/${n}.gif" alt="${n} af 5 stjerner"><span class="sm">Joined: ${dato(BRUGERE[u][1]).slice(4)}</span><br><span class="sm">Posts: ${antal(u)}</span><br><span class="sm h">Location: ${esc(BRUGERE[u][2])}</span>`; };
const emneside = id => {
  const e = emner.find(x => x.id === id);
  if (!e) return;
  const f = FORA[e.f];
  return ramme(`<h1>${esc(e.titel)}</h1><div class="bar">${knapper(f[2], 1)}</div><div class="bar">${sti(`<a href="#forum-${e.f}">${esc(f[0])}</a>`)}</div>
<table class="line"><thead><tr><th>Author</th><th>Message</th></tr></thead><tbody>${e.p.map(([u, t, tekst], i) => {
    const c = i % 2 ? 'r2' : '';
    return `<tr class="post"><td class="au ${c}">${forfatter(u)}</td><td class="${c}"><div class="ph"><span>Posted: ${dato(t)} &nbsp; Post subject: ${i ? 'Re: ' : ''}${esc(e.titel)}</span><a class="btn xs" href="#ikke-aktiv">quote</a></div><div class="pb">${smil(tekst)}</div>${BRUGERE[u][3] ? `<div class="sig">${smil(BRUGERE[u][3])}</div>` : ''}</td></tr><tr class="gap"><td colspan="2"></td></tr>`;
  }).join('')}</tbody></table>
<div class="bar">${knapper(f[2], 1)}<span class="r">All times are GMT + 1 Hour<br>Page <b>1</b> of <b>1</b><br><a href="#ikke-aktiv">Watch this topic for replies</a></span></div>${sti(`<a href="#forum-${e.f}">${esc(f[0])}</a>`)}`);
};

const medlemmer = () => ramme(`<h1>Memberlist</h1><div class="bar">${sti()}</div><table class="line"><thead><tr><th class="h">#</th><th>Username</th><th>Location</th><th class="h">Joined</th><th>Posts</th></tr></thead><tbody>${Object.keys(BRUGERE).map(Number).map((u, i) => `<tr><td class="n h">${i + 1}</td><td class="fl">${bruger(u)}</td><td class="r2">${esc(BRUGERE[u][2])}</td><td class="r2 l h">${dato(BRUGERE[u][1]).slice(4)}</td><td class="r2 n">${antal(u)}</td></tr>`).join('')}</tbody></table>`);
const profil = u => {
  if (!BRUGERE[u]) return;
  const [navn, siden, by, sig] = BRUGERE[u], [r, n] = rang(u);
  return ramme(`<h1>Viewing profile :: ${esc(navn)}</h1><div class="bar">${sti()}</div><table class="line"><tbody><tr><td><b>Rank</b></td><td class="r2">${r}<br><img src="img/star/${n}.gif" alt="${n} af 5 stjerner"></td></tr><tr><td><b>Joined</b></td><td class="r2">${dato(siden).slice(4)}</td></tr><tr><td><b>Total posts</b></td><td class="r2">${antal(u)}</td></tr><tr><td><b>Location</b></td><td class="r2">${esc(by)}</td></tr>${sig ? `<tr><td><b>Signature</b></td><td class="r2">${smil(sig)}</td></tr>` : ''}<tr><td><b>Topics</b></td><td class="r2">${emner.filter(e => e.p.some(p => p[0] === u)).sort(nyest).map(e => `<a href="#emne-${e.id}">${esc(e.titel)}</a>`).join('<br>')}</td></tr></tbody></table>`);
};
const faq = () => ramme(`<h1>Frequently Asked Questions</h1><div class="bar">${sti()}</div><table class="line"><tbody>${[
  ['Hvordan opretter jeg en profil?', 'Se emnet <a href="#emne-1">Sådan opretter du en profil</a>. I genskabelsen kan man dog ikke oprette sig.'],
  ['Hvorfor skal min profil godkendes?', 'For at holde spam væk. Alle profiler blev godkendt i hånden.'],
  ['Hvad er reglerne for debatten?', 'De står i emnet <a href="#emne-2">Debatregler - læs inden du skriver</a>.'],
  ['Hvad betyder stjernerne?', 'Jo flere indlæg, jo flere stjerner. De siger intet om, hvor mange fejl man har fundet.']
].map(([q, a]) => `<tr class="cat"><td>${q}</td></tr><tr><td>${a}</td></tr>`).join('')}</tbody></table>`);
const ikkeAktiv = () => ramme(`<div class="bar">${sti()}</div><table class="line info"><thead><tr><th>Information</th></tr></thead><tbody><tr><td>Det her er en genskabelse, så funktionen virker ikke.<br><br><a href="#" id="retur">Klik her for at gå tilbage</a><br><a href="#om">Læs om genskabelsen</a></td></tr></tbody></table>`);

// ---------- Links i ny fane ----------
// 'alle' = alle links, 'eksterne' = kun links til andre sider. Menupunkter, "Home" og "Tilbage" bliver altid i samme fane.
// Inde på forummet skifter links bare siden. Kun links til andre hjemmesider åbner i ny fane dér.
const NY_FANE = 'alle';
const nyFane = () => document.querySelectorAll('a[href]').forEach(a => {
  const ekstern = /^https?:/.test(a.getAttribute('href'));
  const sammeFane = a.matches('.mainlevel, #date + span a, #sitetitle a, .back_button, .tilbage, #retur') || (!ekstern && (NY_FANE !== 'alle' || document.body.className === 'f'));
  a.target = sammeFane ? '' : '_blank';
  a.rel = sammeFane ? '' : 'noopener';
});

// ---------- Navigation ----------
const SIDER = {forside, links, kontakt, om, blogs, forum: oversigt, medlemmer, faq, ubesvarede, 'ikke-aktiv': ikkeAktiv};
const MEDID = {forum: forumside, emne: emneside, bruger: profil, artikel};
let forrige = 'forum', nu = '';
const vis = () => {
  const h = location.hash.slice(1) || 'forside', m = h.match(/^([a-z]+)-(\d+)$/);
  if (h === 'ikke-aktiv' && nu && nu !== h) forrige = nu;
  const html = (m && MEDID[m[1]] ? MEDID[m[1]](+m[2]) : Object.hasOwn(SIDER, h) && SIDER[h]()) || forside();
  app.innerHTML = html;
  document.body.className = html.startsWith('<div id="forum"') ? 'f' : html.startsWith('<div id="blog"') ? 'b' : '';
  nyFane();
  const o = app.querySelector('h1');
  document.title = h === 'forside' || !o ? 'Software Test Forum (genskabt)' : `${o.textContent} - Software Test Forum (genskabt)`;
  if (nu) { scrollTo(0, 0); const mål = app.querySelector('main'); mål.tabIndex = -1; mål.style.outline = 'none'; mål.focus({preventScroll: true}); }
  nu = h;
};
addEventListener('hashchange', vis);
app.addEventListener('click', e => { if (e.target.closest('#retur')) { e.preventDefault(); location.hash = forrige; } });
app.addEventListener('submit', e => { e.preventDefault(); document.getElementById('kontaktsvar').textContent = 'Det her er en genskabelse, så beskeden bliver ikke sendt.'; });

// ---------- Infoboksen ----------
const note = document.getElementById('note'), knap = document.getElementById('noteknap');
const aaben = ja => { note.classList.toggle('open', ja); knap.setAttribute('aria-expanded', ja); document.getElementById('notetegn').textContent = ja ? '–' : '+'; };
knap.addEventListener('click', () => aaben(!note.classList.contains('open')));
// Kun foldet ud på forsiden, så den ikke fylder i hver ny fane
aaben(innerWidth > 640 && ['', '#', '#forside'].includes(location.hash));
vis();
}
