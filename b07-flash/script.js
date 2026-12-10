// VECTOR Car Pickup — zero dependencies.
// <section class="cp" data-assets="assets/"></section> becomes the rental pickup of Nia Cole on Thu, Dec 10, 20:44,
// with one booking: Coral Quay · South pier · Slate compact · CQR 482 · pickup 20:40–21:00 · return Fri, 21:00.
// Pickup: the live view of row B from the counter camera, three alike cars in B06, B07, B08.
// Flash lights: only the car in B07 answers with its headlights, the wet asphalt under it catches the light,
// the bay and the plate stay marked and Check this car opens.
// Vehicle check: the car from the front with its plate, the three bays, the plate on the booking, the colour,
// the checklist and the return terms. Confirm CQR 482 opens the digital key.
// Digital key: the status card turns from Key pending into Key ready for the same car, plate and rental period.
// Pickup keeps the confirmed booking until Replay demo.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    pickup: '<path d="M5 17V12l2-5h10l2 5v5"/><path d="M3.5 12h17v5h-17zM6.5 20v-3M17.5 20v-3"/><circle cx="7.5" cy="14.5" r=".9"/><circle cx="16.5" cy="14.5" r=".9"/>',
    check: '<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8.5 3.5V6h7V3.5M8 12l2.5 2.5L16 9"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16 7l2.5 2.5M13.5 9.5 15.5 11.5"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 1 1 3.4 2.4c-.6.3-1 .8-1 1.5v.5"/><circle cx="12" cy="17" r=".6"/>',
    flash: '<path d="M4 9.5h4.5M4 14.5h4.5"/><path d="M11 6.5c4.5 0 8 2.4 8 5.5s-3.5 5.5-8 5.5z"/>',
    pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    back: '<path d="M4 12a8 8 0 1 0 2.3-5.6"/><path d="M4 4v4h4"/>',
    ok: '<path d="m5 12 5 5 9-10"/>',
    door: '<path d="M5 21V4.5A1.5 1.5 0 0 1 6.5 3h9A1.5 1.5 0 0 1 17 4.5V21M3 21h18"/><circle cx="14" cy="12.5" r=".9"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="m10 21 2-6 3 3v4M8 11l3-3.5 3 1.5 2 3M12 15l-1-4"/>',
    gate: '<path d="M3 20V8M21 20V8M3 11h18M7 11l3-3M12 11l3-3"/>',
    fuel: '<path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h14M5 10h10M15 8l3 3v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>',
    seat: '<path d="M8 3h5l1 9H9zM7 12h9l1 5H6zM8 17v4M15 17v4"/>',
    bag: '<rect x="4" y="7" width="16" height="13" rx="2.5"/><path d="M9 7V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v2"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    cam: '<rect x="3" y="7" width="13" height="10" rx="2"/><path d="m16 11 5-3v8l-5-3"/>',
    star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    warn: '<path d="M12 4 2.5 20h19z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.2" r=".6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    call: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1.5 1.5 0 0 1-1.5 1.5A16.5 16.5 0 0 1 3.5 5.5 1.5 1.5 0 0 1 5 4z"/>',
  };
  const NAV = [['pickup', 'Pickup'], ['check', 'Vehicle check'], ['key', 'Digital key'], ['help', 'Help']];

  // the one booking the reel follows
  const R = { station: 'Coral Quay', spot: 'South pier', id: 'CQ-0831', car: 'Slate compact', plate: 'CQR 482', bay: 'B07', row: 'B',
    bays: ['B06', 'B07', 'B08'], window: '20:40–21:00', ret: 'Fri, 21:00', start: 'Thu, Dec 10 · 20:51', end: 'Fri, Dec 11 · 21:00', now: 'Thu, Dec 10 · 20:44', left: '16 min' };
  const ME = { name: 'Nia Cole', pic: 'nia.jpg', role: 'Driver since 2019' };
  const CAR = [['seat', '5 seats · automatic'], ['bag', '2 large bags'], ['fuel', 'Fuel full · 612 km']];
  const WALK = [['door', 'Leave by the pier door', 'right of the counter'], ['walk', 'Row B is 40 m on the left', 'under the palms, bays B06–B08'], ['flash', 'Flash lights to find your car', 'it answers with its headlights']];
  const CHECKS = [['Walk-around photos', '4 of 4 · staff, 20:31'], ['No new damage', 'since the last return'], ['Fuel full', '612 km range'], ['Clean inside', 'checked 20:31']];
  const RETURN = [['clock', 'Return by', `${R.ret} · row B`], ['fuel', 'Fuel', 'full, as picked up'], ['warn', 'Late return', '$18 per hour']];
  const AT_COUNTER = [['ok', 'Nothing to sign', `you confirmed ${R.plate} in ${R.bay}`], ['phone', 'Unlock with your phone', 'hold it near the driver door handle'], ['gate', 'Drive out by the pier gate', `it opens for ${R.plate}`]];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  let A = 'assets/';
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  const plate = (cls = '') => `<span class="cp-plate ${cls}">${R.plate}</span>`;
  const meta = rows => `<dl class="cp-meta">${rows.map(([i, k, v, attr = '']) => `<div><dt>${svg(P[i], { s: 15 })}${k}</dt><dd${attr}>${v}</dd></div>`).join('')}</dl>`;
  const status = () => `<span class="cp-status"><span class="cp-st-pend">${svg(P.key, { s: 13 })}Key pending</span><span class="cp-st-ready">${svg(P.ok, { s: 13, w: 2.2 })}Key ready</span></span>`;

  // the three bays from above: B07 in the middle, the counter below
  const bays = () => `<svg class="cp-bays" viewBox="0 0 300 150" role="img" aria-label="Row B: bays B06, B07 and B08, your car in B07">
    <path class="cp-bays-line" d="M20 18V110M110 18V110M190 18V110M280 18V110M20 18H280"/>
    ${R.bays.map((b, i) => { const x = 25 + i * 85 + (i ? 5 * i : 0); const mine = b === R.bay;
      return `<g class="cp-bay${mine ? ' is-mine' : ''}"><rect class="cp-bay-fill" x="${x - 2}" y="20" width="${mine ? 78 : 76}" height="88" rx="6"/><rect class="cp-bay-car" x="${x + 14}" y="30" width="44" height="66" rx="12"/><rect class="cp-bay-roof" x="${x + 21}" y="50" width="30" height="26" rx="6"/>${mine ? `<path class="cp-bay-beam" d="M${x + 20} 100l-6 14M${x + 52} 100l6 14"/>` : ''}<text x="${x + 36}" y="134">${b}</text></g>`; }).join('')}
  </svg>`;

  // a key fob in outline: it draws in as the key is issued
  const fob = () => `<svg class="cp-fob" viewBox="0 0 120 160" aria-hidden="true"><path pathLength="1" d="M38 22h44a14 14 0 0 1 14 14v78a14 14 0 0 1-14 14H38a14 14 0 0 1-14-14V36a14 14 0 0 1 14-14z"/><path pathLength="1" d="M50 22V10h20v12"/><circle pathLength="1" cx="60" cy="56" r="13"/><path pathLength="1" d="M54 56h12M60 50v12"/><rect pathLength="1" x="44" y="84" width="32" height="12" rx="6"/><rect pathLength="1" x="44" y="104" width="32" height="12" rx="6"/></svg>`;

  // ——— shell ———
  const side = () => `<aside class="cp-side">
    <div class="cp-brand"><span class="cp-logo">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Car Pickup</i></span></div>
    <nav class="cp-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="cp-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'key' ? '<em class="cp-nav-key">Ready</em>' : ''}</button>`).join('')}</nav>
    <div class="cp-side-sec">
      <p class="cp-side-h">Your rental</p>
      <button class="cp-quick is-here">${svg(P.pickup, { s: 16 })}<span>${R.id}<i>${R.car} · 1 day</i></span></button>
      <button class="cp-quick">${svg(P.plus, { s: 16 })}<span>Extend rental</span></button>
      <button class="cp-quick">${svg(P.warn, { s: 16 })}<span>Report damage</span></button>
    </div>
    <div class="cp-side-sec">
      <p class="cp-side-h">Stations</p>
      <button class="cp-quick">${svg(P.star, { s: 16 })}<span>${R.station}<i>${R.spot} · till 23:00</i></span></button>
      <button class="cp-quick">${svg(P.pin, { s: 16 })}<span>Palm Row<i>Ocean Dr · 24/7</i></span></button>
    </div>
    <div class="cp-side-foot">
      <button class="cp-quick">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="cp-top">
    <button class="cp-house"><span class="cp-house-i">${svg(P.pin, { s: 18 })}</span><span><b>${R.station} · ${R.spot}</b><i>Pickup desk · open till 23:00</i></span>${svg(P.chev, { s: 15 })}</button>
    <span class="cp-open"><i></i>Pickup open · <b>${R.window}</b></span>
    <label class="cp-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search bookings" aria-label="Search bookings"></label>
    <span class="cp-chip">${svg(P.moon, { s: 16 })}19° · Clear</span>
    <span class="cp-time">${R.now}</span>
    <button class="cp-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="cp-me">${img('cp-ava', ME.pic, ME.name)}<span><b>${ME.name}</b><i>${ME.role}</i></span></span>
  </header>`;

  // ——— screens ———
  const pickup = () => `<section class="cp-view" data-v="pickup" aria-label="Pickup">
    <div class="cp-card cp-camcard">
      <div class="cp-ch"><div><h2>Your pickup</h2><p>Row ${R.row} · bays ${R.bays[0]}–${R.bays[2]} · live view from the counter camera</p></div>
        <span class="cp-live"><i></i>Live · 20:44</span></div>
      <div class="cp-cam">
        <div class="cp-shot">
        ${img('cp-lot', 'lot.jpg', `Row ${R.row} at ${R.station} at night: three alike slate compacts in bays ${R.bays.join(', ')}`)}
        <img class="cp-lit" src="${esc(A + 'lot-lit.jpg')}" alt="" draggable="false">
        <span class="cp-ring" aria-hidden="true"></span>
        ${R.bays.map((b, i) => `<span class="cp-baytag${b === R.bay ? ' is-mine' : ''}" style="--i:${i}">${b}</span>`).join('')}
        <span class="cp-tag">${svg(P.flash, { s: 15 })}<span>Bay ${R.bay} · ${R.plate}</span></span>
        </div>
        <div class="cp-act">
          <button class="cp-btn" data-flash>${svg(P.flash, { s: 17 })}Flash lights</button>
          <span class="cp-hint">Three alike cars. Yours answers with its headlights.</span>
          <span class="cp-found">${svg(P.ok, { s: 15, w: 2.2 })}<span><b>${R.bay} answered</b><i>${R.car} · ${R.plate}</i></span></span>
          <span class="cp-done">${svg(P.key, { s: 15 })}<span><b>Key ready</b><i>${R.plate} in ${R.bay}</i></span></span>
          <button class="cp-btn cp-checkb" data-check>${svg(P.check, { s: 16 })}Check this car</button>
          <button class="cp-ghost cp-replay" data-replay>${svg(P.back, { s: 15 })}Replay demo</button>
        </div>
      </div>
    </div>
    <div class="cp-row3">
      <div class="cp-card cp-mini-c"><div class="cp-ch"><div><h2>Pickup window</h2><p>${R.window} · today</p></div></div>
        <div class="cp-bignum"><b>${R.left}</b><i>left to collect the car</i></div>
        <span class="cp-tl"><i style="width:20%"></i></span></div>
      <div class="cp-card cp-mini-c"><div class="cp-ch"><div><h2>Your trip</h2><p>1 day · 300 km included</p></div></div>
        <ul class="cp-trip"><li><b>Out</b><span>Thu 20:51</span></li><li><b>Back</b><span>${R.ret}</span></li><li><b>Paid</b><span>$64.00</span></li></ul></div>
      <div class="cp-card cp-mini-c"><div class="cp-ch"><div><h2>The car</h2><p>${R.car} · slate grey</p></div></div>
        <ul class="cp-feat">${CAR.map(([i, t]) => `<li>${svg(P[i], { s: 15 })}${t}</li>`).join('')}</ul></div>
    </div>
    <div class="cp-col">
      <div class="cp-card cp-book">
        <div class="cp-photo">${img('cp-ph', 'car-34.jpg', `${R.car} in slate grey, plate ${R.plate}`)}${plate('is-p34')}</div>
        <div class="cp-ch"><div><h2>Your booking</h2><p>${R.id} · ${R.station}</p></div>${status()}</div>
        <div class="cp-res">${plate()}<span><b>${R.car}</b><i>Automatic · 5 seats · slate grey</i></span></div>
        ${meta([['clock', 'Pickup', `Today · ${R.window}`], ['back', 'Return', `${R.ret} · ${R.spot}`], ['pin', 'Bay', `<span class="cp-bay-a">Row ${R.row} · ${R.bays[0]}–${R.bays[2]}</span><span class="cp-bay-b">${R.bay}</span>`]])}
      </div>
      <div class="cp-card cp-walk"><div class="cp-ch"><div><h2>Getting to row ${R.row}</h2><p>From the counter · about 1 min</p></div></div>
        <ol>${WALK.map(([i, t, s]) => `<li><span class="cp-walk-i">${svg(P[i], { s: 16 })}</span><span><b>${t}</b><i>${s}</i></span></li>`).join('')}</ol></div>
      <div class="cp-card cp-desk">${img('cp-ph', 'desk.jpg', `The help desk at ${R.station}`)}<span class="cp-photo-cap">${svg(P.help, { s: 15 })}<span><b>Help desk · Lena</b><i>Under the roof · till 23:00</i></span><button class="cp-ghost is-s">${svg(P.call, { s: 14 })}Call</button></span></div>
    </div>
  </section>`;

  const check = () => `<section class="cp-view" data-v="check" aria-label="Vehicle check">
    <div class="cp-head"><div><p class="cp-crumbs"><button data-go="pickup">Pickup</button><span>/</span>Vehicle check</p><h1>Check the car in ${R.bay}</h1><p>${R.car} · ${R.station} · photographed by staff at 20:31</p></div>
      <span class="cp-pill">${svg(P.ok, { s: 13, w: 2.2 })}${R.bay} answered at 20:44</span></div>
    <div class="cp-card cp-front">
      <div class="cp-frontph">${img('cp-ph', 'car-front.jpg', `The ${R.car} in ${R.bay} from the front, plate ${R.plate}`)}${plate('is-onphoto')}</div>
      <div class="cp-baycard"><p>Row ${R.row} · your bay</p>${bays()}</div>
      <span class="cp-photo-cap cp-front-cap">${svg(P.cam, { s: 15 })}<span><b>Front · ${R.bay}</b><i>Plate on the car</i></span></span>
    </div>
    <div class="cp-col">
      <div class="cp-card cp-match"><div class="cp-ch"><div><h2>Plate on your booking</h2><p>${R.id} · ${R.car}</p></div></div>
        ${plate('is-big')}
        <p class="cp-same">${svg(P.ok, { s: 15, w: 2.2 })}Same as the plate on the car in ${R.bay}</p>
        <button class="cp-btn cp-btn-wide" data-confirm>${svg(P.ok, { s: 16, w: 2.2 })}Confirm ${R.plate}</button></div>
      <div class="cp-card cp-colour"><span class="cp-swatch" style="background-image:url('${esc(A + 'car-34.jpg')}')"></span><span><b>Slate grey metallic</b><i>Body colour on the booking</i></span><span class="cp-pill is-soft">Matches</span></div>
      <div class="cp-card cp-list"><div class="cp-ch"><div><h2>Pickup checklist</h2><p>Done by staff · 4 of 4</p></div></div>
        <ul>${CHECKS.map(([t, s]) => `<li><span class="cp-tick">${svg(P.ok, { s: 13, w: 2.4 })}</span><b>${t}</b><i>${s}</i></li>`).join('')}</ul></div>
      <div class="cp-card cp-ret"><div class="cp-ch"><div><h2>Return</h2><p>Same row at ${R.station}</p></div></div>${meta(RETURN)}</div>
    </div>
  </section>`;

  const key = () => `<section class="cp-view" data-v="key" aria-label="Digital key">
    <div class="cp-head"><div><p class="cp-crumbs"><button data-go="pickup">Pickup</button><span>/</span>Digital key</p><h1>Digital key</h1><p>${R.car} · ${R.plate} · bay ${R.bay}</p></div>
      <button class="cp-ghost" data-go="pickup">${svg(P.pickup, { s: 15 })}Pickup</button></div>
    <div class="cp-card cp-keycard">
      <div class="cp-key-l">
        ${status()}
        <h2 class="cp-key-h"><span class="cp-kh-pend">Issuing your key…</span><span class="cp-kh-ready">Key ready</span></h2>
        <p class="cp-key-car">${R.car} · bay ${R.bay}</p>
        ${plate('is-big')}
        <dl class="cp-key-grid"><div><dt>From</dt><dd>${R.start}</dd></div><div><dt>Until</dt><dd>${R.end}</dd></div><div><dt>Driver</dt><dd>${ME.name}</dd></div><div><dt>Booking</dt><dd>${R.id}</dd></div></dl>
        <div class="cp-key-valid"><span><b>Works for 24 h 9 min</b><i>Unlock, start and lock · this car only</i></span><span class="cp-tl"><i style="width:100%"></i></span></div>
        <p class="cp-key-tip">${svg(P.phone, { s: 16 })}Hold your phone near the driver door handle to unlock</p>
      </div>
      <div class="cp-key-r">${img('cp-ph', 'car-34.jpg', `${R.car}, plate ${R.plate}`)}${plate('is-k34')}${fob()}</div>
    </div>
    <div class="cp-col">
      <div class="cp-card cp-steps"><div class="cp-ch"><div><h2>At the counter</h2><p>Nothing else to do</p></div></div>
        <ol>${AT_COUNTER.map(([i, t, s]) => `<li><span class="cp-walk-i">${svg(P[i], { s: 16 })}</span><span><b>${t}</b><i>${s}</i></span></li>`).join('')}</ol></div>
      <div class="cp-card cp-mini-b"><div class="cp-ch"><div><h2>Booking</h2><p>${R.id}</p></div><span class="cp-pill">Confirmed</span></div>
        ${meta([['pickup', 'Car', `${R.car} · ${R.plate}`], ['pin', 'Bay', `${R.bay} · row ${R.row}`]])}</div>
      <div class="cp-card cp-mini-b"><div class="cp-ch"><div><h2>Return</h2><p>${R.ret} · ${R.station}</p></div></div>
        ${meta([['fuel', 'Fuel', 'full'], ['warn', 'Late return', '$18 per hour']])}</div>
      <div class="cp-card cp-desk is-s">${img('cp-ph', 'desk.jpg', `The help desk at ${R.station}`)}<span class="cp-photo-cap">${svg(P.call, { s: 15 })}<span><b>Coral Quay desk</b><i>Help line 24/7</i></span></span></div>
    </div>
  </section>`;

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('cp-bg', 'lot.jpg')}<div class="cp-tint"></div><div class="cp-shell">${side()}<main class="cp-main">${top()}<div class="cp-views">${pickup()}${check()}${key()}</div></main></div>`;
    const st = { view: 'pickup', found: false, confirmed: false, ready: false };
    let timers = [];
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    const flag = (k, on) => { st[k] = on; root.classList.toggle('is-' + k, on); };

    // Flash lights: the headlights of B07 come up, peak and fade in 0.74 s; the bay stays framed and Check this car opens
    const flash = () => {
      root.classList.remove('is-flash'); void root.offsetWidth; root.classList.add('is-flash');   // a quick second press restarts the flash from dark
      flag('found', true);
    };
    // Confirm: the key screen opens pending and turns ready 0.6 s later
    const confirm = () => {
      flag('confirmed', true); flag('ready', false); go('key');
      later(() => flag('ready', true), 600);
    };
    // a new section: the old one fades in 0.14 s, the new one's cards rise one after another
    const go = (v, enter = true) => {
      if (v === 'help') return;   // Help opens the desk line in the product; the demo has no fourth screen
      const prev = root.querySelector('.cp-view.is-on'), next = root.querySelector(`.cp-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.cp-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); prev.inert = true; later(() => { prev.classList.remove('is-out'); prev.inert = false; }, 160);   // the fading view takes no clicks
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), v === 'check' ? 2400 : 1100);   // Vehicle check keeps its layer until the two plates have matched
      }
      root.querySelectorAll('.cp-nav-b').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.classList.remove('is-flash');
      root.querySelectorAll('.is-out, .is-enter').forEach(e => e.classList.remove('is-out', 'is-enter'));
      ['found', 'confirmed', 'ready'].forEach(k => flag(k, false));
      go('pickup', false);
    };

    root.addEventListener('click', e => {
      if (e.target.closest('[data-flash]')) return flash();
      if (e.target.closest('[data-check]')) return go('check');
      if (e.target.closest('[data-confirm]')) return confirm();
      if (e.target.closest('[data-replay]')) return reset();
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
    });
    root.addEventListener('animationend', e => { if (e.animationName === 'cp-flash') root.classList.remove('is-flash'); });   // no light layer left after the flash

    root.querySelectorAll('.cp-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    // the reel runner's reset on the way back to Pickup: the session starts over while the view still rises
    const fresh = () => { timers.forEach(clearTimeout); timers = []; root.classList.remove('is-flash'); ['found', 'confirmed', 'ready'].forEach(k => flag(k, false)); };
    root.cp = { go, flash, confirm, reset, fresh, state: st };
  };

  document.querySelectorAll('.cp').forEach(mount);
})();
