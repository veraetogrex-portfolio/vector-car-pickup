// VECTOR Car Pickup · Coral Quay dashboard — zero dependencies.
// <section class="cq" data-assets="assets/"></section> becomes the pickup dashboard of Lena Shore at Coral Quay · South Pier
// on Sat, Dec 12, with one active booking: session CQ-4092 · Dune Convertible · bay C12 · $64 paid · Sat 16:30 → Sun 16:30.
// Overview: the booking, the pickup queue, South Pier, the return time, readiness by row and the help desk; the numbers count up on open.
// Fleet: the cars at the station; Roof down folds the soft top of the Dune Convertible (the same photo, only the roof moves), Roof up raises it.
// Pickup activity: pickups per hour; pointing at a bar shows its pickups and the average wait, leaving it closes the tip.
// Pass preview: the pickup pass in three layouts, Standard, Express and Postcard; the car, bay C12 and $64 stay on every one.
// The roof and the pass layout are previews: the booking, price and bay never change.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<rect x="3.5" y="3.5" width="7" height="8" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="5" rx="1.5"/><rect x="13.5" y="11.5" width="7" height="9" rx="1.5"/><rect x="3.5" y="14.5" width="7" height="6" rx="1.5"/>',
    fleet: '<path d="M4 16v-4l2.5-5h11L20 12v4"/><path d="M2.5 12h19v4.5h-19zM6 19.5v-3M18 19.5v-3"/><path d="M7 14.2h1.5M15.5 14.2H17"/>',
    activity: '<path d="M4 20V10M9.3 20V5M14.6 20v-8M20 20V8"/>',
    pass: '<path d="M3 6.5h18v3.2a2.3 2.3 0 0 0 0 4.6v3.2H3v-3.2a2.3 2.3 0 0 0 0-4.6z"/><path d="M9 7v10" stroke-dasharray="1.6 2"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.5"/><path d="M12 16.6v.8"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    back: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>',
    ok: '<path d="m5 12 5 5 9-10"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    up: '<path d="M4 15h16M7 15l2.5-5h5L17 15"/><path d="M12 7V3M10 5l2-2 2 2"/>',
    down: '<path d="M4 15h16M6.5 15c1.5-1.8 3.5-2.6 5.5-2.6s4 .8 5.5 2.6"/><path d="M12 3v6M10 7l2 2 2-2"/>',
    seat: '<path d="M8 3h5l1 9H9zM7 12h9l1 5H6zM8 17v4M15 17v4"/>',
    bag: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V4.5h6V7"/>',
    car: '<path d="M4 16v-4l2.5-5h11L20 12v4"/><path d="M2.5 12h19v4.5h-19z"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5"/>',
    wait: '<path d="M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9"/>',
    photo: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 16 5-5 4 4 3-3 6 6"/><circle cx="16" cy="9" r="1.6"/>',
    express: '<path d="M13 3 5 13h6l-1 8 8-10h-6z"/>',
    std: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M8 10h8M8 14h5"/>',
  };
  const NAV = [['overview', 'Overview'], ['fleet', 'Fleet'], ['activity', 'Pickup activity'], ['pass', 'Pass preview']];

  // the one station and the one booking every section works with
  const R = { session: 'CQ-4092', station: 'Coral Quay', spot: 'South Pier', counter: 'Counter 4', car: 'Dune Convertible', cls: 'Convertible', bay: 'C12', row: 'C',
    paid: '$64', pickup: 'Sat, Dec 12 · 16:30', ret: 'Sun, Dec 13 · 16:30', now: 'Sat, Dec 12 · 15:52' };
  const ME = { name: 'Lena Shore', pic: 'lena.jpg' };
  const ROOF = ['roof-up.jpg', 'roof-lift.jpg', 'roof-half.jpg', 'roof-down.jpg'];
  const QUEUE = [['4', 'ready for pickup', 'keys at the counter'], ['2', 'in check-in', 'about 3 min each'], ['1', 'returning', 'due 16:10']];
  const ROWS = [['A', 6, 8], ['B', 5, 6], ['C', 7, 9], ['D', 3, 5]];
  const FLEET = [['Dune Convertible', 'Convertible · 4 seats', 'roof-up.jpg', 'C12 · yours', 'is-mine'], ['Harbor Coupe', 'Coupe · 4 seats', 'coupe.jpg', '2 free', ''], ['Pier SUV', 'SUV · 5 seats', 'suv.jpg', '1 free', ''], ['Lido Hatch', 'Hatchback · 5 seats', 'hatch.jpg', 'Booked till 18:00', 'is-off']];
  const SPECS = [['car', 'Class', 'Convertible', 'soft top · 12 s'], ['seat', 'Seats', '4', 'automatic'], ['bag', 'Trunk', '1 large + 1 cabin', '240 l with the roof down'], ['pin', 'Station', `${R.station} · ${R.bay}`, `row ${R.row}, under the canopy`]];
  const HOURS = [['08', 2], ['09', 3], ['10', 4], ['11', 3], ['12', 5], ['13', 4], ['14', 6], ['15', 7], ['16', 8], ['17', 6], ['18', 5], ['19', 3], ['20', 2]];
  const LOAD = [['A', 72], ['B', 88], ['C', 64], ['D', 40]];
  const LAYOUTS = [['standard', 'Standard', 'std', 'Car, bay and times on one sheet'], ['express', 'Express', 'express', 'Bay and demo QR on the edge'], ['postcard', 'Postcard', 'photo', 'Station photo with the time grid']];
  const FIELDS = [['ret', 'Show return time'], ['price', 'Show price'], ['qr', 'Show demo QR'], ['photo', 'Show the car photo'], ['help', 'Help line on the back']];
  // what each layout puts on the pass: the switches follow the layout
  const SHOWS = { standard: ['ret', 'price', 'help'], express: ['ret', 'price', 'qr', 'photo', 'help'], postcard: ['ret', 'price', 'help'] };

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let A = 'assets/';
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  const head = (h, p, extra = '') => `<div class="cq-ch"><div><h2>${h}</h2>${p ? `<p>${p}</p>` : ''}</div>${extra}</div>`;
  const rows = list => `<dl class="cq-rows">${list.map(([i, k, v]) => `<div><dt>${svg(P[i], { s: 15 })}${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  // a demo QR: a fixed pattern seeded from the session number, it encodes nothing
  const qr = () => {
    let s = 4092, c = '';
    const finder = (x, y) => (x < 3 && y < 3) || (x > 7 && y < 3) || (x < 3 && y > 7);
    for (let y = 0; y < 11; y++) for (let x = 0; x < 11; x++) {
      s = (s * 1103515245 + 12345) % 2147483648;
      const on = finder(x, y) ? !(x % 8 === 1 && y % 8 === 1) : s % 7 < 3;
      if (on) c += `<rect x="${x}" y="${y}" width="1.02" height="1.02"/>`;
    }
    return `<svg class="cq-qr" viewBox="0 0 11 11" role="img" aria-label="Demo QR, no data">${c}</svg>`;
  };

  // ——— shell ———
  const side = () => `<aside class="cq-side">
    <div class="cq-brand"><span class="cq-logo">${svg('<path d="M3.5 5h4l4.5 10 4.5-10h4L13.5 20h-3z"/>', { s: 20, w: 1.6 })}</span><span><b>VECTOR</b><i>Car Pickup</i></span></div>
    <nav class="cq-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="cq-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span></button>`).join('')}</nav>
    <div class="cq-side-sec"><p class="cq-side-h">Your booking</p>
      <div class="cq-side-bk"><b>${R.session}</b><i>${R.car} · ${R.bay}</i><i>${R.paid} paid · Sat 16:30</i></div></div>
    <div class="cq-side-foot">
      <button class="cq-nav-b is-s">${svg(P.help, { s: 17 })}<span>Help desk</span></button>
      <button class="cq-nav-b is-s">${svg(P.settings, { s: 17 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="cq-top">
    <div class="cq-sign"><b>${R.station.toUpperCase()}</b><i>${R.spot} · pickup desk</i></div>
    <span class="cq-open"><i></i>${R.counter} open till 21:00</span>
    <label class="cq-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search cars and bookings" aria-label="Search cars and bookings"></label>
    <span class="cq-chip">${svg(P.sun, { s: 16 })}27° · Sunny</span>
    <span class="cq-time">${R.now}</span>
    <button class="cq-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="cq-me">${img('cq-ava', ME.pic, ME.name)}<span><b>${ME.name}</b><i>Session ${R.session}</i></span></span>
  </header>`;

  const title = (h, p) => `<div class="cq-title"><h1>${h}</h1><p>${p}</p></div>`;

  // ——— screens ———
  const overview = () => `<section class="cq-view" data-v="overview" aria-label="Overview">
    ${title('Overview', `${R.station} · ${R.spot} · Saturday`)}
    <div class="cq-card cq-book">
      <div class="cq-book-ph">${img('cq-ph', 'roof-up.jpg', `The ${R.car} at ${R.station}`)}<span class="cq-tag">Active booking</span><button class="cq-book-hint" data-go="fleet">${svg(P.down, { s: 15 })}Roof down · preview in Fleet</button></div>
      <div class="cq-book-b">
        <p class="cq-kick">${R.session} · ${R.station}</p>
        <h2 class="cq-book-h">${R.car}</h2>
        <div class="cq-book-row"><span class="cq-bay">Bay <b>${R.bay}</b></span><span class="cq-paid"><b>${R.paid}</b> paid</span></div>
        ${rows([['clock', 'Pick up', R.pickup], ['back', 'Return', R.ret]])}
      </div>
    </div>
    <div class="cq-card cq-sum">${head('Pickups now', `${R.station} · updated 15:52`, '<span class="cq-live"><i></i>Live</span>')}
      <ul class="cq-queue">${QUEUE.map(([n, t, s]) => `<li><b class="cq-count" data-to="${n}">${n}</b><span><em>${t}</em><i>${s}</i></span></li>`).join('')}</ul></div>
    <div class="cq-card cq-pier">${img('cq-ph', 'row-c.jpg', `South Pier, row ${R.row} under the canopy`)}<span class="cq-cap"><b>${R.spot}</b><i>${R.counter} · row ${R.row} · 60 m</i></span></div>
    <div class="cq-card cq-ret">${head('Return', 'same counter')}
      <p class="cq-big">16:30</p><p class="cq-ret-d">Sun, Dec 13 · in 24 h 38 min</p>
      ${rows([['pin', 'Where', `${R.counter} · row ${R.row}`], ['up', 'Roof', 'up when you return']])}</div>
    <div class="cq-card cq-ready">${head('Ready by row', '21 of 28 cars cleaned and fuelled', '<span class="cq-legend"><i></i>ready</span>')}
      <ul class="cq-lanes">${ROWS.map(([r, a, b], j) => `<li class="${r === R.row ? 'is-mine' : ''}" style="--j:${j}"><b>Row ${r}</b><span class="cq-lane"><i style="--w:${Math.round(a / b * 100)}%"></i></span><em>${a}/${b}</em></li>`).join('')}</ul></div>
    <div class="cq-card cq-help">${head('Help desk', `Ray · ${R.counter}`)}
      <p class="cq-help-t">Keys for ${R.bay} are ready from 16:25.</p>
      <button class="cq-ghost">${svg(P.phone, { s: 15 })}Call the desk</button></div>
  </section>`;

  const roof = () => `<div class="cq-roof">${ROOF.map((f, i) => i ? `<img class="cq-roof-${i}" src="${esc(A + f)}" alt="" draggable="false">` : img('cq-roof-0', f, `The ${R.car}, ivory with a plum soft top`)).join('')}</div>`;

  const fleet = () => `<section class="cq-view" data-v="fleet" aria-label="Fleet">
    ${title('Fleet', `${R.station} · ${R.spot} · 4 models today`)}
    <div class="cq-card cq-list">${head('At the station', 'Sat, Dec 12')}
      <div class="cq-filt"><button aria-pressed="true">All</button><button>Open-top</button><button>SUV</button></div>
      <ul>${FLEET.map(([n, s, f, a, c]) => `<li class="${c}">${img('cq-th', f, n)}<span><b>${n}</b><i>${s}</i></span><em>${a}</em></li>`).join('')}</ul>
      <div class="cq-list-foot">${rows([['car', 'Free now', '8 of 28 cars'], ['clock', 'Next return', 'Row B · 16:10']])}</div></div>
    <div class="cq-card cq-hero">
      <div class="cq-hero-ph">${roof()}<span class="cq-tag">${R.car} · bay ${R.bay}</span></div>
      <div class="cq-hero-act">
        <div class="cq-seg" role="group" aria-label="Soft top preview"><button data-roof="up" aria-pressed="true">${svg(P.up, { s: 17 })}Roof up</button><button data-roof="down" aria-pressed="false">${svg(P.down, { s: 17 })}Roof down</button></div>
        <span class="cq-state"><span class="cq-st-c">${svg(P.up, { s: 15 })}Closed</span><span class="cq-st-o">${svg(P.sun, { s: 15 })}Open</span></span>
        <span class="cq-hint">Preview · price and bay stay the same</span>
      </div>
    </div>
    ${SPECS.map(([i, k, v, s]) => `<div class="cq-card cq-spec">${svg(P[i], { s: 18 })}<p>${k}</p><b>${v}</b><i>${s}</i></div>`).join('')}
  </section>`;

  const activity = () => `<section class="cq-view" data-v="activity" aria-label="Pickup activity">
    ${title('Pickup activity', `${R.station} · today, 08:00–20:00`)}
    <div class="cq-card cq-stat">${svg(P.key, { s: 18 })}<p>Pickups today</p><b>58</b><i>6 more than last Saturday</i></div>
    <div class="cq-card cq-stat">${svg(P.wait, { s: 18 })}<p>Average wait</p><b>5 min</b><i>at ${R.counter}</i></div>
    <div class="cq-card cq-stat">${svg(P.ok, { s: 18 })}<p>On time</p><b>94%</b><i>cars ready by the slot</i></div>
    <div class="cq-card cq-chart">${head('Pickups per hour', 'Point at a bar to see the wait', '<span class="cq-legend"><i></i>pickups</span>')}
      <div class="cq-plot">
        <div class="cq-grid"><span>10</span><span>8</span><span>6</span><span>4</span><span>2</span><span>0</span></div>
        <div class="cq-bars">${HOURS.map(([h, n], i) => `<div class="cq-col${h === '16' ? ' is-key' : ''}" data-h="${h}" style="--i:${i}"><span class="cq-b" style="--h:${n / 10}"></span><em>${h}:00</em></div>`).join('')}</div>
        <div class="cq-tip" role="status"><b>16:00 · this hour</b><span>8 pickups · 4 min avg wait</span></div>
      </div></div>
    <div class="cq-card cq-mini cq-spot"><div class="cq-spot-ph">${img('cq-ph', 'row-c.jpg', `${R.spot}, row ${R.row}`)}</div>${head(R.spot, `${R.counter} · open till 21:00`)}${rows([['pin', 'Counter', R.counter], ['clock', 'Busiest', '15:00–17:00'], ['key', 'Next pickup', `${R.bay} · 16:30`], ['help', 'On shift', 'Ray, Mia, Tomas']])}</div>
    <div class="cq-card cq-mini cq-load">${head('Row load', 'cars out now')}<ul>${LOAD.map(([r, p]) => `<li><b>Row ${r}</b><span class="cq-lane"><i style="--w:${p}%"></i></span><em>${p}%</em></li>`).join('')}</ul></div>
  </section>`;

  const passCard = () => `<div class="cq-pass" data-layout="standard">
    <div class="cq-pass-ph">${img('cq-ph', 'postcard.jpg', `${R.station} from the pier`)}<span class="cq-pass-greet">Coral Quay · South Pier</span></div>
    <div class="cq-pass-main">
      <p class="cq-pass-k">Pickup pass · ${R.station} · ${R.spot}</p>
      <h3 class="cq-pass-car">${R.car}</h3>
      <p class="cq-pass-sub">Convertible · ivory, plum soft top · 4 seats</p>
      <div class="cq-pass-mid"><p class="cq-pass-bay">Bay <b>${R.bay}</b></p><div class="cq-pass-pic">${img('cq-ph', 'roof-up.jpg', R.car)}<span>Row ${R.row} · under the canopy · 60 m from ${R.counter}</span></div></div>
      <dl class="cq-pass-grid"><div><dt>Pick up</dt><dd>Sat 16:30</dd></div><div><dt>Return</dt><dd>Sun 16:30</dd></div><div><dt>Paid</dt><dd class="cq-pass-paid">${R.paid} paid</dd></div><div><dt>Booking</dt><dd>${R.session}</dd></div></dl>
    </div>
    <div class="cq-pass-edge"><b>${R.bay}</b>${qr()}<i>Demo QR</i></div>
  </div>`;

  const pass = () => `<section class="cq-view" data-v="pass" aria-label="Pass preview">
    ${title('Pass preview', `${R.session} · ${R.car} · bay ${R.bay}`)}
    <div class="cq-card cq-set">${head('Layout', 'How the pass looks at the counter')}
      <div class="cq-lays" role="radiogroup" aria-label="Pass layout">${LAYOUTS.map(([id, l, i, s]) => `<button class="cq-lay" role="radio" data-layout="${id}" aria-checked="${id === 'standard'}">${svg(P[i], { s: 18 })}<span><b>${l}</b><i>${s}</i></span></button>`).join('')}</div>
      <p class="cq-sub-h">Data on the pass</p>
      <ul class="cq-fields">${FIELDS.map(([k, t]) => `<li data-f="${k}"><span>${t}</span><i class="cq-sw"></i></li>`).join('')}</ul>
      <p class="cq-sub-h">Send to</p>
      <div class="cq-send">${img('cq-ava', ME.pic, ME.name)}<span><b>${ME.name}</b><i>phone wallet · email copy</i></span></div>
      <button class="cq-btn">${svg(P.ok, { s: 16, w: 2.2 })}Use this layout</button>
    </div>
    <div class="cq-card cq-prev"><span class="cq-prev-tag">${svg(P.pass, { s: 14 })}Live preview</span>${passCard()}</div>
    <div class="cq-card cq-info">${svg(P.pin, { s: 18 })}<p>Place</p><b>Bay ${R.bay}</b><i>row ${R.row}, under the canopy</i></div>
    <div class="cq-card cq-info">${svg(P.key, { s: 18 })}<p>Pick up</p><b>16:30</b><i>${R.pickup}</i></div>
    <div class="cq-card cq-info">${svg(P.back, { s: 18 })}<p>Return</p><b>16:30</b><i>${R.ret}</i></div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('cq-bg', 'station-bg.jpg')}<div class="cq-tint"></div><div class="cq-shell">${side()}<main class="cq-main">${top()}<div class="cq-views">${overview()}${fleet()}${activity()}${pass()}</div></main></div>`;
    const st = { view: 'overview', roof: 'up', layout: 'standard', tip: false };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

    // the roof preview: four photos of one shot, the soft top folds in 0.6 s, the body never moves
    const setRoof = (to, anim = true) => {
      if (st.roof === to && anim) return;
      st.roof = to; root.dataset.top = to;   // the soft top state lives on data-top: data-roof only marks the two buttons
      root.classList.remove('is-folding', 'is-raising');
      if (anim) { void root.offsetWidth; root.classList.add(to === 'down' ? 'is-folding' : 'is-raising'); }
      root.querySelectorAll('[data-roof]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.roof === to)));
    };
    const setLayout = (id) => {
      st.layout = id; root.querySelector('.cq-pass').dataset.layout = id;
      root.querySelectorAll('.cq-lay').forEach(b => b.setAttribute('aria-checked', String(b.dataset.layout === id)));
      root.querySelectorAll('.cq-fields li').forEach(li => li.querySelector('.cq-sw').classList.toggle('is-on', SHOWS[id].includes(li.dataset.f)));
    };
    const tip = (on) => { st.tip = on; root.classList.toggle('is-tip', on); };
    // the pickup numbers: the first-frame phase holds zeros and empty lanes, count() fills them in 0.9 s
    let raf = 0;
    const counts = [...root.querySelectorAll('.cq-count')];
    const intro = () => { cancelAnimationFrame(raf); root.classList.add('is-intro'); root.classList.remove('is-counting'); counts.forEach(el => { el.textContent = '0'; }); };
    const count = () => {
      cancelAnimationFrame(raf); root.classList.remove('is-intro'); root.classList.add('is-counting');
      const t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 900), e = 1 - Math.pow(1 - k, 3); counts.forEach(el => { el.textContent = Math.round(e * +el.dataset.to); }); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    };
    const go = (v, enter = true) => {
      const prev = root.querySelector('.cq-view.is-on'), next = root.querySelector(`.cq-view[data-v="${v}"]`);
      if (!next) return;
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.cq-view').forEach(e => e.classList.toggle('is-on', e === next));
      tip(false);
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 200);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1500);
      }
      root.querySelectorAll('.cq-nav-b[data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
    };
    // the runner's seam: back to the first-frame phase with no intro motion
    const fresh = () => { timers.forEach(clearTimeout); timers = []; setRoof('up', false); setLayout('standard'); tip(false); intro(); };
    const reset = () => { fresh(); root.querySelectorAll('.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter')); go('overview', false); };

    root.addEventListener('click', e => {
      const r = e.target.closest('[data-roof]'); if (r) return setRoof(r.dataset.roof);
      const l = e.target.closest('.cq-lay'); if (l) return setLayout(l.dataset.layout);
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    });
    // the 16:00 bar answers the pointer; leaving it closes the tip
    const key = root.querySelector('.cq-col.is-key');
    key.addEventListener('pointerenter', () => tip(true));
    key.addEventListener('pointerleave', () => tip(false));

    root.querySelectorAll('.cq-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    later(count, 400);   // a first visit counts the numbers up once; Overview later keeps them
    root.cq = { go, setRoof, setLayout, tip, count, intro, reset, fresh, state: st };
  };

  document.querySelectorAll('.cq').forEach(mount);
})();
