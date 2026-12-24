"""Check the checker in signs/check.js.

It has to find all 30 signs on the shop an AI tool made, nothing on the finished shop, and the right thing on a small page for every rule.
Most rules get two small pages: one with the sign, and an innocent one that looks a bit like it and must pass.
Name other browsers to try them too: python tests/vibe_check.py chromium webkit firefox
"""
import os
import sys
from datetime import date

from playwright.sync_api import sync_playwright

from make import HOST, ROOT, local_page

ENGINE = (ROOT / 'signs/check.js').read_text(encoding='utf8')
PHOTO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='200'%3E%3Cpath d='M0 0h300v200H0z' fill='%23a5543a'/%3E%3C/svg%3E"
GRAIN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='90' height='90'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8'/%3E%3C/filter%3E%3Crect width='90' height='90' filter='url(%23n)'/%3E%3C/svg%3E"
PAGE = '''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Notes from Kettle Lane</title>
<style>body{margin:40px;background:#f3ecdf;color:#262320;font:17px/1.5 Georgia,serif}</style></head><body><h1>Notes from the lane</h1>HERE</body></html>'''
DARK = '<style>body{background:#0b0a12;color:#eee}</style>'
TEXT = 'Most repairs are done the same day, so you can ride home on it.'


def line(d, attrs=''):
    return f'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" {attrs}><path d="{d}"/></svg>'


def solid(d, fill='currentColor'):
    return f'<svg viewBox="0 0 24 24" width="24" height="24" fill="{fill}"><path d="{d}"/></svg>'


def row(n, inner, css='', kind=''):
    return f'<div style="display:grid;grid-template-columns:repeat({n},1fr);gap:24px;margin:30px 0">' + f'<div class="{kind}" style="{css}">{inner}</div>' * n + '</div>'


def tile(colour, inner='', css='padding:20px'):
    return f'<div style="background:{colour};{css}">{inner}</div>'


ICON, TICK, NEXT = line('M4 12h16M12 4v16'), line('M20 6 9 17l-5-5'), line('M5 12h14m-7-7 7 7-7 7')
WHITE = 'background:#fff;padding:20px;'
CARD = f'<h3>Quick</h3><p>{TEXT}</p>'
SAID = '“They found the thorn, showed it to me and had me back on the road before my tea was cold.”'
SPIN = '<style>@keyframes s{to{transform:rotate(360deg)}}.w{animation:s 1s linear infinite}</style>'
MAIL = '<form><label>Email <input type="email"></label><button>Send</button></form>'
LONG = f'<p style="margin:200px 0">{TEXT}</p>' * 5


def abroad(lang, inner):
    return PAGE.replace('lang="en"', f'lang="{lang}"').replace('HERE', inner)


