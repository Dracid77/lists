// Dracid's Lists: the title pages' script (the sidebar, What's new and the page). Written by every export.
var _TPK="7c040edb9c2673bc9faf6701dca8f35c";
(function(){var s=document.getElementById("sbx");if(!s)return;var t=document.createElement("div");t.innerHTML="<div class=\"sb-topbar\"><a href=\"./\" class=\"sb-tb-brand\">Dracid's Lists</a></div><button class=\"sb-toggle\" id=\"sb-toggle\" onclick=\"toggleSidebar()\" aria-label=\"Menu\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 7h16M4 12h16M4 17h16\"/></svg></button><div class=\"sb-overlay\" id=\"sb-overlay\" onclick=\"closeSidebar()\"></div><nav class=\"sidebar\" id=\"sidebar\"><a href=\"./\" class=\"logo\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#79b8ff\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M8 4h11v16H8zM5 7v13h11\"/><path d=\"M11 9h5M11 13h5\"/></svg>Dracid's Lists</a><a href=\"./\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M3 11l9-7 9 7\"/><path d=\"M5 10v10h14V10\"/></svg>Home</a><a href=\"calendar\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/></svg>Calendar</a><a href=\"search\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><path d=\"M20 20l-3.5-3.5\"/></svg>Search all lists</a><a href=\"#\" onclick=\"openStremio();return false;\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3l9 9-9 9-9-9z\"/></svg>Add to Stremio</a><a href=\"#\" onclick=\"openWhatsNew();return false;\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9\"/><path d=\"M10 21h4\"/></svg>What's new<span class=\"sb-wn-dot\" id=\"sb-wn-dot\"></span></a><a href=\"#\" class=\"sb-app\" data-pwa=\"item\" hidden onclick=\"return dlInstall()\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"7\" y=\"2.5\" width=\"10\" height=\"19\" rx=\"2.2\"/><path d=\"M11 18h2\"/></svg>Install the app</a><div class=\"sb-divider\"></div><div class=\"sb-lw\" id=\"sb-lw\"><div class=\"sb-ls\" id=\"sb-ls\"><a href=\"upcoming-movies\"><span class=\"sb-name\">Upcoming Movies</span><span class=\"sb-new\" data-nl=\"upcoming-movies\"></span><span class=\"sb-count\" data-lid=\"upcoming-movies\"></span></a><a href=\"upcoming-series\"><span class=\"sb-name\">Upcoming Series</span><span class=\"sb-new\" data-nl=\"upcoming-series\"></span><span class=\"sb-count\" data-lid=\"upcoming-series\"></span></a><a href=\"released-movies-2027\"><span class=\"sb-name\">2027 Released Movies</span><span class=\"sb-new\" data-nl=\"released-movies-2027\"></span><span class=\"sb-count\" data-lid=\"released-movies-2027\"></span></a><a href=\"released-series-2027\"><span class=\"sb-name\">2027 Released Series</span><span class=\"sb-new\" data-nl=\"released-series-2027\"></span><span class=\"sb-count\" data-lid=\"released-series-2027\"></span></a><a href=\"released-movies\"><span class=\"sb-name\">2026 Released Movies</span><span class=\"sb-new\" data-nl=\"released-movies\"></span><span class=\"sb-count\" data-lid=\"released-movies\"></span></a><a href=\"released-series\"><span class=\"sb-name\">2026 Released Series</span><span class=\"sb-new\" data-nl=\"released-series\"></span><span class=\"sb-count\" data-lid=\"released-series\"></span></a><a href=\"mrgyy2j771tu\"><span class=\"sb-name\">2025 Released Movies</span><span class=\"sb-new\" data-nl=\"mrgyy2j771tu\"></span><span class=\"sb-count\" data-lid=\"mrgyy2j771tu\"></span></a><a href=\"mrgf83ntklo4\"><span class=\"sb-name\">2025 Released Series</span><span class=\"sb-new\" data-nl=\"mrgf83ntklo4\"></span><span class=\"sb-count\" data-lid=\"mrgf83ntklo4\"></span></a><a href=\"mrqie5t83la0\"><span class=\"sb-name\">2024 Released Movies</span><span class=\"sb-new\" data-nl=\"mrqie5t83la0\"></span><span class=\"sb-count\" data-lid=\"mrqie5t83la0\"></span></a><a href=\"mrqf9exnrpn6\"><span class=\"sb-name\">2024 Released Series</span><span class=\"sb-new\" data-nl=\"mrqf9exnrpn6\"></span><span class=\"sb-count\" data-lid=\"mrqf9exnrpn6\"></span></a></div><button type=\"button\" class=\"sb-mr sb-u\" tabindex=\"-1\" aria-hidden=\"true\"><svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 15l6-6 6 6\"/></svg><span></span></button><button type=\"button\" class=\"sb-mr sb-d\" tabindex=\"-1\" aria-hidden=\"true\"><svg width=\"10\" height=\"10\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 9l6 6 6-6\"/></svg><span></span></button></div><div class=\"sb-nwln\" id=\"sb-nwln\"></div><div class=\"sb-coming\" id=\"sb-coming\"></div><div class=\"sb-fresh\" id=\"sb-fresh\"></div><button class=\"sb-feedback-btn\" id=\"sb-feedback-btn\" onclick=\"openFeedback()\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/></svg>Feedback</button></nav><div class=\"sb-fb-overlay fb-ov\" id=\"sb-fb-overlay\" onclick=\"if(event.target===this)closeFeedback()\"><div class=\"fb-in\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"fb-h\"><div class=\"fb-hd\"><span class=\"fb-ic\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/><path d=\"M8 8.5h8M8 12.5h5\"/></svg></span><div class=\"fb-ht\"><h2 id=\"fb-h\">Feedback</h2><span class=\"fb-sub\">Goes straight to Dracid</span></div><button type=\"button\" class=\"fb-x\" onclick=\"closeFeedback()\" aria-label=\"Close Feedback\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button></div><form id=\"feedback-form\" class=\"fb-form\" action=\"https://formspree.io/f/mqeopybq\" method=\"POST\" novalidate><div class=\"fb-k\" id=\"fb-k-t\">What it's about<small>optional</small></div><div class=\"fb-tops\" role=\"group\" aria-labelledby=\"fb-k-t\"><button type=\"button\" class=\"fb-top\" data-t=\"Suggest a title\" aria-pressed=\"false\" style=\"--c:#3fb950\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 5v14M5 12h14\"/></svg><span>Suggest a title</span></button><button type=\"button\" class=\"fb-top\" data-t=\"Wrong date or info\" aria-pressed=\"false\" style=\"--c:#e3b341\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M8 3v4M16 3v4\"/></svg><span>Wrong date or info</span></button><button type=\"button\" class=\"fb-top\" data-t=\"Something's broken\" aria-pressed=\"false\" style=\"--c:#f85149\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3.5l9.5 16.5h-19z\"/><path d=\"M12 10v4.5M12 17.6v.1\"/></svg><span>Something's broken</span></button><button type=\"button\" class=\"fb-top\" data-t=\"Idea or question\" aria-pressed=\"false\" style=\"--c:#79b8ff\"><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M9.5 18h5M10.5 21h3\"/><path d=\"M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.2 1.1 2V16h5v-.2c0-.8.4-1.5 1.1-2A6 6 0 0 0 12 3z\"/></svg><span>Idea or question</span></button></div><div class=\"fb-about\" id=\"fb-about\" hidden><span class=\"fb-ab-po\" id=\"fb-ab-po\" aria-hidden=\"true\"></span><span class=\"fb-ab-tx\"><small>About</small><b id=\"fb-ab-t\"></b></span><button type=\"button\" class=\"fb-ab-x\" id=\"fb-ab-x\" aria-label=\"It isn't about this title\"><svg width=\"13\" height=\"13\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button></div><label class=\"fb-k\" for=\"fb-msg\">Your message</label><textarea id=\"fb-msg\" name=\"message\" class=\"fb-ta\" rows=\"4\" maxlength=\"5000\" required placeholder=\"Leave a comment, a suggestion or a question…\"></textarea><label class=\"fb-k\" for=\"fb-em\">Your email<small>optional, only for a reply</small></label><input id=\"fb-em\" type=\"email\" name=\"email\" class=\"fb-em\" autocomplete=\"email\" inputmode=\"email\" spellcheck=\"false\" placeholder=\"name@example.com\"><input type=\"text\" name=\"_gotcha\" class=\"fb-hp\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\"><input type=\"hidden\" name=\"_subject\" id=\"fb-subj\" value=\"Feedback on: Dracid's Lists\" data-l=\"Dracid's Lists\"><input type=\"hidden\" name=\"topic\" id=\"fb-topic\" disabled><input type=\"hidden\" name=\"about\" id=\"fb-abv\" disabled><input type=\"hidden\" name=\"page\" id=\"fb-page\"><div class=\"fb-err\" id=\"fb-err\" role=\"alert\" hidden></div><div class=\"fb-ft\"><span class=\"fb-kb\" id=\"fb-kb\">Ctrl + Enter sends</span><button type=\"submit\" class=\"fb-send\" id=\"fb-send\" disabled><svg width=\"15\" height=\"15\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M21 3L10.5 13.5\"/><path d=\"M21 3l-6.5 18-4-7.5-7.5-4z\"/></svg><span>Send</span></button></div></form><div class=\"fb-done\" id=\"feedback-thanks\" hidden><svg class=\"fb-ok\" width=\"64\" height=\"64\" viewBox=\"0 0 64 64\" aria-hidden=\"true\"><circle cx=\"32\" cy=\"32\" r=\"29\"/><path d=\"M20 33l8.5 8.5L45 25\"/></svg><b>Thanks! It's on its way.</b><span id=\"fb-done-t\"></span><div class=\"fb-acts\"><button type=\"button\" class=\"fb-b\" id=\"fb-again\">Write another</button><button type=\"button\" class=\"fb-b pri\" id=\"fb-close2\" onclick=\"closeFeedback()\">Close</button></div></div></div></div><div class=\"sb-fb-overlay fb-ov\" id=\"sb-stremio-overlay\" onclick=\"if(event.target===this)closeStremio()\"><div class=\"fb-in st-in\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"st-h\"><div class=\"fb-hd\"><span class=\"fb-ic st-ic\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><defs><linearGradient id=\"stGh\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#1d4ed8\"/><stop offset=\"1\" stop-color=\"#7c5cff\"/></linearGradient></defs><rect x=\"10\" y=\"10\" width=\"28\" height=\"28\" rx=\"6\" transform=\"rotate(45 24 24)\" fill=\"url(#stGh)\"/><path d=\"M20 17L32 24L20 31Z\" fill=\"#fff\"/></svg></span><div class=\"fb-ht\"><h2 id=\"st-h\">Add to Stremio</h2><span class=\"fb-sub\">Free, in the Stremio app and on the web</span></div><button type=\"button\" class=\"fb-x\" onclick=\"closeStremio()\" aria-label=\"Close Add to Stremio\"><svg width=\"16\" height=\"16\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg></button></div><p class=\"st-p\">Add my released movie &amp; series lists to Stremio as catalogs that stay in sync. Install everything, or pick just the lists you want. No account needed.</p><div class=\"sb-stremio-actions\"><a class=\"sb-stremio-install\" href=\"stremio://dracid77.github.io/lists/addon/manifest.json\">▶ Install all lists</a><a class=\"sb-stremio-config\" href=\"https://dracid-lists-addon.dracid.workers.dev/configure\" target=\"_blank\" rel=\"noopener\">⚙️ Choose which lists →</a></div><div class=\"st-url\"><input class=\"sb-stremio-url\" readonly value=\"https://dracid77.github.io/lists/addon/manifest.json\" onclick=\"this.select()\" title=\"Click to select, then copy\" aria-label=\"The lists' link for Stremio\"><button type=\"button\" class=\"fb-b\" id=\"st-cp\">Copy</button></div><ol class=\"sb-stremio-steps\"><li><b>Install all lists</b> — one click, everything included (or copy the link above for web Stremio).</li><li><b>Choose which lists</b> — tick the lists you want and set their order, then install from there.</li><li>In Stremio, open <b>Discover</b> — the lists appear as catalogs.</li></ol></div></div>";while(t.firstChild)s.parentNode.insertBefore(t.firstChild,s);s.parentNode.removeChild(s);})();
function _tpSlug(t) {
            var s = String(t == null ? '' : t).replace(/\s+AKA\s+[\s\S]*$/i, '');
            try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
            s = s.toLowerCase().replace(/&/g, ' and ').replace(/['\u2018\u2019`]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
            if (s.length > 60) { s = s.slice(0, 60); var c = s.lastIndexOf('-'); if (c > 20) s = s.slice(0, c); }
            return s;
        }
function _tpPath(ty, id, t, s) {
            var tv = ty === 'tv' || ty === 1 || ty === true, g = _tpSlug(t);
            return (tv ? 'tv' : 'movie') + '/' + id + (g ? '-' + g : '') + (tv && s ? '-s' + s : '');
        }
var WNURL="/lists/whatsnew.json";var CMURL="/lists/coming.json";var BKURL="/lists/back.json";function _cmIso(d) { var z = new Date(d); z.setMinutes(z.getMinutes() - z.getTimezoneOffset()); return z.toISOString().slice(0, 10); }
function _cmEsc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function _cmRenderFresh(d) {
  var el = document.getElementById("sb-fresh");
  if (!el || !d || !d.updated) return;
  var t = new Date(); t.setHours(0, 0, 0, 0);
  var u = new Date(d.updated), ud = new Date(d.updated); ud.setHours(0, 0, 0, 0);
  var days = Math.round((t - ud) / 86400000);
  var when = days <= 0 ? "today" : days === 1 ? "yesterday" : days < 7 ? days + " days ago" : u.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  el.innerHTML = "<span class=\"sb-fresh-dot\"></span>Updated " + when + (d.total ? " &middot; " + Number(d.total).toLocaleString("en-GB") + " titles" : "");
}
(function(){
var IM = 'https://image.tmdb.org/t/p/', MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function agD(s) { var a = String(s).split('-'); return new Date(+a[0], +a[1] - 1, +a[2], 12); }
function agN(t) { return String(t || '').split(/\s+AKA\s+/i)[0]; }
function agI(p, w) { return !p ? '' : p.charAt(0) === '/' ? IM + w + p : p; }
function agPic(e, on) { var b = e.b, p = e.p ? agI(e.p, 'w342').replace('/t/p/w92/', '/t/p/w342/') : ''; return b ? '<img' + (on ? ' class="on"' : '') + ' src="' + _cmEsc(IM + 'w300' + b) + '" srcset="' + _cmEsc(IM + 'w300' + b + ' 1x, ' + IM + 'w780' + b + ' 2x') + '" alt="" onerror="this.remove()">' : p ? '<img class="po' + (on ? ' on' : '') + '" src="' + _cmEsc(p) + '" alt="" onerror="this.remove()">' : ''; }
function agCalm() { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }
function agTurn(box, ms, f) { var seen = true, wait = 0; if (window.IntersectionObserver) new IntersectionObserver(function(es) { seen = es[es.length - 1].isIntersecting; }, { threshold: .4 }).observe(box); box.addEventListener('pointerdown', function() { wait = Date.now() + 12000; }); setInterval(function() { if (seen && box.clientWidth > 120 && !document.hidden && Date.now() > wait && !box.matches(':hover') && !agCalm()) f(); }, ms); }
function agRow(R) {
var B = R.parentNode, on = false, mv = false, x0 = 0, s0 = 0; B.insertAdjacentHTML('beforeend', '<button type="button" class="l" aria-label="Back">&lsaquo;</button><button type="button" class="r" aria-label="On">&rsaquo;</button>'); var l = B.querySelector('.l'), r = B.querySelector('.r');
function see() { l.disabled = R.scrollLeft < 4; r.disabled = R.scrollLeft + R.clientWidth >= R.scrollWidth - 4; }
l.addEventListener('click', function() { R.scrollBy({ left: -(R.clientWidth - 40), behavior: agCalm() ? 'auto' : 'smooth' }); }); r.addEventListener('click', function() { R.scrollBy({ left: R.clientWidth - 40, behavior: agCalm() ? 'auto' : 'smooth' }); });
R.addEventListener('scroll', see, { passive: true }); R.addEventListener('dragstart', function(e) { e.preventDefault(); });
R.addEventListener('pointerdown', function(e) { if (e.pointerType !== 'mouse' || e.button) return; on = true; mv = false; x0 = e.clientX; s0 = R.scrollLeft; }); window.addEventListener('pointermove', function(e) { if (!on) return; if (Math.abs(e.clientX - x0) > 5) { mv = true; R.classList.add('dg'); } if (mv) R.scrollLeft = s0 - (e.clientX - x0); });
window.addEventListener('pointerup', function() { if (!on) return; on = false; setTimeout(function() { mv = false; R.classList.remove('dg'); }, 30); }); R.addEventListener('click', function(e) { if (mv) { e.preventDefault(); e.stopPropagation(); } }, true); return see;
}
window._cmNext = function(d) {
var box = document.getElementById('sb-coming'); if (!box || !d || !d.items) return; var t0 = new Date(); t0.setHours(12, 0, 0, 0); var days = [], L = [];
for (var k = 0; k < 7; k++) { var x = new Date(t0); x.setDate(x.getDate() + k); var s = _cmIso(x), its = d.items.filter(function(e) { return e.d === s; }).sort(function(a, b) { return String(a.ti).localeCompare(String(b.ti)); }); days.push({ s: s, x: x, i: its.map(function(e) { return L.push(e) - 1; }) }); }
if (!L.length) return; var cur = 0;
box.innerHTML = '<div class="ag"><div class="ag-h">Next 7 days<small><a href="calendar" title="The whole calendar">' + L.length + (L.length === 1 ? ' title' : ' titles') + '</a></small></div><a class="ag-p tall" href="#"></a><div class="ag-w" role="group" aria-label="The next 7 days">'
+ days.map(function(D, j) { var n = D.i.length, tip = WD[D.x.getDay()] + ' ' + D.x.getDate() + ' ' + MO[D.x.getMonth()] + ': ' + (n ? D.i.map(function(i) { return agN(L[i].ti) + (L[i].ty === 'tv' ? ' (series)' : ''); }).join(', ') : 'nothing on the lists'); return '<button type="button" data-j="' + j + '"' + (n ? ' class="has"' : ' disabled') + ' title="' + _cmEsc(tip) + '" aria-label="' + _cmEsc(tip) + '"><span>' + WD[D.x.getDay()].charAt(0) + '</span><b>' + D.x.getDate() + '</b><i>' + D.i.slice(0, 4).map(function(i) { return '<u' + (L[i].ty === 'tv' ? ' class="tv"' : '') + '></u>'; }).join('') + '</i></button>'; }).join('')
+ '</div><a class="cm-all" href="calendar">Full calendar &rarr;</a></div>'; box.classList.add('on'); var P = box.querySelector('.ag-p'), ims = {};
function show(i) {
cur = i; var e = L[i], j = days.map(function(D) { return D.i.indexOf(i) !== -1; }).indexOf(true), D = days[j]; P.href = _tpPath(e.ty, e.id, e.ti, e.s); P.querySelectorAll('.ch,.ty,.tx').forEach(function(q) { q.remove(); }); P.querySelectorAll('img').forEach(function(q) { q.classList.remove('on'); });
if (!ims[i]) { var h = document.createElement('div'); h.innerHTML = agPic(e); if ((ims[i] = h.firstChild)) { P.appendChild(ims[i]); void ims[i].offsetWidth; } } if (ims[i]) ims[i].classList.add('on');
P.insertAdjacentHTML('beforeend', '<span class="ch">' + (j === 0 ? 'Today' : j === 1 ? 'Tomorrow' : 'In ' + j + ' days') + '</span><span class="ty' + (e.ty === 'tv' ? ' tv">Series' : '">Movie') + '</span><span class="tx"><b>' + _cmEsc(agN(e.ti)) + (e.ty === 'tv' && e.s ? ' S' + e.s : '') + '</b><small>' + WD[D.x.getDay()] + ' ' + D.x.getDate() + ' ' + MO[D.x.getMonth()] + (e.pl ? ' &middot; ' + _cmEsc(e.pl === 'Paramount+ with Showtime' ? 'Paramount+' : e.pl) : '') + '</small></span>');
box.querySelectorAll('.ag-w button').forEach(function(b, q) { b.classList.toggle('on', q === j); });
}
box.querySelector('.ag-w').addEventListener('click', function(ev) { var b = ev.target.closest('button.has'); if (!b) return; var I = days[+b.getAttribute('data-j')].i; show(I[(I.indexOf(cur) + 1) % I.length]); });
show(0); if (L.length > 1) agTurn(box, 5500, function() { show((cur + 1) % L.length); });
};
window._cmBack = function(url) {
var box = document.getElementById('sb-coming'), done = false; if (!box) return;
function start() {
if (done) return; done = true;
fetch(url, { cache: 'no-store' }).then(function(r) { return r.json(); }).then(function(d) {
var n = new Date(), Y = [], cur = 0, at = 0, ims = {}, U = function(x) { return Date.UTC(x.getFullYear(), x.getMonth(), x.getDate()); };
for (var k = 1; n.getFullYear() - k >= (d.y0 || 0) && k <= 6 && Y.length < 4; k++) { var c = U(new Date(n.getFullYear() - k, n.getMonth(), n.getDate())), L = (d.I || []).filter(function(e) { return Math.abs(U(agD(e.d)) - c) <= 3.5 * 864e5; }).sort(function(a, b) { return (b.ss || 0) - (a.ss || 0) || String(b.d).localeCompare(String(a.d)); }); if (L.length) Y.push({ k: k, y: n.getFullYear() - k, L: L }); }
if (!Y.length) return;
box.innerHTML = '<div class="ag"><div class="ag-h">This week, back then<small></small></div><a class="ag-p" href="#"></a><div class="ag-rb"><div class="ag-r"></div></div>' + (Y.length > 1 ? '<div class="ag-y" role="group" aria-label="Which year">' + Y.map(function(q, j) { return '<button type="button" data-j="' + j + '">' + q.y + '</button>'; }).join('') + '</div>' : '') + '</div>'; box.classList.add('on');
var P = box.querySelector('.ag-p'), R = box.querySelector('.ag-r'), see = agRow(R);
function show(j, i) {
var q = Y[j], e = q.L[i], id = j + '.' + i, new_ = j !== cur || !R.firstChild; cur = j; at = i; P.href = _tpPath(e.tv ? 'tv' : 'movie', e.id, e.t, e.s); P.classList.toggle('sc', !!e.sc); P.title = e.t;
box.querySelector('.ag-h small').textContent = q.k === 1 ? 'A year ago' : q.k + ' years ago'; box.querySelectorAll('.ag-y button').forEach(function(b, x) { b.classList.toggle('on', x === j); b.setAttribute('aria-pressed', x === j ? 'true' : 'false'); });
if (new_) R.innerHTML = q.L.map(function(e, x) { return '<button type="button" data-i="' + x + '" title="' + _cmEsc(agN(e.t)) + '" aria-label="' + _cmEsc(agN(e.t)) + '">' + (e.p ? '<img src="' + _cmEsc(agI(e.p, 'w154')) + '" alt="" loading="lazy" onerror="this.remove()">' : '') + '</button>'; }).join(''); if (new_) R.scrollLeft = 0; R.querySelectorAll('button').forEach(function(b, x) { b.classList.toggle('on', x === i); if (x === i && !R.classList.contains('dg')) R.scrollTo({ left: b.offsetLeft + b.offsetWidth / 2 - R.clientWidth / 2, behavior: agCalm() ? 'auto' : 'smooth' }); }); see();
P.querySelectorAll('.ch,.tx,.ag-g').forEach(function(x) { x.remove(); }); P.querySelectorAll('img').forEach(function(x) { x.classList.remove('on'); }); if (!ims[id]) { var h = document.createElement('div'); h.innerHTML = agPic(e); if ((ims[id] = h.firstChild)) { P.appendChild(ims[id]); void ims[id].offsetWidth; } } if (ims[id]) ims[id].classList.add('on');
var dd = agD(e.d), CI = 2 * Math.PI * 13;
P.insertAdjacentHTML('beforeend', (q.L.length > 1 ? '<span class="ch n">' + (i + 1) + ' of ' + q.L.length + '</span>' : '') + '<span class="tx"><b>' + _cmEsc(agN(e.t)) + (e.tv && e.s ? ' S' + e.s : '') + '</b><small>' + WD[dd.getDay()] + ' ' + dd.getDate() + ' ' + MO[dd.getMonth()] + ' ' + dd.getFullYear() + ' &middot; ' + (e.tv ? 'Series' : 'Movie') + '</small></span>'
+ (e.sc ? '<span class="ag-g"><svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="13" fill="rgba(8,15,28,.86)" stroke="#22324d" stroke-width="3"/><circle cx="17" cy="17" r="13" fill="none" stroke="' + _cmEsc(e.cl || '#3fb950') + '" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (CI * Math.min(10, e.sc) / 10).toFixed(1) + ' ' + CI.toFixed(1) + '" transform="rotate(-90 17 17)"/></svg><b>' + e.sc.toFixed(1) + '</b></span>' : ''));
}
box.addEventListener('click', function(ev) { var b = ev.target.closest('.ag-r button'); if (b) { show(cur, +b.getAttribute('data-i')); return; } b = ev.target.closest('.ag-y button'); if (b && +b.getAttribute('data-j') !== cur) show(+b.getAttribute('data-j'), 0); });
show(0, 0); agTurn(box, 6500, function() { show(cur, (at + 1) % Y[cur].L.length); });
}).catch(function() { done = false; });
}
if (!window.IntersectionObserver || !window.ResizeObserver) { start(); return; }
var on = false, chk = function() { if (on && box.clientWidth > 120) { io.disconnect(); ro.disconnect(); start(); } }, io = new IntersectionObserver(function(es) { on = es[es.length - 1].isIntersecting; chk(); }), ro = new ResizeObserver(chk); io.observe(box); ro.observe(box);
};
var b=document.getElementById("sb-coming"),k=b&&b.hasAttribute("data-back");fetch(CMURL,{cache:"no-store"}).then(function(r){return r.json();}).then(function(d){_cmRenderFresh(d);if(!k)_cmNext(d);}).catch(function(){});if(k)_cmBack(BKURL);})();
var _wnData = null, _wnGet = null, _wnBase = WNURL.replace('whatsnew.json', '');
function _wnSeen() { try { return parseInt(localStorage.getItem('dl_wn_seen') || '0', 10) || 0; } catch (e) { return 0; } }
var _wnNews = fetch(WNURL, { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
_wnData = d;
(window._wnHooks || []).forEach(function (f) { try { f(d); } catch (e) {} });
var dot = document.getElementById('sb-wn-dot');
if (dot && d && d.latest && d.latest > _wnSeen()) dot.style.display = 'inline-block';
}).catch(function () {});
function _wnLoad() {
return _wnGet = _wnGet || new Promise(function (ok, no) {
if (window.DLPaper) { ok(); return; }
var s = document.createElement('script');
s.src = window.DL_PAPER || _wnBase + 'assets/paper.js';
s.onload = ok; s.onerror = function () { _wnGet = null; s.remove(); no(); };
document.head.appendChild(s);
});
}
function openWhatsNew(at) {
if (typeof closeSidebar === 'function') closeSidebar();
Promise.all([_wnLoad(), _wnNews]).then(function () {
window.DLPaper.open({ data: _wnData, seen: at && at.c ? at.seen : _wnSeen(), base: _wnBase, path: _tpPath, at: at && at.c ? at : null });
try { if (_wnData && _wnData.latest) localStorage.setItem('dl_wn_seen', String(_wnData.latest)); } catch (e) {}
var dot = document.getElementById('sb-wn-dot'); if (dot) dot.style.display = 'none';
}, function () {});
}
try {
var _wnAt = JSON.parse(sessionStorage.getItem('dl_pp_at') || 'null'), _wnNav = performance.getEntriesByType('navigation')[0];
if (_wnAt && _wnAt.u === location.href.split('#')[0]) { sessionStorage.removeItem('dl_pp_at'); if (_wnNav && _wnNav.type === 'back_forward') setTimeout(function () { openWhatsNew(_wnAt); }, 0); }
} catch (e) {}
document.querySelectorAll('[onclick^="openWhatsNew"]').forEach(function (a) { ['pointerenter', 'touchstart', 'focus'].forEach(function (k) { a.addEventListener(k, function () { _wnLoad().catch(function () {}); }, { once: true, passive: true }); }); });
fetch("/lists/counts.json",{cache:"no-store"}).then(function(r){return r.json();}).then(function(c){document.querySelectorAll(".sb-count[data-lid]").forEach(function(el){var v=c[el.dataset.lid];if(v!==undefined)el.textContent=v;});}).catch(function(){});var _isMobileNav=function(){return window.innerWidth<=768;};function toggleSidebar(){if(_isMobileNav()){var s=document.getElementById("sidebar");var o=document.getElementById("sb-overlay");if(s)s.classList.toggle("open");if(o)o.classList.toggle("open");}else{var pl=document.querySelector(".page-layout");if(pl)pl.classList.toggle("sb-collapsed");}}function closeSidebar(){if(!_isMobileNav())return;var s=document.getElementById("sidebar");var o=document.getElementById("sb-overlay");if(s)s.classList.remove("open");if(o)o.classList.remove("open");}document.querySelectorAll(".sidebar a").forEach(function(a){a.addEventListener("click",closeSidebar);});
var _fbOv = document.getElementById('sb-fb-overlay'), _stOv = document.getElementById('sb-stremio-overlay');
var _fbF = document.getElementById('feedback-form'), _fbTa = document.getElementById('fb-msg'), _fbEm = document.getElementById('fb-em');
var _fbSendB = document.getElementById('fb-send'), _fbErrB = document.getElementById('fb-err'), _fbDoneB = document.getElementById('feedback-thanks');
var _fbBack = null, _stBack = null, _fbTimer = 0, _fbBusy = false, _fbTopic = '', _fbAboutT = '', _fbAboutX = false, _fbM = null, _fbW = {};   // _fbM (v316): { hi, sub, send, busy: its words, close(done, sentTo) }
function _fbWords(m) { _fbW = m || {}; var h = document.getElementById('fb-h'), u = _fbOv.querySelector('.fb-sub'); if (h) h.textContent = _fbW.hi || 'Feedback'; if (u) u.textContent = _fbW.sub || 'Goes straight to Dracid'; if (_fbSendB) _fbSendB.querySelector('span').textContent = _fbW.send || 'Send'; }
var _fbPh = { '': 'Leave a comment, a suggestion or a question…', 'Suggest a title': 'Which title? Its year or a link helps find the right one.', 'Wrong date or info': 'Which title, and what\'s wrong? Where did you see it?', 'Something\'s broken': 'What happened, and on which page? On a phone or a computer?', 'Idea or question': 'What\'s on your mind?' };
var _fbPhAb = { '': 'Anything about this title: a comment, a correction, a question…', 'Wrong date or info': 'What\'s wrong with it? Where did you see the right date or info?', 'Something\'s broken': 'What happened on this page? On a phone or a computer?' };
var _fbWarn = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.6v.1"/></svg>';
function _fbEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\x22/g, '&quot;'); }
function _fbFine() { return !!(window.matchMedia && matchMedia('(pointer: fine)').matches); }
function _fbFocus(el) { if (!el) return; try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
function _fbIsOpen(o) { return !!(o && o.classList.contains('open')); }
function _fbUnlock() { if (!document.querySelector('.fb-ov.open')) document.documentElement.classList.remove('fb-lock'); }
function _fbStore(o) { try { if (o) localStorage.setItem('dl_fb_draft', JSON.stringify(o)); else localStorage.removeItem('dl_fb_draft'); } catch (e) {} }
function _fbLoad() { try { var o = JSON.parse(localStorage.getItem('dl_fb_draft') || 'null'); return o && Date.now() - (o.ts || 0) < 14 * 86400000 ? o : null; } catch (e) { return null; } }
function _fbSave() { if (!_fbTa) return; if (!_fbTa.value.trim() && !_fbTopic) { _fbStore(null); return; } _fbStore({ m: _fbTa.value, t: _fbTopic, e: _fbEm ? _fbEm.value : '', ts: Date.now() }); }
function _fbAboutOn() { return !!_fbAboutT && !_fbAboutX && _fbTopic !== 'Suggest a title'; }
function _fbSync() {
if (!_fbF) return;
var on = _fbAboutOn();
_fbTa.placeholder = (on && _fbPhAb[_fbTopic]) || _fbPh[_fbTopic] || _fbPh[''];
_fbSendB.disabled = _fbBusy || _fbTa.value.trim().length < 2;
[].forEach.call(_fbF.querySelectorAll('.fb-top'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-t') === _fbTopic ? 'true' : 'false'); });
var tv = document.getElementById('fb-topic'), av = document.getElementById('fb-abv');
tv.value = _fbTopic; tv.disabled = !_fbTopic;
document.getElementById('fb-about').hidden = !on;
av.value = on ? _fbAboutT : ''; av.disabled = !on;
}
function _fbAbout() {
_fbAboutT = window._TP && !window._NF ? document.title.replace(/\s+—\s+Dracid.s Lists$/, '') : '';
if (!_fbF || !_fbAboutT) return;
document.getElementById('fb-ab-t').textContent = _fbAboutT;
var po = document.querySelector('.tp-po img'), box = document.getElementById('fb-ab-po');
box.innerHTML = po && (po.currentSrc || po.src) ? '<img src="' + _fbEsc(po.currentSrc || po.src) + '" alt="">' : _fbEsc(_fbAboutT.charAt(0));
}
function _fbShowErr(t) { _fbErrB.innerHTML = _fbWarn + '<span>' + t + '</span>'; _fbErrB.hidden = false; }
function _fbHideErr() { if (!_fbErrB) return; _fbErrB.hidden = true; if (_fbEm) _fbEm.classList.remove('bad'); }
function _fbGrow() { if (_fbTa.scrollHeight > _fbTa.clientHeight + 2) _fbTa.style.height = Math.min(_fbTa.scrollHeight + 2, Math.round(innerHeight * 0.46)) + 'px'; }
function _fbReset() {
if (!_fbF) return;
clearTimeout(_fbTimer);
_fbTa.value = ''; _fbTa.style.height = ''; _fbTopic = ''; _fbAboutX = false;
_fbHideErr(); _fbDoneB.hidden = true; _fbF.hidden = false;
_fbAbout(); _fbSync();
}
function _fbVV() {
var vv = window.visualViewport, box = document.querySelector('.fb-ov.open .fb-in');
if (!vv || !box) return;
var off = Math.max(0, Math.round(innerHeight - vv.height - vv.offsetTop));
box.style.marginBottom = off > 60 ? off + 'px' : '';
box.style.maxHeight = off > 60 ? Math.round(vv.height - 12) + 'px' : '';
}
function _fbTrap(e, box) {
if (e.key !== 'Tab' || !box) return;
var f = [].filter.call(box.querySelectorAll('button,input,textarea,a[href],select'), function (x) { return !x.disabled && x.tabIndex !== -1 && x.type !== 'hidden' && x.offsetParent !== null; });
if (!f.length) return;
var a = f[0], z = f[f.length - 1];
if (box.contains(document.activeElement) === false) { e.preventDefault(); _fbFocus(a); }
else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); _fbFocus(z); }
else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); _fbFocus(a); }
}
function openFeedback(m) {
if (!_fbOv) return;
_fbM = m && m.close ? m : null; _fbWords(_fbM);
if (typeof closeSidebar === 'function') closeSidebar();
if (_fbIsOpen(_stOv)) closeStremio();
_fbBack = document.activeElement;
if (_fbDoneB && !_fbDoneB.hidden) _fbReset();
_fbOv.classList.add('open'); document.documentElement.classList.add('fb-lock');
_fbVV(); _fbGrow();
if (_fbFine()) setTimeout(function () { _fbFocus(_fbTa); }, 60);
}
function closeFeedback(now) {
if (!_fbIsOpen(_fbOv)) return;
if (_fbM && now !== 1) { var m = _fbM; _fbM = null; m.close(function () { closeFeedback(1); }); return; }
clearTimeout(_fbTimer);
_fbOv.classList.remove('open'); _fbUnlock();
if (_fbDoneB && !_fbDoneB.hidden) setTimeout(_fbReset, 250);
if (_fbFine() && _fbBack && _fbBack.focus && _fbBack !== document.body) _fbFocus(_fbBack);
}
var _leFx = [], _leStamp = null;
function _leDrop(F) { _leFx.forEach(function (a) { a.cancel(); }); _leFx = []; [].forEach.call(document.querySelectorAll('.bt-r'), function (r) { r.remove(); }); F.classList.remove('un'); F.style.visibility = ''; }
function _leRolls(F, from, back, half, done) {
_leDrop(F); var r = F.getBoundingClientRect(), p = from ? from() : null, cy = r.top + r.height / 2, H = r.height / 2 - 9, ea = 'cubic-bezier(.3,0,.2,1)', ms = back ? 700 : 1020, m = back ? .5 : .42, k = back ? 1 - m : m, n = 0;
var far = p ? 'translate(' + (p[0] - r.left - r.width / 2).toFixed(1) + 'px,' + (p[1] - cy).toFixed(1) + 'px) rotate(-24deg) scale(.1,.5)' : 'translateY(' + Math.round(innerHeight * .3) + 'px) rotate(-7deg) scale(.5,.8)';
var kf = function (q) { return back ? q.slice().reverse().map(function (f) { return Object.assign({}, f, { offset: 1 - f.offset }); }) : q; }, fin = function () { if (++n === 3) { _leDrop(F); done(); } }; F.classList.add('un');
[-1, 1].forEach(function (s) { var e = document.createElement('div'); e.className = 'bt-r'; e.style.cssText = 'left:' + r.left + 'px;width:' + r.width + 'px;top:' + (cy - 9) + 'px'; document.body.appendChild(e); var a = e.animate(kf([{ transform: far, opacity: p ? .7 : 0, offset: 0, easing: ea }, { transform: 'none', opacity: 1, offset: k, easing: ea }, { transform: 'translateY(' + s * H + 'px)', opacity: 1, offset: 1, easing: ea }]), { duration: ms, fill: 'both' }); a.onfinish = fin; _leFx.push(a); });
var c = F.animate(kf([{ clipPath: 'inset(50% 0 50% 0)', offset: 0 }, { clipPath: 'inset(50% 0 50% 0)', offset: k, easing: ea }, { clipPath: 'inset(0% 0 0% 0)', offset: 1, easing: ea }]), { duration: ms, fill: 'both' }); c.onfinish = fin; _leFx.push(c); if (half) setTimeout(half, ms * m);
}
function openLetter(o) {
var F = _fbOv && _fbOv.querySelector('.fb-in'); if (!F) return; o = o || {}; var still = !F.animate || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
if (!_leStamp) { _leStamp = document.createElement('i'); _leStamp.className = 'bt-st'; _leStamp.setAttribute('aria-hidden', 'true'); _leStamp.innerHTML = '<svg width="100%" height="100%" viewBox="0 0 58 70"><path d="' + (function() { var d = 'M0 0', i; for (i = 0; i < 9; i++) d += 'h2.200a2.100 2.100 0 0 0 4.044 0'; d += 'H58V0'; for (i = 0; i < 11; i++) d += 'v2.100a2.100 2.100 0 0 0 0 4.200'; d += 'V70'; for (i = 0; i < 9; i++) d += 'h-2.200a2.100 2.100 0 0 0-4.044 0'; d += 'H0V70'; for (i = 0; i < 11; i++) d += 'v-2.100a2.100 2.100 0 0 0 0-4.200'; return d + 'z'; })() + '" fill="#f7f8fa"/><rect x="6" y="6" width="46" height="58" fill="#1d4d7c"/><rect x="6" y="46" width="46" height="18" fill="#0f2f4a"/><path d="M29 23L6 14v18zM29 23l23-9v18z" fill="#ffe3a3" opacity=".55"/><path d="M26 27h6l2.500 19h-11z" fill="#e8edf4"/><path d="M25.300 32h7.400l.6 5h-8.600zM24.200 41h9.600l.6 5H23.600z" fill="#c2342f"/><path d="M26 19.500h6v6h-6z" fill="#ffe9ae"/><path d="M24.500 19.500L29 15l4.500 4.500zM24 25.500h10v2H24z" fill="#14203a"/><path d="M15 47q14-4 28 0" fill="#0a1a2a"/><text x="47" y="60" text-anchor="end" font-family="Georgia,serif" font-size="8" font-weight="700" fill="#e8edf4">DL</text></svg>'; F.querySelector('.fb-hd').insertBefore(_leStamp, F.querySelector('.fb-x')); }
_fbOv.classList.add('bt');
openFeedback({ hi: o.hi, sub: o.sub, send: o.send, busy: o.busy, fly: o.fly, close: function (fin, mail) {
var end = function () { _fbOv.classList.remove('bt'); _fbWords(null); if (o.closed) o.closed(mail); }, once = function () { if (fin) { var f = fin; fin = null; F.style.visibility = still ? '' : 'hidden'; f(); } };
if (still) { once(); setTimeout(end, 220); return; } _leRolls(F, o.from, true, once, function () { once(); end(); });
} });
if (still) { if (o.there) o.there(); return; } _leRolls(F, o.from, false, null, function () { if (o.there) o.there(); });
}
function openStremio() {
if (!_stOv) return;
if (typeof closeSidebar === 'function') closeSidebar();
if (_fbIsOpen(_fbOv)) closeFeedback();
_stBack = document.activeElement;
_stOv.classList.add('open'); document.documentElement.classList.add('fb-lock');
if (_fbFine()) setTimeout(function () { _fbFocus(_stOv.querySelector('.sb-stremio-install')); }, 60);
}
function closeStremio() {
if (!_fbIsOpen(_stOv)) return;
_stOv.classList.remove('open'); _fbUnlock();
if (_fbFine() && _stBack && _stBack.focus && _stBack !== document.body) _fbFocus(_stBack);
}
document.addEventListener('keydown', function (e) {
var fo = _fbIsOpen(_fbOv), so = _fbIsOpen(_stOv);
if (!fo && !so) return;
if (e.key === 'Escape') { closeFeedback(); closeStremio(); return; }
_fbTrap(e, (fo ? _fbOv : _stOv).querySelector('.fb-in'));
});
if (window.visualViewport) {
visualViewport.addEventListener('resize', _fbVV);
visualViewport.addEventListener('scroll', _fbVV);
}
var _stCp = document.getElementById('st-cp');
if (_stCp) _stCp.addEventListener('click', function () {
var inp = _stOv.querySelector('.sb-stremio-url'), done = function (ok) {
_stCp.textContent = ok ? 'Copied' : 'Select it'; _stCp.classList.toggle('ok', ok);
setTimeout(function () { _stCp.textContent = 'Copy'; _stCp.classList.remove('ok'); }, 1800);
};
var old = function () { try { inp.select(); done(document.execCommand('copy')); } catch (e) { done(false); } };
if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(function () { done(true); }, old);
else old();
});
function _fbSent() {
var em = _fbEm.value;
_fbStore(null);
if (_fbM && _fbM.fly) { var m = _fbM; _fbM = null; m.close(function () { closeFeedback(1); _fbReset(); }, em || true); return; }
document.getElementById('fb-done-t').innerHTML = em ? 'If there\'s something to answer, the reply goes to <b>' + _fbEsc(em) + '</b>.' : '';
_fbF.hidden = true; _fbDoneB.hidden = false;
if (_fbFine()) _fbFocus(document.getElementById('fb-close2'));
clearTimeout(_fbTimer); _fbTimer = setTimeout(closeFeedback, 5000);
}
function _fbFail(j) {
var es = (j && j.errors) || [], em = es.filter(function (x) { return x && x.field === 'email'; })[0];
if (em) { _fbEm.classList.add('bad'); _fbShowErr('That email doesn\'t look right. Put it right, or leave it empty.'); _fbFocus(_fbEm); return; }
if (!j) { _fbShowErr(navigator.onLine === false ? 'You\'re offline. Your message is kept: send it once you\'re back online.' : 'The message didn\'t go through. It\'s kept here: try again in a moment.'); return; }
var why = (es[0] && es[0].message) || j.error || '';
_fbShowErr('The message didn\'t go through' + (why ? ' (' + _fbEsc(why) + ')' : '') + '. It\'s kept here: try again in a moment.');
}
function _fbGo() {
if (_fbBusy || !_fbF) return;
if (_fbTa.value.trim().length < 2) { _fbFocus(_fbTa); return; }
_fbEm.value = _fbEm.value.trim();
if (_fbEm.value && !_fbEm.checkValidity()) { _fbEm.classList.add('bad'); _fbShowErr('That email doesn\'t look right. Put it right, or leave it empty.'); _fbFocus(_fbEm); return; }
_fbHideErr();
var s = document.getElementById('fb-subj');
s.value = 'Feedback on: ' + (_fbAboutOn() ? _fbAboutT : s.getAttribute('data-l')) + (_fbTopic ? ' · ' + _fbTopic : '');
document.getElementById('fb-page').value = location.origin + location.pathname;
_fbSync();
var fd = new FormData(_fbF);
if (!_fbEm.value && fd.delete) fd.delete('email');
_fbBusy = true; _fbSendB.classList.add('busy'); _fbSendB.querySelector('span').textContent = _fbW.busy || 'Sending…'; _fbSync();
var idle = function () { _fbBusy = false; _fbSendB.classList.remove('busy'); _fbSendB.querySelector('span').textContent = _fbW.send || 'Send'; _fbSync(); };
fetch(_fbF.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
.then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, j: j || {} }; }); })
.then(function (x) { idle(); if (x.ok) _fbSent(); else _fbFail(x.j); })
.catch(function () { idle(); _fbFail(null); });
}
if (_fbF) {
var _fbD = _fbLoad();
if (_fbD) { _fbTa.value = _fbD.m || ''; _fbTopic = _fbPh.hasOwnProperty(_fbD.t) ? _fbD.t : ''; if (_fbD.e && !_fbEm.value) _fbEm.value = _fbD.e; }
_fbAbout(); _fbSync();
if (/Mac|iPhone|iPad/.test(navigator.platform || '')) document.getElementById('fb-kb').textContent = '⌘ + Enter sends';
_fbF.addEventListener('click', function (e) {
var t = e.target.closest ? e.target.closest('.fb-top') : null;
if (t) { var v = t.getAttribute('data-t'); _fbTopic = _fbTopic === v ? '' : v; _fbHideErr(); _fbSync(); _fbSave(); if (_fbFine()) _fbFocus(_fbTa); return; }
if (e.target.closest && e.target.closest('#fb-ab-x')) { _fbAboutX = true; _fbSync(); if (_fbFine()) _fbFocus(_fbTa); }
});
_fbTa.addEventListener('input', function () { _fbHideErr(); _fbSync(); _fbSave(); _fbGrow(); });
_fbEm.addEventListener('input', function () { _fbEm.classList.remove('bad'); _fbSave(); });
_fbF.addEventListener('keydown', function (e) { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); _fbGo(); } });
_fbF.addEventListener('submit', function (e) { e.preventDefault(); _fbGo(); });
document.getElementById('fb-again').addEventListener('click', function () { _fbReset(); _fbFocus(_fbTa); });
_fbOv.addEventListener('pointerdown', function () { clearTimeout(_fbTimer); });
_fbOv.addEventListener('keydown', function () { clearTimeout(_fbTimer); });
}
(function(){
var K = 'dl_last_visit', now = Date.now(), v = null, base = 0, seen = {};
try { v = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) {}
if (v && v.at) { base = now - v.at > 1800000 ? v.at : (v.base || 0); seen = v.seen || {}; }
var cur = document.querySelector('.sidebar a.active [data-lid]');
if (cur) seen[cur.getAttribute('data-lid')] = now;
Object.keys(seen).forEach(function(k) { if (now - seen[k] > 60 * 86400000) delete seen[k]; });
try { localStorage.setItem(K, JSON.stringify({ at: now, base: base, seen: seen })); } catch (e) {}
if (!base) return;
window._wnHooks = (window._wnHooks || []).concat(function(d) {
var n = {}, tot = 0;
((d && d.items) || []).forEach(function(e) {
if (!e || !(e.tags || []).some(function(t) { return t.k === 'added' || t.k === 'released'; })) return;
if (!(e.ts > base) || e.ts <= (seen[e.l] || 0)) return;
n[e.l] = (n[e.l] || 0) + 1; tot++;
});
document.querySelectorAll('.sb-new[data-nl]').forEach(function(el) {
var c = n[el.getAttribute('data-nl')];
if (!c) return;
el.textContent = '+' + c;
el.title = c + ' new since your last visit';
el.classList.add('on');
});
var ny = new Date(now); if (ny.getMonth() < 2) document.querySelectorAll('.sb-new[data-nl$="-' + ny.getFullYear() + '"]').forEach(function(el) {   // v323
if (seen[el.getAttribute('data-nl')] || el.classList.contains('on')) return;
el.textContent = 'new'; el.title = 'The list for ' + ny.getFullYear(); el.classList.add('on');
});
var ln = document.getElementById('sb-nwln');
if (ln && tot) {
var b = new Date(base);
ln.innerHTML = '<i>+' + tot + '</i>new since ' + ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][b.getDay()] + ' ' + b.getDate() + ' '
+ ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][b.getMonth()];
ln.classList.add('on');
}
});
})();(function(){
var L = document.getElementById('sb-ls'), W = document.getElementById('sb-lw'), S = document.getElementById('sidebar'); if (!L || !W || !S || !L.children.length) return;
var A = [].slice.call(L.children), U = W.querySelector('.sb-u'), D = W.querySelector('.sb-d'), cur = L.querySelector('a.active'), mine = false, CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
function word(H) { var y = [], all = true; H.forEach(function(a) { var m = /\b20\d\d\b/.exec(a.textContent); if (!m) all = false; else if (y.indexOf(m[0]) < 0) y.push(m[0]); }); if (all && y.length < 3) return y.join(', '); var w = H.map(function(a) { return a.textContent.trim().split(/\s/)[0]; }); return H.length > 1 && w.every(function(x) { return x === w[0]; }) ? w[0] : H.length + ' more'; }
function see() {
var y = L.scrollTop, e = y + L.clientHeight, up = A.filter(function(a) { return a.offsetTop + 12 < y; }), dn = A.filter(function(a) { return a.offsetTop + a.offsetHeight - 12 > e; });
W.classList.toggle('sb-up', !!up.length); W.classList.toggle('sb-dn', !!dn.length);
if (up.length) { U.lastChild.textContent = word(up); U.title = 'Back up'; } if (dn.length) { D.lastChild.textContent = word(dn); D.title = dn.map(function(a) { return (a.querySelector('.sb-name') || a).textContent; }).join(', '); }
}
function fit() {
if (S.clientWidth < 100) return; var y = L.scrollTop; L.style.maxHeight = ''; W.classList.remove('sb-lim');
if (getComputedStyle(L).overflowY !== 'auto') { W.classList.remove('sb-up', 'sb-dn'); return; }
if (L.scrollHeight > L.clientHeight + 1 && A.length > 1) {
var p = A[1].offsetTop - A[0].offsetTop, r = Math.floor((L.clientHeight - 15 + 2) / p); if (r > 3) r -= r % 2; L.style.maxHeight = Math.max(1, r) * p - 2 + 'px'; W.classList.add('sb-lim');   // (its margin doesn't hang on the buttons: a change of size in the middle of a scroll would stop it)
if (!mine && cur && (cur.offsetTop < y || cur.offsetTop + cur.offsetHeight > y + L.clientHeight)) y = Math.max(0, cur.offsetTop + p * (1 + A.indexOf(cur) % 2 * -1 + 1) - 2 - L.clientHeight);
}
L.scrollTop = y; see();
}
function go(y) { mine = true; L.scrollTo({ top: y, behavior: CALM ? 'auto' : 'smooth' }); }
L.addEventListener('scroll', see, { passive: true }); ['wheel', 'pointerdown', 'keydown'].forEach(function(e) { L.addEventListener(e, function() { mine = true; }, { passive: true }); });
D.addEventListener('click', function() { go(L.scrollHeight); }); U.addEventListener('click', function() { go(0); });
fit(); if (window.ResizeObserver) { var ro = new ResizeObserver(fit); [S].concat([].filter.call(S.children, function(e) { return /^sb-(coming|nwln|fresh)$/.test(e.id); })).forEach(function(e) { ro.observe(e); }); } else window.addEventListener('resize', fit);
})();
(function(){
var ua = navigator.userAgent || '', de = document.documentElement, KB = 'dl_app_banner';
var mm = function(q) { try { return window.matchMedia(q).matches; } catch (e) { return false; } };
var standalone = mm('(display-mode: standalone)') || mm('(display-mode: fullscreen)') || navigator.standalone === true;
var ios = /iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
var android = /android/i.test(ua);
var preview = !!window.DL_PREVIEW, deferred = null, installed = false;
if (standalone) de.classList.add('dl-app');
try {
if (!preview && 'serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
var base = new URL('./', document.baseURI).pathname;   // v79: a title page's <base> is the site's folder
navigator.serviceWorker.register(base + 'sw.js', { scope: base }).catch(function() {});
}
} catch (e) {}
function seenBanner() { try { return !!localStorage.getItem(KB); } catch (e) { return false; } }
function paint() {
var can = !standalone && !installed && !!(deferred || ios || android || preview);
document.querySelectorAll('[data-pwa]').forEach(function(el) {
el.hidden = !can || (el.getAttribute('data-pwa') === 'banner' && (seenBanner() || !mm('(max-width: 768px)')));
});
document.querySelectorAll('[data-pwa-go]').forEach(function(b) {
var t = ios && !deferred ? b.getAttribute('data-ios') : b.getAttribute('data-go');
if (t) b.textContent = t;
});
}
window.addEventListener('beforeinstallprompt', function(e) { e.preventDefault(); deferred = e; paint(); });
window.addEventListener('appinstalled', function() { installed = true; deferred = null; paint(); closeSheet(); });
var IC = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="#13284a"/><g transform="translate(5 5) scale(.917)" fill="none" stroke="#a8d1ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4h11v16H8zM5 7v13h11"/><path d="M11 9h5M11 13h5"/></g></svg>';
var SHARE = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M7 11H5v10h14V11h-2"/></svg>';
var DOTS = '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
var sheet = null, lastFocus = null;
function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); closeSheet(); } }
function closeSheet() {
if (!sheet) return;
sheet.remove(); sheet = null;
document.removeEventListener('keydown', onKey, true);
try { if (lastFocus && lastFocus.focus) lastFocus.focus(); } catch (e) {}
}
function steps() {
var iS = '<li><span>Tap ' + SHARE + ' <b>Share</b>: at the bottom in Safari, at the top on an iPad</span></li><li><span>Choose <b>Add to Home Screen</b></span></li><li><span>Tap <b>Add</b>. It opens full screen, like an app</span></li>';
var aS = '<li><span>Open the browser\'s menu ' + DOTS + '</span></li><li><span>Choose <b>Install app</b> or <b>Add to Home screen</b></span></li><li><span>Tap <b>Install</b>. It opens full screen, like an app</span></li>';
if (preview) return '<p class="dl-sh-k">iPhone and iPad</p><ol>' + iS + '</ol><p class="dl-sh-k">Android</p><ol>' + aS + '</ol>';
return '<ol>' + (ios ? iS : aS) + '</ol>';
}
function openSheet() {
if (sheet) return;
lastFocus = document.activeElement;
sheet = document.createElement('div');
sheet.className = 'dl-sheet';
sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-labelledby', 'dl-sh-t');
sheet.innerHTML = '<div class="dl-sh-in"><button type="button" class="dl-sh-x" aria-label="Close">×</button>'
+ '<div class="dl-sh-hd">' + IC + '<div><b id="dl-sh-t">Dracid\'s Lists on your home screen</b><span>Opens full screen like an app, and keeps the lists you looked at for when there\'s no signal.</span></div></div>'
+ steps()
+ '<p class="dl-sh-note">In an app\'s own browser (Discord, Messenger, Instagram…), open the page in ' + (ios ? 'Safari' : preview ? 'Safari or Chrome' : 'Chrome or Samsung Internet') + ' first.</p></div>';
sheet.addEventListener('click', function(e) { if (e.target === sheet || (e.target.closest && e.target.closest('.dl-sh-x'))) closeSheet(); });
document.body.appendChild(sheet);
document.addEventListener('keydown', onKey, true);
var x = sheet.querySelector('.dl-sh-x');
if (x) x.focus();
}
window.dlInstall = function() {
if (deferred) {
var d = deferred; deferred = null;
try {
d.prompt();
Promise.resolve(d.userChoice).then(function(c) { if (c && c.outcome === 'accepted') installed = true; paint(); }, function() { paint(); });
} catch (e) { openSheet(); }
} else openSheet();
return false;
};
document.addEventListener('click', function(e) {
var x = e.target && e.target.closest ? e.target.closest('[data-pwa-x]') : null;
if (!x) return;
e.preventDefault();
try { localStorage.setItem(KB, String(Date.now())); } catch (z) {}
paint();
});
var copy = !!window.DL_COPY;
function net() {
var down = navigator.onLine === false, b = document.getElementById('dl-off');
var txt = down ? 'Offline: the lists as they were when you last opened them'
: !copy ? ''
: net.back ? 'Back online: tap for the latest'
: 'Offline: the lists as they were when you last opened them · tap to try again';
if (txt && !b) {
b = document.createElement('button'); b.type = 'button'; b.id = 'dl-off'; b.className = 'dl-off'; b.setAttribute('role', 'status');
b.addEventListener('click', function() { if (navigator.onLine !== false) location.reload(); });
document.body.appendChild(b);
}
if (b) { b.hidden = !txt; if (txt) b.textContent = txt; }
}
window.addEventListener('online', function() { net.back = true; net(); });
window.addEventListener('offline', function() { net.back = false; net(); });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function() { paint(); net(); });
else { paint(); net(); }
try { window.matchMedia('(max-width: 768px)').addEventListener('change', paint); } catch (e) {}
})();
(function(){
var TP = window._TP, $ = function (id) { return document.getElementById(id); };
var MS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], DS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function p2(n) { return (n < 10 ? '0' : '') + n; }
function dOf(iso) { var a = String(iso).split('-'); return new Date(+a[0], +a[1] - 1, +a[2]); }
function today() { var t = new Date(); t.setHours(0, 0, 0, 0); return t; }
if (window._NF) {
var m = /\/(movie|tv)\/(\d+)(?:-([a-z0-9-]*?))?(?:-s(\d+))?(?:\.html)?\/?$/.exec(location.pathname), nt = $('nf-t'), ns = $('nf-s');
if (!m) return;
var words = (m[3] || '').replace(/-/g, ' ').trim(), tv = m[1] === 'tv';
if (nt) nt.textContent = 'Looking for it on the lists…';
fetch('search.json').then(function (r) { return r.json(); }).then(function (d) {
var hit = null;
(d.I || []).forEach(function (it) { if (!hit && String(it.tid) === m[2] && !!it.tv === tv && (!tv || !m[4] || String(it.s || '') === m[4])) hit = it; });
if (hit) {
var p = _tpPath(hit.tv ? 'tv' : 'movie', hit.tid, hit.t, hit.s), cur = location.pathname.replace(/\.html$/, '').replace(/\/$/, '');
if (cur.slice(-p.length - 1) !== '/' + p) { location.replace(p); return; }
}
if (nt) nt.textContent = (words ? '“' + words + '”' : 'This title') + ' isn’t on the lists anymore. Search all lists for it, or see what’s new.';
if (ns && words) ns.href = 'search?q=' + encodeURIComponent(words);
}).catch(function () { if (nt) nt.textContent = 'This page isn’t here.'; });
return;
}
if (!TP) return;
document.querySelectorAll('.sidebar a[href="' + TP.l + '"]').forEach(function (a) { a.classList.add('active'); });
(function () {
if (!TP.d) return;
var n = Math.round((dOf(TP.d) - today()) / 86400000), el = $('tp-rel'), b = $('tp-stb');
if (TP.up) {
if (el) el.textContent = n > 1 ? 'in ' + n + ' days' : n === 1 ? 'tomorrow' : n === 0 ? 'today' : 'out now';
var cd = $('tp-cd'), cn = $('tp-cdn'), cl = $('tp-cdl');
if (cd && cn) {
var span = dOf(TP.d) - (TP.add || 0), pct = TP.add && span > 0 ? Math.max(0, Math.min(100, Math.round((Date.now() - TP.add) / span * 100))) : 0;
cn.textContent = n > 0 ? String(n) : '0';
if (cl) cl.textContent = n > 1 ? 'days to go' : n === 1 ? 'day to go' : n === 0 ? 'today' : 'out now';
cd.style.background = 'conic-gradient(#58a6ff 0 ' + pct + '%,rgba(255,255,255,.1) ' + pct + '% 100%)';
}
} else {
if (el) el.textContent = n === 0 ? 'today' : n === -1 ? 'yesterday' : n < 0 && n >= -60 ? -n + ' days ago' : '';
if (b && !TP.pl && TP.ty === 'movie' && n <= 0 && n >= -31) { b.textContent = 'Out on VOD'; b.title = 'Video on demand: to rent or buy from the digital stores'; }
}
})();
function trailer(on) {
var ov = $('trailer-overlay'), fr = $('trailer-frame');
if (!ov || !fr) return;
if (!on) { fr.innerHTML = ''; ov.classList.remove('open'); return; }
var w = Math.round(Math.min(1400, window.innerWidth * 0.94, (window.innerHeight - 110) * 16 / 9)), h = Math.round(w * 9 / 16); $('trailer-popup').style.width = (w + 2) + 'px';   // v307: lights down
fr.innerHTML = '<iframe width="' + w + '" height="' + h + '" src="https://www.youtube.com/embed/' + encodeURIComponent(TP.k) + '?autoplay=1&rel=0" frameborder="0" allow="autoplay;encrypted-media" allowfullscreen></iframe>';
var tt = $('trailer-title'); if (tt) tt.textContent = TP.t + ' · Trailer';
ov.classList.add('open');
}
var tov = $('trailer-overlay'); if (tov) tov.addEventListener('click', function (e) { if (e.target === tov) trailer(false); });
var tcl = $('trailer-close'); if (tcl) tcl.addEventListener('click', function () { trailer(false); });
var open = null;
function menu(id, btn) {
var was = open;
if (open) { open.m.hidden = true; open.b.setAttribute('aria-expanded', 'false'); open = null; }
if (!id || (was && was.m.id === id)) return;
var mm = $(id); if (!mm) return;
mm.hidden = false; btn.setAttribute('aria-expanded', 'true');
open = { m: mm, b: btn };
}
function ok(t) {
var o = $('tp-ok'); if (!o) return;
o.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3fb950" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>' + esc(t);
o.hidden = false;
var rl = $('tp-rml'); if (rl) { rl.textContent = 'Reminder set'; rl.parentNode.classList.add('set'); }
}
function share(btn) {
var coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
if (coarse && navigator.share) { navigator.share({ title: TP.t, text: TP.t + ' · Dracid’s Lists', url: TP.u }).catch(function () {}); return; }
menu('tp-sh', btn);
}
function copy(btn) {
var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy link'; }, 2500); };
try { navigator.clipboard.writeText(TP.u).then(done, function () { window.prompt('Copy this link:', TP.u); }); } catch (e) { window.prompt('Copy this link:', TP.u); }
}
function icsEsc(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
function ics(forWhat) {
if (!TP.d) return;
var nx = new Date(dOf(TP.d).getTime() + 36 * 3600000), b = nx.getFullYear() + p2(nx.getMonth() + 1) + p2(nx.getDate());
var sum = TP.t + (TP.s ? ' S' + p2(TP.s) : '') + (TP.pl ? ' (' + TP.pl + ')' : '');
var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
var body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Dracid\'s Lists//title page//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
'UID:' + TP.ty + '-' + TP.id + (TP.s ? '-s' + TP.s : '') + '@dracids-lists', 'DTSTAMP:' + stamp,
'DTSTART;VALUE=DATE:' + TP.d.replace(/-/g, ''), 'DTEND;VALUE=DATE:' + b,
'SUMMARY:' + icsEsc(sum), 'DESCRIPTION:' + icsEsc((TP.up ? 'Coming' : 'Out') + (TP.pl ? ' on ' + TP.pl : '') + '. ' + TP.u), 'URL:' + TP.u,
'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsEsc(sum), 'TRIGGER:PT9H', 'END:VALARM', 'TRANSP:TRANSPARENT', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n') + '\r\n';
var file = (TP.p.split('/').pop() || 'title').replace(/^\d+-/, '') + '.ics';
var u = URL.createObjectURL(new Blob([body], { type: 'text/calendar;charset=utf-8' }));
var ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (ios && forWhat === 'Apple Calendar') location.href = u;
else { var a = document.createElement('a'); a.href = u; a.download = file; document.body.appendChild(a); a.click(); a.parentNode.removeChild(a); }
setTimeout(function () { URL.revokeObjectURL(u); }, 60000);
var dd = dOf(TP.d), when = DS[dd.getDay()] + ' ' + dd.getDate() + ' ' + MS[dd.getMonth()];
ok(forWhat === 'Apple Calendar' ? 'Opened for Apple Calendar: ' + TP.t + ', ' + when + ' (just this title)' : 'Downloaded ' + file + ': open it to add ' + when + ' to any calendar');
}
document.addEventListener('click', function (ev) {
var t = ev.target, b = t && t.closest ? t.closest('[data-tp]') : null;
if (b) {
var a = b.getAttribute('data-tp');
if (a === 'trailer') { menu(null); trailer(true); return; }
if (a === 'share') { share(b); return; }
if (a === 'copy') { copy(b); return; }
if (a === 'rm') { menu('tp-rm', b); return; }
if (a === 'ics') { menu(null); ics(b.getAttribute('data-for')); return; }
if (a === 'cal') { menu(null); ok(b.getAttribute('data-for') + ' opened in a new tab: save the event there (' + TP.t + ', just this title)'); return; }
if (a === 'follow') { menu(null); return; }
}
if (open && t && t.closest && !t.closest('.tp-dd')) menu(null);
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { trailer(false); menu(null); } });
(function () {
var box = $('tp-src');
if (!box || TP.ch == null) return;
var fv = function (v) { return v >= 1e6 ? (Math.round(v / 1e5) / 10) + 'M' : v >= 1000 ? Math.round(v / 1000) + 'K' : String(v); };
fetch('scores/' + TP.ch + '.json').then(function (r) { return r.json(); }).then(function (o) {
var d = o && o[TP.sk];
if (!d || !d.sources) { box.innerHTML = '<span class="tp-wait">The sources aren’t in this export.</span>'; return; }
var h = d.sources.map(function (s) {
var c = s.excluded ? '#6e7681' : s.val >= 75 ? '#4caf50' : s.val >= 55 ? '#f5c518' : '#ff5722';
return '<div class="tp-sr' + (s.excluded ? ' ex' : '') + '"><span>' + esc(s.name) + '</span><i><u style="width:' + Math.max(0, Math.min(100, s.val)) + '%;background:' + c + '"></u></i>'
+ '<b style="color:' + c + '">' + (s.val / 10).toFixed(1) + '</b><small>' + (s.votes ? fv(s.votes) + ' votes' : '') + '</small></div>';
}).join('');
h += '<div class="tp-sf"><span>Composite</span><b style="color:' + esc(d.color) + '">' + Number(d.score).toFixed(1) + ' / 10</b></div>';
if (d.droprate != null) h += '<div class="tp-sx">Drop rate <b style="color:' + (d.droprate < 5 ? '#4caf50' : d.droprate < 15 ? '#f5c518' : '#e53935') + '">' + d.droprate + '%</b> stopped watching</div>';
if (d.excluded > 0) h += '<div class="tp-sx w">⚠ ' + d.excluded + (d.excluded === 1 ? ' source' : ' sources') + ' left out, too few votes</div>';
box.innerHTML = h;
}).catch(function () { box.innerHTML = '<span class="tp-wait">The sources couldn’t load.</span>'; });
})();
function ecFilm(R, X, v, done) {
var H = 0, h = 0, tb = 0, hand = false, over = false, touch = false, wait = 500, moved = 0, page = 0, w0 = 0, w1 = 0, tm = 0, now = function () { return performance.now(); };
function film() { return X.getAnimations ? X.getAnimations().filter(function (a) { return a.animationName === 'ecUp'; })[0] : null; }
function roll(s) {
hand = false; clearTimeout(tm); R.classList.remove('hand'); X.classList.remove('go'); X.style.borderWidth = ''; R.scrollTop = 0; void X.offsetWidth; H = R.clientHeight; h = X.offsetHeight; if (!H) return;
X.style.setProperty('--h', H + 'px'); X.style.setProperty('--t', ((H + h) / v).toFixed(2) + 's'); X.classList.add('go'); var a = s > 0 && film(); if (a) a.currentTime = s / v * 1000;
}
function grab() {   // s: how far it has rolled. Its ends stay in sight: the name at the top, The end at the bottom
var a = hand ? null : film(), s; if (!a) return false; s = Math.min(H + h, (a.currentTime || 0) / 1000 * v); hand = true; tb = Math.min(H, Math.max(H * .38, H - s)); X.classList.remove('go'); X.style.borderWidth = tb.toFixed(2) + 'px 0 ' + Math.max(H * .45, s - h).toFixed(2) + 'px';
R.classList.add('hand'); R.scrollTop = tb - H + s; moved = now(); look(); return true;
}
function look() { clearTimeout(tm); tm = setTimeout(function () { if (!hand) return; if (over || touch || now() - moved < wait) look(); else roll(R.scrollTop + H - tb); }, 200); }
R.addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse' || (!over && !e.movementX && !e.movementY)) return; over = true; wait = 500; grab(); });   // (a page that scrolled under a mouse that rests isn't a hand on it)
R.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { over = false; moved = now(); } });
R.addEventListener('touchstart', function () { touch = true; wait = 2600; grab(); }, { passive: true });
['touchend', 'touchcancel'].forEach(function (n) { R.addEventListener(n, function (e) { if (!e.touches.length) { touch = false; moved = now(); } }, { passive: true }); });
R.addEventListener('scroll', function () { moved = now(); }, { passive: true }); window.addEventListener('scroll', function () { page = now(); }, { passive: true });
window.addEventListener('wheel', function () { w0 = w1; w1 = now(); }, { capture: true, passive: true });   // one long turn of the wheel stays the page's: only a new one takes the credits
R.addEventListener('wheel', function (e) { if (hand || e.ctrlKey || !e.deltaY || now() - page < 350 || now() - w0 < 350) return; var D = document.documentElement; if (e.deltaY < 0 ? scrollY > 2 : scrollY < D.scrollHeight - innerHeight - 2) return;   // (the page itself still has somewhere to go)
if (grab()) { e.preventDefault(); wait = 2600; R.scrollBy({ top: e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY, behavior: 'smooth' }); } }, { passive: false });
X.addEventListener('animationend', function (e) { if (e.target === X && !hand) done(); });
return roll;
}
function ecRoll(d) {
var M = $('tp'), F = M && M.querySelector('.credits'), tv = TP.ty === 'tv', A = d.aggregate_credits || {}, by = {}, ord = [], n = 0, h = ''; if (!F || !window.IntersectionObserver || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
var add = function (j, w) { if (!j || !w) return; if (!by[j]) { by[j] = []; ord.push(j); } if (by[j].indexOf(w) === -1) by[j].push(w); };
(tv ? A.crew || [] : d.crew || []).forEach(function (c) { (tv ? c.jobs || [] : [c]).forEach(function (j) { add(j.job, c.name); }); });
var take = function () { var o = []; [].forEach.call(arguments, function (j) { (by[j] || []).forEach(function (w) { if (o.indexOf(w) === -1) o.push(w); }); delete by[j]; }); return o; };
var row = function (a, L, mx) { if (!L.length) return; n += L.length; h += '<div class="r"><span>' + esc(a) + '</span><b>' + L.slice(0, mx || 8).map(esc).join('<br>') + '</b></div>'; };
if (tv) row('Created by', (d.created_by || []).map(function (c) { return c.name; }));
row('Directed by', take('Director', 'Co-Director')); row('Written by', take('Screenplay', 'Writer', 'Teleplay', 'Co-Writer', 'Story', 'Adaptation')); row('Based on the work of', take('Novel', 'Book', 'Short Story', 'Comic Book', 'Graphic Novel', 'Theatre Play', 'Original Story', 'Characters'));
row('Produced by', take('Producer', 'Co-Producer')); row('Executive producers', take('Executive Producer', 'Co-Executive Producer')); row('Director of photography', take('Director of Photography', 'Cinematography')); row('Music by', take('Original Music Composer', 'Music')); row('Edited by', take('Editor')); row('Production design', take('Production Design', 'Production Designer')); row('Costumes', take('Costume Design', 'Costume Designer')); row('Casting', take('Casting', 'Casting Director'));
var C = (tv ? A.cast || [] : d.cast || []).slice(0, 44); if (C.length) h += '<div class="d">The cast</div>'; C.forEach(function (c) { n++; h += '<div class="r"><span>' + esc((tv ? c.roles && c.roles[0] && c.roles[0].character : c.character) || '') + '</span><b>' + esc(c.name) + '</b></div>'; });
var L = ord.filter(function (j) { return by[j]; }).slice(0, 34); if (L.length) h += '<div class="d">And behind them</div>'; L.forEach(function (j) { row(j, by[j], 5); });
if (n < 6) return;
var bd = document.querySelector('.tp-bd img'), po = document.querySelector('.tp-po img'), s = document.createElement('section'); s.className = 'tp-ec off' + (bd ? '' : ' po'); s.setAttribute('aria-hidden', 'true');
s.innerHTML = '<div class="tp-ep">' + (bd || po ? '<span><img src="' + esc((bd || po).src.replace('/w1280/', '/w780/')) + '" alt="" loading="lazy"></span>' : '') + '</div><div class="ec-r"><div class="ec-t"><div class="h">' + esc(TP.t) + '</div>' + (TP.s ? '<div class="s">Season ' + TP.s + '</div>' : '<div class="s"></div>') + h + '<div class="p">Cast and crew from TMDB.</div><div class="e">The end</div></div></div>';
F.parentNode.insertBefore(s, F); var on = false, roll = ecFilm(s.querySelector('.ec-r'), s.querySelector('.ec-t'), 46, function () { setTimeout(roll, 1500); });
new IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; s.classList.toggle('off', !v); if (v && !on) { on = true; roll(); } }, { threshold: .3 }).observe(s);
}
(function () {
var ppl = document.querySelectorAll('.tp-pp[data-n]');
if (!ppl.length || !window._TPK) return;
var u = TP.ty === 'tv' ? 'https://api.themoviedb.org/3/tv/' + TP.id + '?api_key=' + _TPK + '&append_to_response=aggregate_credits'
: 'https://api.themoviedb.org/3/movie/' + TP.id + '/credits?api_key=' + _TPK;
fetch(u).then(function (r) { return r.json(); }).then(function (d) {
var by = {};
var add = function (n, ph, ch) { var k = String(n || '').toLowerCase(); if (k && !by[k]) by[k] = { ph: ph, ch: ch }; };
if (TP.ty === 'tv') {
(d.created_by || []).forEach(function (c) { add(c.name, c.profile_path, ''); });
((d.aggregate_credits && d.aggregate_credits.cast) || []).forEach(function (c) { add(c.name, c.profile_path, (c.roles && c.roles[0] && c.roles[0].character) || ''); });
} else {
(d.crew || []).forEach(function (c) { if (c.job === 'Director') add(c.name, c.profile_path, ''); });
(d.cast || []).forEach(function (c) { add(c.name, c.profile_path, c.character || ''); });
}
ppl.forEach(function (a) {
var x = by[String(a.getAttribute('data-n')).toLowerCase()];
if (!x) return;
if (x.ph) { var av = a.querySelector('.tp-av'); if (av) av.innerHTML = '<img src="https://image.tmdb.org/t/p/w185' + esc(x.ph) + '" alt="" loading="lazy" onerror="this.remove()">'; }
if (x.ch && a.getAttribute('data-r') === 'cast') { var sm = a.querySelector('small'); if (sm) sm.textContent = x.ch; }
});
try { ecRoll(d); } catch (e) {}   // v307
}).catch(function () {});
})();
})();
(function(){
var last = null, was = null;
function key(u) {
var h = String(u || '').split(/[?#]/)[0], m = /(?:^|\/)((?:movie|tv)\/\d+)/.exec(h), i, P; if (m || !window.DL_PREVIEW) return m ? m[1] : '';
try { P = parent.PV.pages; for (i = 0; i < P.length; i++) if (P[i].u === h) { m = /^(?:movie|tv)\/\d+/.exec(P[i].p); return m ? m[0] : ''; } } catch (e) {} return '';
}
function of(a) { return key(a.getAttribute('href')); }
var here = key(location.href);
function pick(a) {
var c = a.closest('.fy-i'), i = null, q; if ((q = a.closest('.ds-s'))) { c = a.closest('.dpi'); i = q.querySelector('.ds-v img.on'); if (i && i.offsetWidth > 60 && !i.classList.contains('po') && (!c || c.classList.contains('on'))) return [i, 'dl-bd']; return [c ? c.querySelector('.dpp img') : null, 'dl-po']; }   // v319
if ((q = a.closest('[data-pp]'))) { c = q.querySelector('.pp-ph.wake') ? '.co' : '.bw'; i = q.querySelector('.pp-im:not(.po) img' + c); return i && i.offsetWidth > 60 ? [i, 'dl-bd'] : [q.querySelector('.pp-im img' + c), 'dl-po']; }   // out of the paper: black and white, its colours come on the way (v315)
if (c) { i = c.classList.contains('on') && !c.classList.contains('no') ? c.querySelector('.fy-w img') : null; return i ? [i, 'dl-bd'] : [c.querySelector('.fy-p'), 'dl-po']; }
if (a.closest('.wk-tx')) { q = document.querySelector('.wk-po'); return q ? [q, 'dl-po'] : [document.querySelector('.wk-pics img.on'), 'dl-bd']; }
if (a.classList.contains('hero-c')) return [document.querySelector('.hero img.on'), 'dl-bd'];   // v321: the picture at the top of a list
if (a.classList.contains('ag-p')) { q = a.querySelector('img.on'); return [q, q && q.classList.contains('po') ? 'dl-po' : 'dl-bd']; }
i = a.querySelector('.pd-p img') || a.querySelector('img:not([src*="flagcdn"])'); c = a.closest('.card'); if (!i && c) i = c.querySelector('.poster img'); return [i, 'dl-po'];
}
function seen(e) { var r = e && e.getClientRects().length ? e.getBoundingClientRect() : null; return !!r && r.width > 8 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; }
function quiet(t) { if (t) ['ready', 'finished', 'updateCallbackDone'].forEach(function (k) { if (t[k] && t[k].catch) t[k].catch(function () {}); }); }   // a move the browser gives up isn't an error
function own(v) { document.querySelectorAll('.tp-po,.tp-bd,.tp-in').forEach(function (x) { x.style.viewTransitionName = v; }); }
function clear() { if (was) was.style.viewTransitionName = ''; was = null; own(''); }
function name(p, vt) { clear(); own('none'); was = p[0]; was.style.viewTransitionName = p[1]; vt.finished.then(clear, clear); }
var PO = document.querySelector('.tp-po'), BD = document.querySelector('.tp-bd'), q = null; try { q = JSON.parse(sessionStorage.getItem('dl_pic') || 'null'); } catch (e) {}
if (PO) { [PO, BD].forEach(function (x) { var i = x && x.querySelector('img'); if (i) i.decoding = 'sync'; }); if (q && here && q[0] === here && q[2] === 'dl-po' && /^https:/.test(q[1])) PO.style.background = '#13213a url("' + q[1].replace(/["\\\n]/g, '') + '") 50% 25%/cover'; }
document.addEventListener('click', function (e) {
var a = e.target && e.target.closest ? e.target.closest('a[href]') : null, p; if (!a) return; last = { a: a, t: Date.now() };
if (of(a)) { p = pick(a); if (p[0] && p[0].src) try { sessionStorage.setItem('dl_pic', JSON.stringify([of(a), p[0].currentSrc || p[0].src, p[1]])); } catch (x) {} }
}, true);
window.addEventListener('pageswap', function (e) {
quiet(e.viewTransition);
var to = e.viewTransition && e.activation && e.activation.entry ? key(e.activation.entry.url) : ''; clear(); if (!to || !last || Date.now() - last.t > 9000 || of(last.a) !== to) return;
var p = pick(last.a); if (seen(p[0])) name(p, e.viewTransition);
});
window.addEventListener('pagereveal', function (e) {
quiet(e.viewTransition);
var n = window.navigation && navigation.activation, f = e.viewTransition && n && n.from ? key(n.from.url) : ''; clear(); if (!f || document.querySelector('.tp-po')) return;
var L = Array.prototype.slice.call(document.querySelectorAll('a[href]')); if (last && last.a.isConnected) L.unshift(last.a);   // the one that was clicked first, when the page is as it was left
for (var i = 0; i < L.length; i++) if (of(L[i]) === f) { var p = pick(L[i]); if (seen(p[0])) { name(p, e.viewTransition); return; } }
});
})();
