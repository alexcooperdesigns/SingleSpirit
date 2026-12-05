/* Date Creator v2 mockup kit: one consistent 24px line-icon set (1.75 stroke,
   round caps/joins, Lucide-style geometry, hand-written), plus status bar and
   tab bar injection so every screen shares identical chrome.
   Usage: <i data-i="home" class="i-20"></i> -> inline <svg><use/></svg>. */
(function () {
  const P = {
    home: '<path d="M3.5 10.2 12 3.5l8.5 6.7"/><path d="M5.5 8.8V19a1.5 1.5 0 0 0 1.5 1.5h3.5V15h3v5.5H17a1.5 1.5 0 0 0 1.5-1.5V8.8"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    calendarHeart: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/><path d="M12 18.2s-3-1.8-3-3.7a1.5 1.5 0 0 1 3-.6 1.5 1.5 0 0 1 3 .6c0 1.9-3 3.7-3 3.7Z"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    bookmark: '<path d="M18 20.5 12 17l-6 3.5V5.5A2 2 0 0 1 8 3.5h8a2 2 0 0 1 2 2z"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.3 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10Z"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    x: '<path d="M17.5 6.5l-11 11M6.5 6.5l11 11"/>',
    pin: '<path d="M19 10c0 5.2-7 11-7 11s-7-5.8-7-11a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    car: '<path d="M5 16.5H4a1 1 0 0 1-1-1V12l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 7l2 5v3.5a1 1 0 0 1-1 1h-1"/><path d="M3.5 12h17"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M9.5 16.5h5"/>',
    walk: '<circle cx="13" cy="4.5" r="1.8"/><path d="m9 21 2.5-6.5L14 17v4M8 10.5l3-3.5 3 1.5 2 3 2.5 1"/><path d="m11 7-.5 5.5 3 2.5"/>',
    star: '<path d="m12 3.6 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 6.8-1.2"/>',
    grip: '<circle cx="9" cy="6" r=".9"/><circle cx="15" cy="6" r=".9"/><circle cx="9" cy="12" r=".9"/><circle cx="15" cy="12" r=".9"/><circle cx="9" cy="18" r=".9"/><circle cx="15" cy="18" r=".9"/>',
    shuffle: '<path d="M3 17h2.5a4 4 0 0 0 3.3-1.7l5.4-7.6A4 4 0 0 1 17.5 6H21"/><path d="m18 3 3 3-3 3"/><path d="M3 7h2.5a4 4 0 0 1 3 1.4M21 18h-3.5a4 4 0 0 1-3-1.4"/><path d="m18 15 3 3-3 3"/>',
    swap: '<path d="M7.5 4 4 7.5 7.5 11"/><path d="M4 7.5h13"/><path d="M16.5 13 20 16.5 16.5 20"/><path d="M20 16.5H7"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v4.5h-4.5"/>',
    chevR: '<path d="m9.5 6 6 6-6 6"/>',
    chevL: '<path d="m14.5 6-6 6 6 6"/>',
    chevD: '<path d="m6 9.5 6 6 6-6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    share: '<path d="M12 15V3.5M8 7.5l4-4 4 4"/><path d="M6 11.5H5.5A1.5 1.5 0 0 0 4 13v6a1.5 1.5 0 0 0 1.5 1.5h13A1.5 1.5 0 0 0 20 19v-6a1.5 1.5 0 0 0-1.5-1.5H18"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.4 5.2 3.4 8.5s-1.1 6.1-3.4 8.5c-2.3-2.4-3.4-5.2-3.4-8.5S9.7 5.9 12 3.5Z"/>',
    map: '<path d="M9 4.5 3.5 6.8v12.7L9 17.2l6 2.3 5.5-2.3V4.5L15 6.8z"/><path d="M9 4.5v12.7M15 6.8v12.7"/>',
    navigation: '<path d="M20 4 4 11l7 2 2 7z"/>',
    parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M9.5 16.5v-9h3.25a2.75 2.75 0 0 1 0 5.5H9.5"/>',
    access: '<circle cx="12" cy="4.5" r="1.7"/><path d="M5 8.5c2.3.6 4.6.9 7 .9s4.7-.3 7-.9M12 9.4v4.1M12 13.5l-3 7M12 13.5l3 7"/>',
    sparkle: '<path d="M12 3.5c.6 3.9 2.6 5.9 6.5 6.5-3.9.6-5.9 2.6-6.5 6.5-.6-3.9-2.6-5.9-6.5-6.5 3.9-.6 5.9-2.6 6.5-6.5Z"/><path d="M18.5 15.5c.3 1.6 1 2.3 2.5 2.5-1.5.3-2.2 1-2.5 2.5-.3-1.5-1-2.2-2.5-2.5 1.5-.2 2.2-.9 2.5-2.5Z"/>',
    utensils: '<path d="M6.5 3.5v6.5a2 2 0 0 0 2 2M10.5 3.5V10a2 2 0 0 1-2 2v8.5M8.5 3.5v5"/><path d="M17.5 20.5v-17c-2.2 1-3.5 3.6-3.5 7v3.5h3.5"/>',
    coffee: '<path d="M4.5 9.5h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M16.5 10.5h1.25a2.75 2.75 0 0 1 0 5.5H16"/><path d="M8.5 3.5v2.5M12.5 3.5v2.5"/>',
    gem: '<path d="M7 4.5h10l3.5 5L12 20 3.5 9.5z"/><path d="M3.5 9.5h17M9.5 4.5 8 9.5l4 10.5 4-10.5-1.5-5"/>',
    wallet: '<path d="M18.5 8V6A1.5 1.5 0 0 0 17 4.5H6A2.5 2.5 0 0 0 3.5 7v10A2.5 2.5 0 0 0 6 19.5h12.5A1.5 1.5 0 0 0 20 18v-8.5A1.5 1.5 0 0 0 18.5 8H6a2.5 2.5 0 0 1-2.5-2.5"/><circle cx="16" cy="14" r="1.1"/>',
    rain: '<path d="M7 15.5a4.5 4.5 0 0 1-.5-9 6 6 0 0 1 11.4 1.6A3.75 3.75 0 0 1 17.5 15.5"/><path d="M8.5 18.5l-1 2M12.5 18.5l-1 2M16.5 18.5l-1 2"/>',
    moon: '<path d="M19.5 14.5A8 8 0 1 1 9.5 4.5a6.5 6.5 0 0 0 10 10Z"/>',
    mountain: '<path d="m2.5 19.5 6-10 4 6 2.5-3.5 6.5 7.5z"/><path d="M15.5 6.5a2 2 0 1 0 0-.01"/>',
    sunset: '<path d="M12 4v4M5.6 9.6l1.4 1.4M18.4 9.6 17 11M3 16h2M19 16h2M7.5 16a4.5 4.5 0 0 1 9 0"/><path d="M3 20h18"/>',
    ticket: '<path d="M3.5 8A1.5 1.5 0 0 1 5 6.5h14A1.5 1.5 0 0 1 20.5 8v2a2 2 0 0 0 0 4v2a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 16v-2a2 2 0 0 0 0-4z"/><path d="M14 7v1.5M14 11.25v1.5M14 15.5V17"/>',
    tree: '<path d="M12 21.5v-5"/><path d="M8.5 16.5a3.75 3.75 0 0 1-2.3-6.7A3.4 3.4 0 0 1 9.3 5.6a2.9 2.9 0 0 1 5.4 0 3.4 3.4 0 0 1 3.1 4.2 3.75 3.75 0 0 1-2.3 6.7z"/>',
    iceCream: '<path d="M7 10.5 12 21.5l5-11"/><path d="M6.5 10.5a5.5 5.5 0 1 1 11 0z"/>',
    book: '<path d="M4.5 18.5v-13A2 2 0 0 1 6.5 3.5h13v14H6.5a2 2 0 0 0-2 2 2 2 0 0 0 2 1.5h13"/><path d="M8.5 7.5h7"/>',
    palette: '<path d="M12 20.5a8.5 8.5 0 1 1 8.5-8.5c0 2.2-1.8 3.4-3.6 3.4h-1.7a1.8 1.8 0 0 0-1.3 3.1 1.2 1.2 0 0 1-.9 2Z"/><circle cx="7.8" cy="11.5" r="1"/><circle cx="10.5" cy="7.6" r="1"/><circle cx="15" cy="8" r="1"/>',
    waves: '<path d="M3 8.5c1.5 0 1.5-1.5 3-1.5s1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5"/><path d="M3 13c1.5 0 1.5-1.5 3-1.5s1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5"/><path d="M3 17.5c1.5 0 1.5-1.5 3-1.5s1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5 1.5-1.5 3-1.5 1.5 1.5 3 1.5"/>',
    bag: '<path d="M5.5 7.5h13l-1 13h-11z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
    image: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.6"/><path d="m20.5 15.5-4.5-4.5-8.5 8.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkCircle: '<circle cx="12" cy="12" r="8.5"/><path d="m8.5 12.2 2.4 2.4 4.6-4.9"/>',
    alert: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.8v5M12 16.2v.01"/>',
    info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.01"/>',
    help: '<circle cx="12" cy="12" r="8.5"/><path d="M9.7 9.5a2.4 2.4 0 0 1 4.6.9c0 1.6-2.3 2-2.3 3.4M12 16.6v.01"/>',
    more: '<circle cx="5.5" cy="12" r=".9"/><circle cx="12" cy="12" r=".9"/><circle cx="18.5" cy="12" r=".9"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    external: '<path d="M14 4.5h5.5V10M19.5 4.5 11 13"/><path d="M17.5 13.5v4.5a1.5 1.5 0 0 1-1.5 1.5H6A1.5 1.5 0 0 1 4.5 18V8A1.5 1.5 0 0 1 6 6.5h4.5"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    user: '<circle cx="12" cy="8.5" r="3.75"/><path d="M4.5 20.5a7.5 7.5 0 0 1 15 0"/>',
    message: '<path d="M4.5 18.5V6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8z"/>',
    camera: '<path d="M4.5 8.5A1.5 1.5 0 0 1 6 7h2l1.5-2.5h5L16 7h2a1.5 1.5 0 0 1 1.5 1.5v9.5A1.5 1.5 0 0 1 18 19.5H6A1.5 1.5 0 0 1 4.5 18z"/><circle cx="12" cy="13" r="3.25"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7.5a3 3 0 0 0 0-6h-7a3 3 0 0 1 0-6H16"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/>',
    copy: '<rect x="8.5" y="8.5" width="11" height="11" rx="2"/><path d="M15.5 8.5V6A1.5 1.5 0 0 0 14 4.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5"/>',
    send: '<path d="M20.5 3.5 10 14M20.5 3.5 14 20.5l-4-6.5-6.5-4z"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    crown: '<path d="m4 8 4 4 4-6 4 6 4-4-1.5 10h-13z"/><path d="M5.5 20.5h13"/>',
    phone: '<path d="M5 4.5h3l1.5 4-2 1.5a10 10 0 0 0 6.5 6.5l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.6 1.5C10.6 20 4 13.4 3.5 6.1A1.5 1.5 0 0 1 5 4.5Z"/>',
    plusCircle: '<circle cx="12" cy="12" r="8.5"/><path d="M12 8.5v7M8.5 12h7"/>',
    hourglass: '<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 4.5 4.5 5.5 4.5 8.5s-4.5 4-4.5 8.5M16.5 3.5c0 4.5-4.5 5.5-4.5 8.5s4.5 4 4.5 8.5"/>'
  };

  const sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true">' +
    Object.entries(P).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);

  const icon = (name, cls = '') => `<svg class="i ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
  window.DCicon = icon;

  // Status bar (system chrome, drawn as plain SVG shapes)
  document.querySelectorAll('[data-sb]').forEach(el => {
    el.classList.add('statusbar');
    el.innerHTML = `<span class="num">9:41</span><span class="sys">
      <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
      <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.6c2.2 0 4.2.8 5.8 2.2l1.1-1.2A10 10 0 0 0 8 1 10 10 0 0 0 1.1 3.6l1.1 1.2A8.4 8.4 0 0 1 8 2.6Zm0 3.3c1.3 0 2.5.5 3.5 1.3l1.1-1.2A6.8 6.8 0 0 0 8 4.3 6.8 6.8 0 0 0 3.4 6l1.1 1.2c1-.8 2.2-1.3 3.5-1.3ZM8 9.1a1.9 1.9 0 0 0-1.3.5L8 11l1.3-1.4A1.9 1.9 0 0 0 8 9.1Z"/></svg>
      <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="19" height="9" rx="2" fill="currentColor"/><path d="M24.5 4.5v4a2 2 0 0 0 0-4Z" fill="currentColor" opacity=".45"/></svg>
    </span>`;
  });

  // Tab bar: Home, Explore, Build (centre emphasis), Dates, Saved
  document.querySelectorAll('[data-tabbar]').forEach(el => {
    const active = el.getAttribute('data-tabbar');
    el.classList.add('tabbar');
    el.setAttribute('aria-label', 'Main');
    const t = (k, ic, label) => `<a class="tab ${active === k ? 'is-active' : ''}" ${active === k ? 'aria-current="page"' : ''}>${icon(ic)}<span>${label}</span></a>`;
    el.innerHTML = t('home', 'home', 'Home') + t('explore', 'compass', 'Explore') +
      `<a class="tab tab-build ${active === 'build' ? 'is-active' : ''}"><span class="fab">${icon('plus')}</span><span class="tab-lbl">Build</span></a>` +
      t('dates', 'calendarHeart', 'Dates') + t('saved', 'bookmark', 'Saved');
  });

  // Icons
  document.querySelectorAll('i[data-i]').forEach(el => {
    const tmp = document.createElement('span');
    tmp.innerHTML = icon(el.getAttribute('data-i'), el.className);
    el.replaceWith(tmp.firstChild);
  });

  // Crest badges reuse the approved artwork file (never redrawn)
  document.querySelectorAll('[data-crest]').forEach(el => {
    el.innerHTML = '<img src="../../brand-crest.svg" alt="" width="240" height="192">';
  });

  // ?full renders the whole scrollable page instead of the 844px viewport
  if (/[?&]full\b/.test(location.search)) document.querySelectorAll('.screen').forEach(s => s.classList.add('full'));
  window.DC_ICON_NAMES = Object.keys(P);
})();
