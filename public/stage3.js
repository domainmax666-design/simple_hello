(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sec = (id, title, html) => $('main').insertAdjacentHTML('beforeend', `<section id="${id}"><h2>${title}</h2>${html}</section>`);
document.head.insertAdjacentHTML('beforeend', `<style>
textarea{width:100%;min-height:220px;font:inherit;padding:12px;border-radius:14px;border:2px solid var(--ink)}
.sticky{background:var(--yellow)!important;border-radius:3px!important;rotate:-3deg;font:600 1.2rem Caveat,cursive!important}
.secret{border:0!important;background:none!important;opacity:.45}
label{display:block;margin:8px 0;white-space:pre-line}label input{width:auto;margin-right:8px}[hidden]{display:none!important}
nav{overflow-x:auto;justify-content:flex-start;white-space:nowrap}@media(min-width:760px){nav{justify-content:center}}
#stars{position:fixed;z-index:3;top:8px;right:10px;font-size:.75rem;pointer-events:none}@media(min-width:760px){#stars{top:58px}}
</style>`);

sec('exchange', 'Knowledge exchange programme.', `<p>I might know a few random things. You probably know something I don't. Seems like a fair exchange.</p><h3>What would you like me to teach you?</h3><div>${['Something about music or instruments','A technology trick','A random useful skill','Something completely unexpected','Let you decide'].map(x => `<button class="learn">${x}</button>`).join('')}</div><input data-a="You could teach me" placeholder="And what is one thing you could teach me?">`);
sec('ask', 'The question box.', `<p>If there's something you've wondered about, this is the place.</p><p><small>Something random about me · technology · a recommendation · a completely unnecessary question · anything else.</small></p><input data-a="My question for you" placeholder="Your question (only sent if you choose to)">`);
sec('note', '✉️ One folded note', `<details><summary>Open it</summary><p class="card hand">Anyway, I hope this little corner was worth exploring.<br><br>I had fun putting all these random things together, and I hope at least a few of them made you smile.<br><br>That's probably enough internet customisation for one person. 😅</p></details>`);
sec('answers', 'Your Answers, One Last Thing.', `<p>Well, you've answered a few things along the way. Here's your little collection.</p><input data-a="Favourite section" placeholder="Your favourite section (optional)">
<p id="none">Looks like you explored without answering much. That's perfectly fine.</p><div id="pick"></div>
<button id="all">Select all</button><button id="off">Deselect all</button><button id="clear">Clear my responses</button><br>
<button id="send" class="on">Send My Answers to Saksham</button>
<div id="preview" hidden><p>Only what you ticked is included. Edit it however you like. WhatsApp will open with this text, and nothing is sent until you press Send there.</p><textarea id="msg" aria-label="Message preview"></textarea><button id="wa" class="on">Open WhatsApp and Send</button><button id="copy">Copy My Answers</button><span id="said" aria-live="polite"></span></div>`);
sec('bye', 'And that\'s pretty much it.', `<p>Thanks for exploring this little corner of the internet.</p><p>Hope at least one thing here made you smile, and hopefully the memories were worth documenting.</p><p>That's all. No grand conclusion. No hidden assignment. Just a little collection of random things.</p><h3>I have officially run out of random things to put on this website. Your turn to bring some chaos.</h3><button id="feedback">Send a little feedback</button><p class="hand" id="joke"></p>`);
if (C.showFooterJoke) $('#joke').textContent = C.footerJoke;

$$('[data-a]').forEach(i => { i.maxLength = 300; i.value = ans[i.dataset.a] || ''; i.oninput = () => put(i.dataset.a, i.value.trim()) });
const learn = new Set(ans['Teach me'] || []);
$$('.learn').forEach(b => { const t = b.textContent; b.classList.toggle('on', learn.has(t)); b.onclick = () => { learn.has(t) ? learn.delete(t) : learn.add(t); b.classList.toggle('on'); put('Teach me', [...learn]) } });

const groups = {'Your ₹1 crore ideas':/^₹1/, 'Your This or That choices':/^This/, 'Songs you recommended':/^Song/, 'Movies you recommended':/^(Movie (you|genre)|Why)/, 'Your movie mood':/^Movie mood/, 'Knowledge exchange':/^(Teach|You could)/, 'Other responses':/./};
const chosen = new Set();
const message = () => { $('#msg').value = 'Hey! Here are my answers:\n\n' + $$('#pick input:checked').map(c => c.parentNode.textContent).join('\n\n') };
function draw() {
  const box = $('#pick'), left = new Set(Object.keys(ans));
  box.textContent = ''; $('#none').hidden = left.size > 0;
  for (const [title, re] of Object.entries(groups)) {
    const keys = [...left].filter(k => re.test(k));
    if (!keys.length) continue;
    const card = document.createElement('div'); card.className = 'card'; card.style.textAlign = 'left';
    card.innerHTML = `<h3>${title}</h3>`;
    keys.forEach(k => {
      left.delete(k);
      const l = document.createElement('label'), c = document.createElement('input');
      c.type = 'checkbox'; c.checked = chosen.has(k);
      c.onchange = () => { c.checked ? chosen.add(k) : chosen.delete(k); message() };
      l.append(c, `${k}: ${[].concat(ans[k]).join(', ')}`); card.append(l);
    });
    box.append(card);
  }
  if (!$('#preview').hidden) message();
}
window.onAns = draw; draw();
const tick = on => $$('#pick input').forEach(c => { if (c.checked !== on) c.click() });
$('#all').onclick = () => tick(true); $('#off').onclick = () => tick(false);
const open = () => { $('#preview').hidden = false; $('#said').textContent = '' };
$('#send').onclick = () => { open(); if (chosen.size) message(); else $('#msg').value = Object.keys(ans).length ? 'Hey! I checked out your little website. ' : 'Hey! I checked out your little website. My favourite section was ______.' ; $('#preview').scrollIntoView() };
$('#feedback').onclick = () => { open(); $('#msg').value = 'Hey! I checked out your little website. My favourite section was ______. Also, here\'s something I wanted to tell you: ______'; $('#preview').scrollIntoView() };
$('#wa').onclick = () => window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent($('#msg').value)}`, '_blank', 'noopener');
$('#copy').onclick = async () => { try { await navigator.clipboard.writeText($('#msg').value); $('#said').textContent = ' Copied ✓' } catch { $('#msg').select(); $('#said').textContent = ' Press and hold the text to copy.' } };
$('#clear').onclick = () => { if ($('#clear').dataset.sure) { try { localStorage.clear() } catch {} location.reload() } else { $('#clear').dataset.sure = 1; $('#clear').textContent = 'Tap again to delete everything' } };

[['memories','You weren\'t supposed to find this.'],['facts','Congratulations. You clicked a completely unnecessary button.'],['yashi','Yello Yashi department is watching.'],['music','This website has a surprisingly high number of unnecessary details.']].forEach(([id, t]) => {
  const b = document.createElement('button'); b.className = 'sticky'; b.textContent = '📌 ?';
  b.onclick = () => b.textContent = t; $('#' + id).append(b);
});
const star = document.createElement('button'); star.className = 'secret'; star.textContent = '⭐'; star.setAttribute('aria-label', 'A tiny star');
star.onclick = () => { star.style.opacity = 1; star.textContent = '🌟 Well, you found something that wasn\'t even necessary. That\'s impressive.' };
$('#movies').append(star);
$('nav a[href="#movies"]').insertAdjacentHTML('afterend', '<a href="#answers">Share</a>');
document.body.append($('#stars'));
})();