# sign, what the check has to say, what the page shows, the page or a piece of it
SAMPLES = [
    ('harsh-gradients', 'found', 'a headline from violet to orange', '<h2 style="font-size:60px;color:transparent;background:linear-gradient(90deg,#7c3aed,#f97316);-webkit-background-clip:text;background-clip:text">Ride on</h2>'),
    ('harsh-gradients', 'found', 'a wide band in three colours', '<section style="height:300px;background:linear-gradient(120deg,#7c3aed,#ec4899 50%,#f97316)"></section>'),
    ('harsh-gradients', 'clear', 'hazard stripes with hard edges', '<div style="height:200px;background:repeating-linear-gradient(45deg,#d22 0 20px,#fc0 20px 40px)"></div>'),
    ('harsh-gradients', 'clear', 'a checkerboard', '<div style="height:300px;background:conic-gradient(#ff3d7f 25%,#ffd60a 0 50%,#ff3d7f 0 75%,#ffd60a 0) 0 0/40px 40px"></div>'),
    ('harsh-gradients', 'clear', 'one colour shaded, and a photo that gets darker at the foot', '<div style="height:200px;background:linear-gradient(#0b5d45,#1a8a63)"></div><div style="height:300px;background:linear-gradient(transparent,#000b),#866"></div>'),
    ('lucide-icons', 'found', 'four thin round line icons', ICON * 4),
    ('lucide-icons', 'found', 'the line style on the shape instead of the svg', '<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path stroke="#333" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M4 12h16"/></svg>' * 4),
    ('lucide-icons', 'clear', 'solid icons', solid('M4 4h16v16H4z') * 4),
    ('pure-white', 'found', '#ffffff', '<style>body{background:#fff}</style>'),
    ('pure-white', 'clear', 'a white page under coloured bands', '<style>body{background:#fff}</style><section style="height:900px;margin:0 -40px;background:#0b5d45"></section>'),
    ('pure-white', 'clear', 'a dark page that leaves the colour to the browser', '<style>html{color-scheme:dark}body{background:none;color:#eee}</style>'),
    ('rainbow-colouring', 'found', 'a colour for every icon', ''.join(tile(c, line('M4 12h16', 'stroke-dasharray="1"'), 'width:48px;height:48px;color:#fff') for c in ('#e11d48', '#f59e0b', '#16a34a', '#2563eb', '#9333ea'))),
    ('rainbow-colouring', 'clear', 'status lights in a table and links to other sites', '<table><tr>' + ''.join(f'<td>{solid("M4 4h16v16H4z", c)}</td>' for c in ('#e11d48', '#f59e0b', '#16a34a')) + '</tr></table>' + ''.join(f'<a href="https://a.test/{c[1:]}" aria-label="Post">{solid("M4 4h16v16H4z", c)}</a>' for c in ('#1877f2', '#ff4500', '#25d366', '#e4405f'))),
    ('drop-shadows', 'found', 'three boxes on a soft shadow', row(3, CARD, WHITE + 'box-shadow:0 10px 30px rgba(0,0,0,.14)')),
    ('drop-shadows', 'found', 'three buttons on a coloured shadow', '<a href="/x" style="display:inline-block;padding:14px 26px;background:#4f46e5;color:#fff;box-shadow:0 8px 24px rgba(79,70,229,.3)">Read on</a>' * 3),
    ('drop-shadows', 'clear', 'a menu, a dialog and a bar that float over the page', '<div role="menu" style="width:240px;background:#fff;box-shadow:0 8px 24px #0003">Cut<br>Copy</div><dialog open style="position:static;box-shadow:0 8px 24px #0003">Delete this bike?</dialog><nav style="position:sticky;top:0;box-shadow:0 2px 12px #0003">Prices and hours</nav>'),
    ('drop-shadows', 'clear', 'hard printed shadows', row(3, '<p>Tube</p>', WHITE + 'box-shadow:7px 7px 0 #222')),
    ('drop-shadows', 'clear', 'keys on a calculator and prints on a table', row(4, '7', 'width:60px;height:60px;background:#fff;box-shadow:0 4px 10px #0004') + f'<a href="/print" style="display:inline-block;{WHITE}box-shadow:0 10px 30px #0003"><img alt="" width="200" height="140" src="{PHOTO}"><br>Kingfisher</a>' * 4),
    ('drop-shadows', 'clear', 'slides that lie on a table at an angle', row(4, 'Kingfisher, Paper Moon and the long way home', WHITE + 'transform:rotate(-2deg);box-shadow:0 10px 30px #0003')),
    ('three-cards', 'found', 'an icon, a heading and two lines, three times', row(3, ICON + CARD, WHITE)),
    ('three-cards', 'found', 'the same four times', row(4, ICON + CARD, WHITE)),
    ('three-cards', 'clear', 'three products with a picture', row(3, f'<img alt="A lamp" width="300" height="200" src="{PHOTO}"><h3>Lamp</h3><p>Clamps to any handlebar. $40</p>', WHITE)),
    ('three-cards', 'clear', 'columns at the foot of the page', '<footer>' + row(3, CARD) + '</footer>'),
    ('three-cards', 'clear', 'three dated posts', row(3, f'<h3>Rain</h3><time>3 May</time><p>{TEXT}</p>', WHITE)),
    ('emojis', 'found', 'one in a heading', '<h2>Fast 🚀</h2>'),
    ('emojis', 'found', 'one in place of an icon', '<div>🚲</div><p>Repairs in a day</p>'),
    ('emojis', 'ask', 'one in a sentence', '<p>We open again on Tuesday, see you at the counter 👋 then.</p>'),
    ('emojis', 'ask', 'a thread of comments', '<p>Nice work on the wheel 👏 thank you.</p><p>Same here 😄 see you in May.</p>'),
    ('emojis', 'clear', 'trade marks, arrows, stars and flags', '<p>Kettle™ © ® → ★ ✓ ☎</p><ul><li>🇸🇬 Singapore</li><li>🇹🇭 Thailand</li></ul>'),
    ('emojis', 'clear', 'what a program prints', '<pre>✅ 12 passed\n🎉 done</pre>'),
    ('liquid-glass', 'found', 'a frosted panel', tile('#345', '<div style="width:600px;height:240px;backdrop-filter:blur(16px);background:#fff3">Booked for Tuesday at nine</div>')),
    ('liquid-glass', 'clear', 'a bar that stays, and a round button on a picture', '<nav style="position:sticky;top:0;height:60px;margin:0 -40px;backdrop-filter:blur(12px)">Prices and hours</nav><button aria-label="Play" style="width:48px;height:48px;backdrop-filter:blur(8px)">▶</button>'),
    ('em-dashes', 'found', 'one in a sentence', '<p>We mend bicycles — and we do it while you wait.</p>'),
    ('em-dashes', 'found', 'the same on a page marked en_US', abroad('en_US', '<p>We mend bicycles — and we do it while you wait.</p>')),
    ('em-dashes', 'clear', 'hours, years, an empty cell and a name under a quote', '<p>Mon – Fri, 10:00 – 18:00</p><p>2019–2024</p><table><tr><td>—</td></tr></table><p>— Ada Lovelace</p>'),
    ('em-dashes', 'ask', 'a page in Russian', abroad('ru', '<p>Велосипед — это свобода.</p>')),
    ('default-fonts', 'found', 'Inter', '<style>body{font-family:Inter,sans-serif}</style>'),
    ('default-fonts', 'found', 'Inter under the name a build tool gives it', '<style>body{font-family:__Inter_a1b2c3,__Inter_Fallback_a1b2c3}</style>'),
    ('default-fonts', 'found', 'Geist as one word', '<style>h1{font-family:GeistSans}</style>'),
    ('default-fonts', 'found', 'Inter for every heading but the first', f'<style>h1{{font-family:Georgia}}h2{{font-family:Inter}}</style><h2>Prices and opening times</h2><p>{TEXT}</p><h2>Bring your own wheel</h2>'),
    ('default-fonts', 'clear', 'small text in Inter under headlines somebody chose', f'<style>body{{font-family:Inter}}h1,h2{{font-family:Rockwell,serif}}</style><h2>Prices</h2><p>{TEXT}</p><p>{TEXT}</p>'),
    ('default-fonts', 'clear', 'Overpass, with Inter only as a stand-in', '<style>body{font-family:Overpass,Inter}</style>'),
    ('left-stripe', 'found', 'a note with a coloured edge', tile('#fff', 'Good to know: we open at eight.', 'padding:14px;border-left:4px solid #7c3aed')),
    ('left-stripe', 'found', 'the same edge drawn before the text', '<style>.n{position:relative;padding:14px;background:#fff}.n:before{content:"";position:absolute;left:0;top:0;bottom:0;width:4px;background:#0a7}</style><div class="n">Good to know: we open at eight.</div>'),
    ('left-stripe', 'clear', 'the dark frame of a phone', tile('#fff', 'Rug. Wool, 140 by 200.', 'padding:14px;height:300px;width:200px;border-left:4px solid #14284b')),
    ('left-stripe', 'clear', 'the open page in a menu, a grey quote and a long timeline', '<nav><a aria-current="page" href="/a" style="display:block;width:200px;border-left:4px solid #7c3aed">Prices</a></nav><blockquote style="border-left:4px solid #999">Bring the wheel, not the bike.</blockquote><ol style="border-left:3px solid #0a7;height:900px"><li>1901, the shop opens</li></ol>'),
    ('fake-testimonials', 'found', 'stars and a name AI tools like', f'<p>★★★★★</p><blockquote>{SAID}</blockquote><p>Sarah Chen, Product Designer</p>'),
    ('fake-testimonials', 'ask', 'stars and no link', f'<p>★★★★★</p><blockquote>{SAID}</blockquote><p>Ann, Kettle Lane</p>'),
    ('fake-testimonials', 'ask', 'two quotes without a link', f'<blockquote>{SAID}</blockquote><p>Ann, Kettle Lane</p><hr><blockquote>{SAID}</blockquote><p>Tom, Mill Road</p>'),
    ('fake-testimonials', 'clear', 'a quote that links to where it was said', f'<blockquote>{SAID} <a href="https://a.test/review">The Lane Weekly, 3 May</a></blockquote>'),
    ('bento-grids', 'found', 'rounded boxes of mixed sizes', '<div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:16px">' + ''.join(f'<div style="{WHITE}border-radius:16px;min-height:180px;{s}">{TEXT}</div>' for s in ('grid-row:span 2', '', '', 'grid-column:span 2')) + '</div>'),
    ('bento-grids', 'clear', 'a wall of pictures', '<div style="display:grid;grid-template-columns:2fr 1fr 1fr;gap:16px">' + f'<img alt="A wheel" width="300" height="200" style="width:100%;border-radius:16px" src="{PHOTO}">' * 6 + '</div>'),
    ('terminal-window', 'found', 'three lights above some code', tile('#222', '<div style="display:flex;gap:6px">' + ''.join(f'<i style="width:12px;height:12px;border-radius:50%;background:{c}"></i>' for c in ('#ff5f57', '#febc2e', '#28c840')) + '</div><pre style="color:#eee">low-gear mend</pre>')),
    ('terminal-window', 'clear', 'dots under a slide show', '<div style="display:flex;gap:6px">' + '<button aria-label="Slide" style="width:12px;height:12px;padding:0;border:0;border-radius:50%;background:#888"></button>' * 3 + '</div>'),
    ('checkmark-bullets', 'found', 'a tick on every line', '<ul><li>✓ New tube</li><li>✓ New cable</li><li>✓ New pads</li></ul>'),
    ('checkmark-bullets', 'found', 'drawn ticks', '<ul>' + f'<li style="display:flex">{TICK} New tube</li>' * 3 + '</ul>'),
    ('checkmark-bullets', 'clear', 'what is and is not included', '<ul><li>✓ New tube</li><li>✓ New cable</li><li>✓ New pads</li><li>✗ New tyre</li></ul>'),
    ('checkmark-bullets', 'clear', 'boxes to tick', '<ul>' + '<li><label><input type="checkbox" checked> New tube</label></li>' * 3 + '</ul>'),
    ('pricing-tiers', 'found', 'three plans', row(3, '<h3>Pro</h3><p>$12 / month</p><a href="/buy">Choose</a>', WHITE)),
    ('pricing-tiers', 'clear', 'three haircuts', row(3, '<h3>Short cut</h3><p>$28</p><a href="/book">Book</a>', WHITE) + '<h2>Terms and privacy</h2><p>Pay at the till. We keep nothing.</p><label>Size <input type="range"></label>'),
    ('no-demo', 'found', 'a long page that sells something it never shows', '<p>The calm way to run a shop.</p><a href="/signup">Get started</a>' + LONG),
    ('no-demo', 'clear', 'the last step of a booking', '<nav><a href="/book">Book</a></nav><h2>Thursday at 11:40</h2><p>Bring your card.</p><h2>Terms</h2><h2>Privacy</h2>'),
    ('no-demo', 'clear', 'an article', f'<p>{TEXT}</p><a href="/next">Next article</a>'),
    ('no-demo', 'clear', 'a form to register to vote', '<p>It takes about five minutes.</p><a href="/start">Register to vote</a><h2>Terms</h2><h2>Privacy</h2>' + LONG),
    ('no-demo', 'clear', 'something to try', '<a href="/signup">Get started</a><label>Size <input type="range"></label><h2>Terms</h2><h2>Privacy</h2>' + LONG),
    ('no-demo', 'clear', 'a blog with a newsletter', MAIL.replace('Send', 'Subscribe') + '<a href="/privacy">Privacy</a>' + LONG),
    ('soft-corners', 'found', 'sixteen pixels on everything', row(6, '<p>New tube</p>', WHITE + 'border-radius:16px;min-height:90px')),
    ('soft-corners', 'clear', 'square boxes and round buttons', row(6, '<p>New tube</p>', WHITE + 'min-height:90px') + '<button style="width:200px;height:50px;border-radius:99px">Send</button>' * 6),
    ('purple-and-black', 'found', 'violet on near black', DARK + '<h2 style="color:#a78bfa">Ship it</h2><h2 style="color:#a78bfa">Again</h2>' + tile('#7c3aed', 'Go')),
    ('purple-and-black', 'ask', 'violet on white', '<h2 style="color:#6d28d9">Ship it</h2><h2 style="color:#6d28d9">Again</h2>' + tile('#7c3aed', '<span style="color:#fff">Go</span>')),
    ('purple-and-black', 'clear', 'orange on near black', DARK + '<h2 style="color:#ff8a3c">Night bus</h2><h2 style="color:#ff8a3c">Again</h2>' + tile('#ff8a3c', '<span style="color:#000">Go</span>')),
    ('no-skeletons', 'found', 'a spinner', SPIN + '<div class="w" style="width:32px;height:32px;border:3px solid #ccc;border-top-color:#333;border-radius:50%"></div>'),
    ('no-skeletons', 'found', 'the word on its own', '<p>Loading...</p>'),
    ('no-skeletons', 'clear', 'a wheel that turns and a loading dock', SPIN + '<svg class="w" width="100" height="100" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg><p>Loading dock</p>'),
    ('radial-orbs', 'found', 'a blurred ball', '<div style="width:300px;height:300px;border-radius:50%;background:#7c3aed;filter:blur(80px)"></div>'),
    ('radial-orbs', 'found', 'a glow in the background', '<section style="height:500px;background:radial-gradient(circle at 20% 20%,rgba(124,58,237,.4),rgba(124,58,237,0) 50%)"></section>'),
    ('radial-orbs', 'clear', 'a grey shade in the corners', '<section style="height:500px;background:radial-gradient(transparent,#0006)"></section>'),
    ('radial-orbs', 'clear', 'a flat disc on a record sleeve', '<section style="height:500px;background:radial-gradient(circle at 70% 70%,#f58f55 0 14%,transparent 14.5%)"></section>'),
    ('dot-grids', 'found', 'dots', '<section style="height:400px;background:radial-gradient(#999 1px,transparent 1px) 0 0/24px 24px"></section>'),
    ('dot-grids', 'found', 'thin crossed lines', '<section style="height:400px;background:linear-gradient(#ccc 1px,transparent 1px) 0 0/40px 40px,linear-gradient(90deg,#ccc 1px,transparent 1px) 0 0/40px 40px"></section>'),
    ('dot-grids', 'clear', 'a plaster with small holes', '<div style="width:500px;height:120px;background:radial-gradient(#b5683f 1px,transparent 1.5px) 0 0/10px 10px,#eaa47c">Thursday at 11:40</div>'),
    ('dot-grids', 'clear', 'paper grain, ruled paper and a striped edge', f'<section style="height:300px;background:url(&quot;{GRAIN}&quot;)  0 0/90px 90px"></section><section style="height:300px;background:linear-gradient(#ccc 1px,transparent 1px) 0 0/32px 32px"></section><div style="height:12px;background:repeating-linear-gradient(90deg,#c33 0 20px,#fff 20px 40px)"></div>'),
    ('sparkle-icons', 'found', 'the sparkle emoji', '<button>✨ Improve</button>'),
    ('sparkle-icons', 'found', 'a drawn star with four points', solid('M12 2l2 8 8 2-8 2-2 8-2-8-8-2 8-2z')),
    ('sparkle-icons', 'clear', 'a star with five points, a plus and a diamond', solid('M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.600 5.700 21.500l1.700-7.200L2 9.600 9 9z') + solid('M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z') + solid('M12 2l10 10-10 10L2 12z')),
    ('animated-arrows', 'found', 'an arrow that nudges', '<style>.go:hover .a{transform:translateX(4px)}</style><a class="go" href="/x">Next <span class="a">→</span></a>'),
    ('animated-arrows', 'found', 'the same in a nested rule', '<style>.go{color:#a30;&:hover{.a{translate:4px}}}</style><a class="go" href="/x">Next <span class="a">→</span></a>'),
    ('animated-arrows', 'found', 'the same from Tailwind', r'<style>@media(hover:hover){.group:hover .group-hover\:translate-x-1{--tw-translate-x:4px;translate:var(--tw-translate-x) 0}}</style><a class="group" href="/x">Next <span class="group-hover:translate-x-1">→</span></a>'),
    ('animated-arrows', 'clear', 'a chevron that turns when a list opens', '<style>details[open] svg{transform:rotate(180deg)}</style><details open><summary>Which tube do I need? ' + line('m6 9 6 6 6-6') + f'</summary><p>{TEXT}</p></details>'),
    ('no-terms', 'found', 'a shop without terms', '<a href="/buy">Buy the pump</a>'),
    ('no-terms', 'found', 'a terms link that goes nowhere', '<a href="/buy">Buy the pump</a><footer><a href="#">Terms</a></footer>'),
    ('no-terms', 'found', 'a subscription with a price', '<section><h2>The Lane Weekly</h2><p>$6 a month</p><button>Subscribe</button></section>'),
    ('no-terms', 'clear', 'terms further down the page', f'<a href="/buy">Buy the pump</a><label>Size <input type="range"></label><h2>Our terms</h2><p>{TEXT}</p><h2>What we keep</h2><p>Your order.</p>'),
    ('no-terms', 'clear', 'terms that wait behind a tab', f'<a href="/buy">Buy the pump</a><button>Our terms</button><section hidden><h2>Our terms</h2><p>{TEXT}</p><h2>Privacy</h2><p>{TEXT}</p></section>'),
    ('no-terms', 'clear', 'a button to somebody else’s shop, and a phone number', '<a href="https://shop.test/pump">Buy it at the shop</a> <a href="tel:+6561234567">Call to book</a>'),
    ('no-terms', 'clear', 'a line in a log', '<button>218 POST /checkout 504 after 1840 ms</button>'),
    ('no-terms', 'clear', 'words that only look like selling', ''.join(f'<a href="/{n}">{w}</a> ' for n, w in enumerate(('Book club', 'Order by date', 'Order history', 'Join our team', 'Try it yourself')))),
    ('no-privacy', 'found', 'a form that asks for an address', MAIL),
    ('no-privacy', 'found', 'a feature with privacy in its name', MAIL + '<h3>Payload privacy</h3>'),
    ('no-privacy', 'found', 'a page to make an account', MAIL.replace('Send', 'Create account').replace('<button>', '<label>Password <input type="password"></label><button>')),
    ('no-privacy', 'ask', 'a language the check does not know', abroad('hu', MAIL)),
    ('no-privacy', 'clear', 'a link beside the field', MAIL + '<a href="/privacy">What we do with it</a>'),
    ('no-privacy', 'clear', 'a page to sign in', '<form><label>Email <input type="email"></label><label>Password <input type="password"></label><button>Sign in</button></form><a href="/new">Sign up</a>'),
    ('no-privacy', 'clear', 'a page in Thai', abroad('th', MAIL + '<a href="/p">นโยบายความเป็นส่วนตัว</a>')),
    ('hover-animations', 'found', 'three boxes that rise', '<style>.c:hover{transform:translateY(-4px)}</style>' + row(3, CARD, WHITE, 'c')),
    ('hover-animations', 'found', 'the same from Tailwind', r'<style>.hover\:scale-105{&:hover{@media(hover:hover){--tw-scale-x:105%;scale:var(--tw-scale-x)}}}</style>' + row(3, CARD, WHITE, 'hover:scale-105')),
    ('hover-animations', 'clear', 'a link that changes colour', '<style>a:hover{color:#a30;background:#fff}</style><a href="/x" style="display:block;padding:40px">Prices</a>'),
    ('neon-colours', 'found', 'a button that glows on black', DARK + '<a href="/x" style="background:#0af;color:#000;padding:12px 30px;box-shadow:0 0 30px #0af9">Open</a>'),
    ('neon-colours', 'found', 'full-strength cyan on black', DARK + '<h2 style="color:#0ff">Night bus</h2>' * 3),
    ('neon-colours', 'clear', 'gains in a table, and yellow on black', DARK + '<table><tr>' + '<td style="color:#2d7">+2.1%</td>' * 4 + '</tr></table>' + '<h2 style="color:#ffd400">Night bus</h2>' * 3),
    ('neon-colours', 'found', 'the same glow in newer colour names', '<style>body{background:oklch(.15 .01 280);color:oklch(.95 0 0)}</style><a href="/x" style="background:oklch(.75 .16 230);color:#000;padding:12px 30px;box-shadow:0 0 30px oklch(.75 .16 230 / .6)">Open</a>'),
    ('basic-pastels', 'found', 'a pale tint for each box', '<div style="display:flex;gap:20px">' + ''.join(tile(c, TEXT) for c in ('#fce7f3', '#d1fae5', '#e0f2fe')) + '</div>'),
    ('basic-pastels', 'clear', 'pale bands across the page', ''.join(tile(c, TEXT, 'margin:0 -40px;padding:40px') for c in ('#fce7f3', '#d1fae5', '#e0f2fe'))),
    ('basic-pastels', 'clear', 'colour swatches and a calendar', '<div style="display:flex;gap:20px">' + ''.join(tile(c, c, 'width:90px;height:90px') for c in ('#fce7f3', '#d1fae5', '#e0f2fe')) + '</div><table><tr>' + ''.join(f'<td style="background:{c};width:200px;height:90px">Wheel building with Ann</td>' for c in ('#fce7f3', '#d1fae5', '#e0f2fe')) + '</tr></table>'),
]

