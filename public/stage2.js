(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const load = (k, d) => { try { return JSON.parse(localStorage[k]) || d } catch { return d } };
const save = (k, v) => { try { localStorage[k] = JSON.stringify(v) } catch {} };
const ans = load('ans', {}), put = (k, v) => { v && v.length ? ans[k] = v : delete ans[k]; save('ans', ans) };
document.head.insertAdjacentHTML('beforeend', `<style>
.card,.flip{background:#fffdf6;border:2px solid var(--ink);border-radius:14px;padding:16px;text-align:center}
.grid{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));margin:16px 0}
main button,input{font:inherit;color:var(--ink);border:2px solid var(--ink);border-radius:24px;padding:10px 16px;background:#fffdf6;max-width:100%}
input{width:100%;margin:6px 0}main button{margin:4px;cursor:pointer}main button.on{background:var(--yellow)}
.flip{min-height:200px;border-radius:14px!important;margin:0!important}.flip .b,.flip.on .f{display:none}.flip.on .b{display:block;animation:turn .4s}
@keyframes turn{from{transform:rotateY(90deg)}}.big{display:block;font-size:3rem}
.doodle{display:flex;align-items:center;gap:12px;margin:24px 0}.doodle svg{width:90px;flex:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round}
.bubble{background:#fffdf6;border:2px solid var(--ink);border-radius:18px;padding:8px 14px}
.poster{border-radius:10px;padding:36px 8px;background:linear-gradient(var(--blue),var(--pink))}li button{padding:2px 10px}li.done span{text-decoration:line-through}
</style>`);
const doodle = (svg, text) => `<div class="doodle"><svg viewBox="0 0 100 100" fill="#fff">${svg}</svg><p class="bubble hand">${text}</p></div>`;
const bottle = '<defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="#f4a9bd"/><stop offset="1" stop-color="#8fc3ea"/></linearGradient></defs><rect x="38" y="6" width="24" height="14" rx="4"/><rect x="28" y="20" width="44" height="74" rx="14" fill="url(#g)"/>';
const fan = '<path d="M50 62v26M30 92h40"/><circle cx="50" cy="38" r="30"/><path fill="#cfe2ee" d="M50 38q-30-5-10-24zM50 38q20-24 24 2zM50 38q10 30-18 22z"/>';
const honey = '<path fill="#f2cf5b" d="M25 96q0-36 25-36t25 36z"/><circle cx="50" cy="36" r="24"/><path d="M28 28q22-30 44 0M41 36h.1M59 36h.1M40 47q10 8 20 0"/>';
const mouse = '<rect x="24" y="30" width="52" height="66" rx="26" fill="#cfe2ee"/><path d="M50 30v24M38 64h.1M62 64h.1M42 80q8-7 16 0"/><path fill="#b9854f" d="M32 30V6l10 12 8-14 8 14 10-12v24z"/>';
const dosa = '<path fill="#e9b35a" d="M6 76L78 20q22 22 14 48z"/><path d="M58 50h.1M76 46h.1M60 62q10 8 22-3"/>';
const sec = (id, title, html) => $('main').insertAdjacentHTML('beforeend', `<section id="${id}"><h2>${title}</h2>${html}</section>`);
const choice = (list, cls) => list.map(x => `<button class="${cls}">${x}</button>`).join('');

sec('facts', 'Things you probably didn\'t need to know.', `<div class="grid">${[
['🍦❄️','Winter or summer?','I genuinely prefer eating ice cream in winters more than summers.'],
['🧊','One-day learning challenge.','I learned the Rubik\'s Cube in one day, spent around a week polishing it, and my average solving time was approximately 1 minute 20 seconds.'],
['🐦','An unexpected wildlife experience.','I once touched an ostrich that was relatively friendly at first, before it became aggressive.<br><em>Questionable life decisions, documented for educational purposes.</em>']
].map(c => `<button class="flip"><span class="f"><span class="big">${c[0]}</span>${c[1]}<br><small>Tap to flip</small></span><span class="b">${c[2]}</span></button>`).join('')}</div>` + doodle(bottle, 'Recognised purchase. Approved aesthetic.'));

sec('truths', 'Let\'s see how well you know me.', `<p>Two truths and a lie. Tap the lie.</p>${choice(['1. I prefer eating ice cream in winter.','2. I learned to solve a Rubik\'s Cube in one day.','3. I once had a peaceful lifelong friendship with an ostrich.'], 'lie')}<p id="reveal" class="hand" aria-live="polite"></p>`);

sec('crore', 'Hypothetically speaking...', `<h3>If you randomly received ₹1 crore tomorrow, what would you buy?</h3><p>Pata hai, police ko de degi. Very responsible citizen behaviour.</p><p>But hypothetically, once all that is sorted, what random things would you buy?</p><p>Not talking about land, stocks, investments, or financial planning here.<br>I mean the things where your brain goes:<br>'Ya, thik hai... hmm, ye toh aur achha hai.'<br>'Ye toh chahiye. Matlab chahiye toh chahiye.'</p>${choice(['A dream gaming setup','An expensive musical instrument','A private cinema room','An unbelievable book collection','A ridiculous shoe collection','A personal creative studio','A giant aquarium','Something completely unnecessary'], 'chip')}
<input data-k="₹1 crore: own answer" placeholder="Or write your own"><input data-k="Skill to instantly master" placeholder="One random skill you'd instantly be great at?"><input data-k="Ridiculously satisfying" placeholder="Something ridiculously satisfying to you?">` + doodle(fan, 'I\'m a BIG fan of your top-notch motivational wallpapers.'));

sec('quick', 'Quick decisions. No overthinking.', `<div class="card" id="tot"></div>` + doodle(honey, 'Game khelne hai mujhe, phone dede!'));

sec('music', 'A few songs from my side.', `<p>Three songs. Different moods. No lengthy explanation required.</p><div class="grid">${[['Maan Ki Lagan','Rahat Fateh Ali Khan'],['Kithe Reh Gaya','Neeti Mohan, Abhijit Vaghani'],['Udeekan Vich','Armaan Bedil']].map(s => `<div class="card"><span class="big">🎵</span><h3>${s[0]}</h3>${s[1]}</div>`).join('')}</div><h3>Your turn. Recommend up to three songs.</h3>${[1,2,3].map(n => `<input data-k="Song ${n}" placeholder="Song ${n} and artist">`).join('')}`);

sec('movies', 'Cinema, opinions, and questionable recommendations.', `<h3>My recommendations</h3><div class="grid">${[['Your Name','Anime','🌠'],['A Silent Voice','Anime','🎐'],['Suzume','Anime','🚪'],['Chhichhore','Hindi film','🎓']].map(m => `<div class="card"><div class="poster big">${m[2]}</div><h3>${m[0]}</h3>${m[1]}</div>`).join('')}</div>
<details><summary>And there's more...</summary><ul><li>Migration</li><li>Swapped</li><li>How to Train Your Dragon (series)<ul><li>How to Train Your Dragon</li><li>How to Train Your Dragon 2</li><li>How to Train Your Dragon 3</li></ul></li><li>Ranabaali</li><li>Taqdeer</li><li>Karthik Calling Karthik</li></ul></details>
<h3>Your recommendations</h3><input data-k="Movie you recommend" placeholder="Movie name"><input data-k="Movie genre" placeholder="Genre (optional)"><input data-k="Why that movie" placeholder="Why? (optional)">
<h3>Watchlist</h3><input id="wi" placeholder="Add a movie"><button id="wa">Add</button><ul id="wl"></ul><h3>Your movie mood</h3><div class="card" id="quiz"></div>` + doodle(mouse, 'Crown because you tried Combat Master, which I don\'t play anymore. 😅') + doodle(dosa, 'She likes me more than you. 😉'));

$$('.flip').forEach(b => b.onclick = () => b.classList.toggle('on'));
$$('.lie').forEach(b => b.onclick = () => { $$('.lie').forEach(x => x.classList.toggle('on', x === b)); $('#reveal').textContent = '🐦 Number 3. Obviously. The ostrich was friendly for a little while. Things did not remain peaceful.' });
const picked = new Set(ans['₹1 crore picks'] || []);
$$('.chip').forEach(b => { const t = b.textContent; b.classList.toggle('on', picked.has(t)); b.onclick = () => { picked.has(t) ? picked.delete(t) : picked.add(t); b.classList.toggle('on'); put('₹1 crore picks', [...picked]) } });
$$('input[data-k]').forEach(i => { i.maxLength = 300; i.value = ans[i.dataset.k] || ''; i.oninput = () => put(i.dataset.k, i.value.trim()) });

function game(el, key, qs, end) {
  const got = [];
  const step = () => {
    const q = qs[got.length];
    el.innerHTML = q ? `<p>${got.length + 1} of ${qs.length}</p>` + choice(q, '') : `<p class="hand">${end(got)}</p><button>Play again</button>`;
    $$('button', el).forEach(b => b.onclick = () => {
      if (!q) { got.length = 0; return step() }
      b.classList.add('on'); $$('button', el).forEach(x => x.disabled = true);
      setTimeout(() => { got.push(b.textContent); if (got.length === qs.length) put(key, got); step() }, 250);
    });
  };
  step();
}
game($('#tot'), 'This or That', [['Chai','Coffee'],['Mountains','Beach'],['Sunrise','Sunset'],['Books','Movies'],['Calls','Texts'],['Planned','Spontaneous'],['Rainy days','Winter mornings'],['Old songs','New songs']], g => `${g.join(', ')}.<br>Decisions have been made. Your personality report is currently under unnecessary scientific review.`);
game($('#quiz'), 'Movie mood', [['Thriller','Comedy'],['Plot twists','Comfort movies'],['Cinema hall','At home'],['Old classics','Modern releases'],['Rewatch a great one','Discover a new one']], g => `Your ideal movie night: ${g.join(' + ')}. Very official, not at all scientific.`);

let list = load('watch', []);
const show = () => {
  const ul = $('#wl'); ul.textContent = list.length ? '' : 'Nothing here yet.';
  list.forEach((m, i) => {
    const li = document.createElement('li'); li.className = m.d ? 'done' : '';
    li.innerHTML = '<span></span> <button>Watched</button><button>Remove</button>'; li.firstChild.textContent = m.t;
    const [w, r] = $$('button', li);
    w.onclick = () => { m.d = !m.d; save('watch', list); show() };
    r.onclick = () => { list.splice(i, 1); save('watch', list); show() };
    ul.append(li);
  });
};
$('#wa').onclick = () => { const t = $('#wi').value.trim(); if (t) { list.push({t}); $('#wi').value = ''; save('watch', list); show() } };
show();
$('nav a[href="#yashi"]').insertAdjacentHTML('afterend', '<a href="#facts">Fun</a><a href="#music">Music</a><a href="#movies">Movies</a>');
})();