SAYS_IT = ['It’s not just a shop. It’s a way of life.', 'This isn’t a bank. It’s a better way to pay.', 'It’s not a tool, it’s a movement.', 'We’re not about speed, we’re about calm.',
           'Not just fast, but beautiful', 'No forms. No waiting. Just rides.', 'No more spreadsheets, no more screenshots. Just one list.', 'Stop guessing. Start riding.', 'You don’t need another app. You need a mechanic.']
PLAIN = ['We are not open on Monday. We are open on Tuesday.', 'The shop isn’t open yet. It’s opening in May.', 'They are not about to move. They are staying.', 'Stop at the red light. Start again when it is green.',
         'You don’t need a ticket on Sunday. You need one on Monday.', 'Not only the brakes but also the gears were worn, so the bike stayed until Friday.', 'This price does not include the tyre, only the work.', 'No dogs, please.']

# fault, is it there, what the page shows, the page or a piece of it
FAULTS = [
    ('sideways', True, 'a strip that is too wide', '<div style="width:1700px;height:20px;background:#333"></div>'),
    ('sideways', False, 'a wide table that scrolls by itself', '<div style="overflow-x:auto"><div style="width:1700px;height:20px;background:#333"></div></div>'),
    ('sideways', False, 'a decoration that is cut at the edge', '<style>body{overflow-x:hidden}</style><div style="width:1700px;height:20px;background:#333"></div>'),
    ('overlap', True, 'a line of text pulled up into the heading', '<h2 style="margin:0">Prices and opening hours</h2><p style="margin-top:-34px">Open from nine until six on weekdays</p>'),
    ('overlap', False, 'a tight headline right above a line of text', '<h2 style="font-size:70px;line-height:.8;margin:0">Prices and<br>opening hours</h2><p style="margin:0">Open from nine until six on weekdays</p>'),
    ('overlap', False, 'a card on top of another card, and small words on huge ones', '<div style="position:relative;height:300px">' + ''.join(f'<p style="position:absolute;left:{n}px;top:{n}px;width:300px;background:#fff">Rug. Wool, 140 by 200.</p>' for n in (0, 6)) + '</div><div style="position:relative"><b style="font-size:200px">Rug</b><span style="position:absolute;left:20px;top:140px">Wool, 140 by 200</span></div>'),
    ('overlap', False, 'the back of a card, a bar that stays and a stamp at an angle', '<div style="position:relative">' + '<p style="position:absolute;top:0;backface-visibility:hidden">Which tyre is it?</p>' * 2 + '</div><p style="position:fixed;top:44px">Open until six</p><p style="position:absolute;top:60px;transform:rotate(-12deg)">Sold out</p>'),
    ('cut-off', True, 'a headline that runs off a page with hidden edges', '<style>body{overflow-x:hidden}</style><h2 style="font-size:60px;white-space:nowrap;width:min-content;margin-left:calc(100vw - 340px)">Bicycles repaired</h2>'),
    ('cut-off', True, 'a price that does not fit its box', '<div style="overflow:hidden;width:max-content"><p style="margin-right:-20px">Twelve dollars and fifty cents</p></div>'),
    ('cut-off', False, 'three dots, a strip that scrolls and a ticker', f'<p style="width:200px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">{TEXT}</p><div style="width:300px;overflow-x:auto;white-space:nowrap">{TEXT}</div><div style="width:400px;overflow:hidden;white-space:nowrap">{TEXT * 3}</div>'),
    ('lonely-word', True, 'a headline that ends in one short word', '<h2 style="font-size:40px;width:min-content"><span style="white-space:nowrap">Flat tyres are fixed by</span> six</h2>'),
    ('lonely-word', False, 'the same break, typed by hand', '<h2 style="font-size:40px">Flat tyres are fixed by<br>six</h2>'),
    ('lonely-word', True, 'the same with the full stop in another colour', '<h2 style="font-size:40px;width:min-content"><span style="white-space:nowrap">Flat tyres are fixed by</span> six<i>.</i></h2>'),
    ('lonely-word', False, 'two short words at the end', '<h2 style="font-size:40px;width:min-content"><span style="white-space:nowrap">Flat tyres are fixed</span> <span style="white-space:nowrap">by six</span></h2>'),
    ('split-number', True, 'a distance on two lines', '<p style="width:min-content">Ride 12 km</p>'),
    ('split-number', False, 'the same distance held together', '<p style="width:min-content">Ride 12&nbsp;km</p>'),
    ('contrast', True, 'text that is faded by its box', f'<div style="opacity:.4"><p>{TEXT}</p></div>'),
    ('contrast', False, 'a button that is switched off, and a row of dots', '<button disabled style="color:#aaa">Send</button><p style="color:#ddd">· · ·</p>'),
    ('contrast', False, 'words on a photo, and words on a slider behind them', f'<div style="position:relative;height:300px"><img alt="A lane" src="{PHOTO}" style="position:absolute;inset:0;width:100%;height:100%"><p style="position:relative;color:#fff">Kettle Lane at night</p></div><div style="position:relative;width:200px;height:50px"><i style="position:absolute;inset:0;background:#14284b"></i><b style="position:relative;color:#fff">Day</b></div>'),
    ('contrast', False, 'light words on a page that asks for a dark scheme', '<style>html{color-scheme:dark}body{background:none;color:#eee}</style>'),
    ('dead-links', True, 'links to nowhere', '<a href="/">Low Gear</a> <a href="#">Blog</a> <a href="#nothing">Team</a>'),
    ('dead-links', False, 'the logo, a real place and back to top', '<a href="#">Low Gear</a> <a href="#prices">Prices</a><h2 id="prices">Prices</h2><a href="#">Back to top</a>'),
    ('dead-links', False, 'the open page in a menu, and an old kind of anchor', '<a aria-current="page">Prices</a> <a name="old">Old prices</a>'),
    ('placeholder', True, 'a note to self', '<p>TODO: ask for the real opening hours</p>'),
    ('placeholder', False, 'a page about lists', '<p>A todo list on paper still works.</p>'),
    ('hidden', True, 'a section that waits for a script', f'<section style="opacity:0;height:400px"><h2>Prices</h2><p>{TEXT}</p></section>'),
    ('hidden', False, 'a closed menu', f'<div style="position:absolute;opacity:0;width:600px;height:400px">{TEXT}</div>'),
    ('hidden', False, 'a slide under the one on show', '<div style="display:grid">' + ''.join(f'<section style="grid-area:1/1;height:400px;opacity:{o}"><h2>Prices</h2><p>{TEXT}</p></section>' for o in (1, 0)) + '</div>'),
    ('year', True, 'an old year', '<footer>© 2019 Low Gear</footer>'),
    ('year', False, 'a range that ends this year', f'<footer>© 2019 to {date.today().year} Low Gear</footer>'),
    ('labels', True, 'a field with only a placeholder', '<input placeholder="Your name">'),
    ('labels', False, 'a field inside its label', '<label>Your name <input></label>'),
    ('sizes', True, 'a picture with no width and height', '<img alt="The shop" src="/signs/shop/cover.jpg">'),
    ('sizes', False, 'the same picture with both', '<img alt="The shop" width="1200" height="630" src="/signs/shop/cover.jpg">'),
    ('names', True, 'a button with only a drawing', f'<button>{ICON}</button>'),
    ('names', False, 'the same button with a name', f'<button aria-label="Close">{ICON}</button>'),
    ('head', True, 'a page without a description', ''),
    ('zoom', True, 'pinching switched off', PAGE.replace('initial-scale=1', 'initial-scale=1,user-scalable=no')),
    ('alt', True, 'a picture nobody describes', f'<img width="300" height="200" src="{PHOTO}">'),
    ('alt', False, 'a decoration', f'<img alt="" width="300" height="200" src="{PHOTO}">'),
    ('broken-pictures', True, 'a picture that is not there', '<img alt="A wheel" width="300" height="200" src="/signs/shop/nothing.jpg">'),
    ('blank', True, 'an app whose script never came', '<!doctype html><html lang="en"><title>Notes</title><body><div id="root"></div></body></html>'),
    ('blank', True, 'a page that hides itself until a script runs', PAGE.replace('<h1>', '<style>body{opacity:0}</style><h1>')),
    ('blank', False, 'a page that is one big picture', f'<!doctype html><html lang="en"><title>Notes</title><body><img alt="A wheel" width="900" height="600" src="{PHOTO}"></body></html>'),
    ('blank', False, 'a page with one line on it', PAGE),
    ('headings', True, 'two main headings', '<h1>Prices</h1>'),
    ('headings', True, 'no main heading at all', PAGE.replace('<h1>Notes from the lane</h1>', '<h2>Notes from the lane</h2>')),
    ('headings', False, 'a main heading only screen readers get', PAGE.replace('<h1>', '<h1 style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)">')),
    ('headings', False, 'a main heading in a view that opens later', PAGE.replace('<h1>', '<h1 hidden>')),
    ('heading-order', True, 'a small heading right below the main one', '<h4>Prices</h4>'),
    ('heading-order', False, 'one step at a time, and back up', '<h2>Prices</h2><h3>Tyres</h3><h2>Hours</h2>'),
    ('small-text', True, 'a paragraph at 12 px', f'<p style="font-size:12px">{TEXT}</p>'),
    ('small-text', False, 'the line under a photo', f'<figure><figcaption style="font-size:12px">{TEXT}</figcaption></figure>'),
    ('claims', True, 'a round number', '<p>Loved by 10,000+ happy customers</p>'),
    ('claims', True, 'the best of all', '<p>The #1 app for cyclists</p>'),
    ('claims', False, 'a count and an address', '<p>We mended 1,204 bicycles last year, all of them at Unit #1.</p>'),
    ('slogans', True, 'two of them', '<p>Seamless booking. Effortless repairs.</p>'),
    ('slogans', False, 'socks', '<p>Seamless socks</p><p>Seamless gloves</p>'),
    ('centred', True, 'nine paragraphs in the middle', '<div style="text-align:center">' + f'<p>{TEXT}</p>' * 9 + '</div>'),
    ('pill', True, 'a pill above the headline', PAGE.replace('<h1>', '<span style="border-radius:99px;background:#fff;padding:4px 14px">New: open on Sunday</span><h1>')),
    ('kickers', True, 'capitals above every heading', '<p style="font-size:12px;letter-spacing:2px;text-transform:uppercase">Prices</p><h2>What it costs</h2>' * 3),
]

# A page people make every day, with a menu, hours, dated news, a photo, prices, a form and small print. Nothing on it is a sign or a fault.
ORDINARY = f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Mill Road Library, Wensley</title>
<meta name="description" content="Opening hours, new books and room hire."><meta property="og:image" content="/reading-room.jpg"><link rel="icon" href="data:,">
<style>body{{margin:0;background:#fbf7ec;color:#1f2a24;font:17px/1.6 Georgia,serif}}header,main,footer{{max-width:1040px;margin:auto;padding:24px}}nav a{{display:inline-block;padding:10px 14px 10px 0;color:#7a2e1d}}
.news{{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:28px}}.news article{{border-top:2px solid #1f2a24}}td,th{{text-align:left;padding:8px 20px 8px 0;border-bottom:1px solid #cbbfa5}}
input,textarea,button{{display:block;font:inherit;padding:10px;border:1px solid #1f2a24;background:#fff;min-height:44px;margin:4px 0 16px;width:100%;max-width:420px;box-sizing:border-box}}button{{background:#7a2e1d;color:#fff;width:auto}}
a:hover{{background:#f0dfb8}}footer{{border-top:2px solid #1f2a24;font-size:15px}}footer a{{display:inline-block;padding:10px 0;color:inherit}}</style></head><body>
<header><nav><a href="/">Mill Road Library</a><a href="#hours">Hours</a><a href="#news">News</a><a href="#room">Hire the room</a></nav></header>
<main><h1>Come in, it is warm and the kettle is on</h1><p>We are not open on Sunday. On every other day there is somebody at the desk who can help you find a book, print a form or call the council.</p>
<img alt="The reading room with its long table" width="900" height="420" style="width:100%;height:auto" src="{PHOTO}">
<h2 id="hours">Hours</h2><table><tr><th>Mon – Fri</th><td>9:00 – 18:00</td></tr><tr><th>Saturday</th><td>10:00 – 16:00</td></tr><tr><th>Sunday</th><td>—</td></tr></table>
<h2 id="news">News</h2><div class="news">''' + ''.join(f'<article><h3>{a}</h3><time>{b}</time><p>{c}</p></article>' for a, b, c in (
    ('The lift works again', '12 May', 'It took the engineer two visits and one new cable. Thank you for your patience on the stairs.'),
    ('Repair café', '3 May', 'Bring a lamp, a toaster or a jumper with a hole. Ann and Tom fix what they can until four.'),
    ('Forty new crime novels', '27 April', 'They are on the table by the window. Take one home for three weeks.'))) + '''</div>
<h2>What people wrote in the visitors’ book</h2><blockquote>“My son read his first whole book here on a wet Tuesday, under the big table.”</blockquote>
<h2 id="room">Hire the room</h2><ul><li>Clubs from the village, free</li><li>Birthday parties, £20 for an afternoon</li><li>Companies, £60 for a day</li></ul>
<form><label>Your email <input type="email" autocomplete="email"></label><label>What it is for <textarea></textarea></label><button>Ask for a date</button></form><p>We only use your address to answer you. <a href="/privacy">Privacy</a> and <a href="/room-rules">room rules</a>.</p></main>
<footer>Mill Road 4, Wensley. <a href="tel:+441969000000">Call the desk</a></footer></body></html>'''

LOOK = '''()=>{const r=vibeCheck(document);return {found:r.signs.filter(s=>s.state==='found').map(s=>s.id),ask:r.signs.filter(s=>s.state==='ask').map(s=>s.id),faults:r.faults.map(f=>f.id),why:Object.fromEntries([...r.signs,...r.faults].map(s=>[s.id,s.why]))}}'''
# Slow scrolling first, for pages that show things only when somebody gets there.
READ = '''async()=>{const h=document.documentElement;for(let y=0;y<h.scrollHeight;y+=innerHeight*.6){scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,60))}scrollTo({top:0,behavior:'instant'});await document.fonts.ready}'''


def sizes(browser, *widths):
    """Firefox has no phone mode in Playwright, so it only gets the wide sizes."""
    return [w for w in widths if w > 500 or browser.browser_type.name != 'firefox']


def small(page, html):
    page.set_content(html if html.startswith('<!doctype') else PAGE.replace('HERE', html))
    page.evaluate('Promise.all([...document.images].map(i=>i.decode().catch(()=>0)))')
    page.evaluate(ENGINE)
    return page.evaluate(LOOK)


def check_shops(browser):
    """All 30 on the shop an AI tool made. Nothing at all on the finished one, with and without movement."""
    for width in sizes(browser, 1440, 390):
        page, errors = local_page(browser, width)
        page.goto(HOST + 'signs/shop/vibe.html')
        page.evaluate(READ)
        page.evaluate(ENGINE)
        got = page.evaluate(LOOK)
        missing = [n for n in page.evaluate('vibeCheck.names.map(n=>n[0])') if n not in got['found']]
        # On a phone the cards and the plans stand below each other, so nothing is three in a row.
        assert missing == ([] if width > 500 else ['three-cards', 'pricing-tiers']), (width, missing)
        assert not errors, errors
        page.context.close()
        print(len(got['found']), 'of 30 signs found on the AI shop at', width)
    for width in sizes(browser, 1440, 768, 390, 320):
        page, errors = local_page(browser, width)
        for motion in ('reduce', 'no-preference'):
            page.emulate_media(reduced_motion=motion)
            page.goto(HOST + 'signs/shop/')
            page.evaluate(READ)
            page.evaluate(ENGINE)
            got = page.evaluate(LOOK)
            named = got['found'] + got['ask'] + got['faults']
            assert not named, (width, motion, {n: got['why'][n] for n in named})
        assert not errors, errors
        page.context.close()
    print('nothing found, asked or wrong on the finished shop at', *sizes(browser, 1440, 768, 390, 320))


def check_samples(browser):
    page, _ = local_page(browser, 1280)
    page.goto(HOST + 'signs/shop/vibe.html')
    wrong = []
    for sign, want, name, html in SAMPLES:
        got = small(page, html)
        state = 'found' if sign in got['found'] else 'ask' if sign in got['ask'] else 'clear'
        # An innocent page is accused of nothing at all.
        if state != want or want == 'clear' and got['found']:
            wrong.append((sign, name, 'wanted ' + want, 'got ' + state, {n: got['why'][n] for n in got['found'] if want == 'clear'}))
    for text in SAYS_IT + PLAIN:
        if ('not-x-its-y' in small(page, f'<p>{text}</p>')['found']) != (text in SAYS_IT):
            wrong.append(('not-x-its-y', text))
    for fault, want, name, html in FAULTS:
        got = small(page, html)
        if (fault in got['faults']) != want:
            wrong.append((fault, name, 'wanted ' + str(want)))
    page.emulate_media(reduced_motion='reduce')
    if 'motion' not in small(page, SPIN + '<p class="w">Kettle Lane</p>')['faults']:
        wrong.append(('motion', 'something that never stops', 'wanted True'))
    page.set_viewport_size({'width': 390, 'height': 860})
    if 'targets' not in small(page, '<a href="/" style="display:block;height:20px">Prices</a>')['faults']:
        wrong.append(('targets', 'a low button on a phone', 'wanted True'))
    if 'targets' in small(page, '<style>.c{position:relative;padding:40px 20px;background:#fff}.c a:after{content:"";position:absolute;inset:0}</style><div class="c"><a href="/">Prices</a></div>')['faults']:
        wrong.append(('targets', 'a link stretched over its card', 'wanted False'))
    # A sign kept on purpose stays in the report and out of the count. Everything else on the page still counts.
    small(page, '<style>body{font-family:Inter,sans-serif}</style><h2>Fast 🚀</h2>')
    page.evaluate("document.documentElement.dataset.vibeKeep='default-fonts, three-cards'")
    kept = page.evaluate("()=>{const r=vibeCheck(document);return [r.signs.filter(s=>s.state==='kept').map(s=>s.id),r.signs.filter(s=>s.state==='found').map(s=>s.id),r.found]}")
    if kept != [['default-fonts'], ['emojis'], 1]:
        wrong.append(('default-fonts', 'kept on purpose', kept))
    for width in sizes(browser, 1280, 390):
        page.set_viewport_size({'width': width, 'height': 860})
        got = small(page, ORDINARY)
        wrong += [('an ordinary page', width, n, got['why'][n]) for n in got['found'] + got['ask'] + got['faults']]
    assert not wrong, '\n'.join(map(str, wrong))
    page.context.close()
    print(len(SAMPLES) + len(SAYS_IT + PLAIN) + len(FAULTS) + 5, 'small pages read right')


def check_places(browser):
    """Pages inside other pages, parts that hide their insides, and files on a disk."""
    page, _ = local_page(browser, 1280)
    page.goto(HOST + 'signs/shop/vibe.html')
    page.set_content('<!doctype html><title>Two shops</title><iframe src="/signs/shop/vibe.html" style="width:1200px;height:700px"></iframe><iframe id="gone" hidden></iframe>')
    page.evaluate(ENGINE)
    page.wait_for_function("document.querySelector('iframe').contentDocument?.querySelector('footer')")
    page.wait_for_function("document.querySelector('iframe').contentDocument.readyState==='complete'")
    inside = page.evaluate("()=>{const r=vibeCheck(document.querySelector('iframe').contentDocument);return [r.found,r.width]}")
    assert inside[0] >= 29, inside
    refused = page.evaluate("()=>{try{vibeCheck(document.querySelector('#gone').contentDocument);return ''}catch(e){return e.message}}")
    assert 'no size' in refused, refused

    page.set_content(PAGE.replace('HERE', '<low-card></low-card>'))
    page.evaluate("""()=>{const r=document.querySelector('low-card').attachShadow({mode:'open'})
        r.innerHTML='<style>.b:hover{transform:scale(1.1)}</style><h2>Fast 🚀</h2><div class="b" style="width:300px;height:200px">Ride — now</div>'}""")
    page.evaluate(ENGINE)
    got = page.evaluate(LOOK)
    assert {'emojis', 'em-dashes', 'hover-animations'} <= set(got['found']), got['found']
    page.context.close()

    # A file somebody saved. Browsers do not let a page read its linked style sheets there, so those are listed.
    page = browser.new_page(viewport={'width': 1280, 'height': 860})
    page.goto((ROOT / 'signs/shop/vibe.html').as_uri())
    page.evaluate(READ)
    page.evaluate(ENGINE)
    assert page.evaluate('vibeCheck().found') == 30
    page.close()
    print('frames, shadow roots and saved files are read too')


def check_marks(browser):
    """The numbers appear, never cover each other, say which sign was pressed and go away again. Reading a page changes nothing on it."""
    for width in sizes(browser, 1440, 390):
        page, errors = local_page(browser, width)
        page.goto(HOST + 'signs/shop/vibe.html')
        page.evaluate(READ)
        page.evaluate(ENGINE)
        changed = page.evaluate("""async()=>{
            const seen=[],watch=new MutationObserver(m=>seen.push(...m.map(x=>x.type+' '+x.target.nodeName))),html=document.documentElement.outerHTML,at=scrollY
            watch.observe(document,{subtree:true,childList:true,attributes:true,characterData:true})
            window.report=vibeCheck(document);await new Promise(r=>setTimeout(r,80));watch.disconnect()
            return [...seen,...(html===document.documentElement.outerHTML?[]:['html']),...(at===scrollY?[]:['scroll'])]}""")
        assert not changed, changed
        page.evaluate('vibeCheck.mark(document,report)')
        tags = page.evaluate("""()=>[...document.querySelector('vibe-marks').shadowRoot.querySelectorAll('b')].map(e=>{const b=e.getBoundingClientRect();return [b.x,b.y+scrollY,b.width,b.height]})""")
        named = page.evaluate("report.signs.filter(s=>s.state!=='clear'&&s.where.length).length")
        assert len(tags) == named, (len(tags), named)
        for n, (x, y, w, h) in enumerate(tags):
            assert x >= 0 and y >= 0 and x + w <= width, (width, n, x, y)
            hit = [m for m, (a, b, *_) in enumerate(tags) if m > n and abs(a - x) < 30 and abs(b - y) < 30]
            assert not hit, (width, 'numbers on top of each other', n, hit)
        assert page.evaluate("document.documentElement.scrollWidth") <= width
        # The page under the numbers reads the same as before.
        assert page.evaluate("vibeCheck(document).found===report.found")
        page.evaluate("document.addEventListener('vibe-sign',e=>window.pressed=e.detail)")
        page.evaluate("document.querySelector('vibe-marks').shadowRoot.querySelectorAll('button')[4].click()")
        assert page.evaluate('pressed') == page.evaluate("report.signs.filter(s=>s.state!=='clear'&&s.where.length)[4].id")
        page.evaluate('vibeCheck.mark(document,report)')
        assert page.evaluate("document.querySelectorAll('vibe-marks').length") == 1
        page.evaluate('vibeCheck.mark(document,null)')
        assert page.evaluate("document.querySelectorAll('vibe-marks').length") == 0
        assert not errors, errors
        page.context.close()
    print('the numbers draw, answer and clear, and the page stays as it was')


if __name__ == '__main__':
    with sync_playwright() as p:
        for name in sys.argv[1:] or ['chromium']:
            options = {}
            if name == 'chromium':
                options = {'executable_path': os.environ['CHROMIUM_PATH'], 'args': ['--no-sandbox']} if os.getenv('CHROMIUM_PATH') else {'channel': 'chrome'}
            browser = getattr(p, name).launch(**options)
            print('--', name)
            for check in (check_shops, check_samples, check_places, check_marks):
                check(browser)
            browser.close()
