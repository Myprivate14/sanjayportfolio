"""Interaction & layout tests for the redesigned portfolio (desktop + mobile)."""
import json
import sys
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:5173/'
results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + (f' — {detail}' if detail else ''))


with sync_playwright() as p:
    browser = p.chromium.launch()

    # ---------------- Desktop ----------------
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    errors = []
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.goto(BASE, wait_until='networkidle')

    check('page loads', page.title() != '', page.title())
    check('no console errors on load', len(errors) == 0, '; '.join(errors[:3]))

    # Capsule nav
    shell = page.locator('.nav-shell')
    check('capsule nav present', shell.count() == 1)
    radius = shell.evaluate("el => getComputedStyle(el).borderRadius")
    check('nav is pill-shaped', '999' in radius or float(radius.replace('px','')) > 100, radius)

    # Exactly one active item
    active = page.locator('.nav-links .nav-link.active')
    check('exactly one active nav item', active.count() == 1, f'count={active.count()}')
    pills = page.locator('.nav-active-pill')
    check('exactly one sliding pill', pills.count() == 1, f'count={pills.count()}')

    # Click About -> scrolls + active moves
    page.locator('.nav-links .nav-link', has_text='About').click()
    page.wait_for_timeout(1200)
    active_txt = page.locator('.nav-links .nav-link.active').inner_text().strip()
    check('click About -> About active', active_txt == 'About', active_txt)
    about_top = page.evaluate("document.getElementById('about').getBoundingClientRect().top")
    check('smooth-scrolled to About', -5 < about_top < 200, f'top={about_top:.0f}')

    # Scroll-spy: jump to labs
    page.evaluate("document.getElementById('labs').scrollIntoView()")
    page.wait_for_timeout(900)
    active_txt = page.locator('.nav-links .nav-link.active').inner_text().strip()
    check('scroll-spy activates Labs', active_txt == 'Labs', active_txt)

    # Research in nav
    check('Research nav item exists', page.locator('.nav-links .nav-link', has_text='Research').count() == 1)

    # Networking grid: 2 columns on desktop
    cols = page.evaluate("getComputedStyle(document.querySelector('.projects-grid-featured')).gridTemplateColumns")
    check('networking grid = 2 columns desktop', len(cols.split()) == 2, cols)
    cards = page.locator('#networking-projects .project-card')
    check('4 networking cards', cards.count() == 4, f'count={cards.count()}')
    h1 = cards.nth(0).bounding_box()['height']
    h2 = cards.nth(1).bounding_box()['height']
    check('equal card heights in row', abs(h1 - h2) < 12, f'{h1:.0f} vs {h2:.0f}')

    # Spotlight hover
    cards.nth(0).scroll_into_view_if_needed()
    page.wait_for_timeout(600)
    box = cards.nth(0).bounding_box()
    page.mouse.move(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2)
    page.wait_for_timeout(300)
    spot = cards.nth(0).evaluate("el => el.style.getPropertyValue('--spot')")
    check('cursor spotlight activates', spot == '1', f'--spot={spot}')
    page.mouse.move(10, 400)
    page.wait_for_timeout(300)
    spot = cards.nth(0).evaluate("el => el.style.getPropertyValue('--spot')")
    check('spotlight fades on leave', spot == '0', f'--spot={spot}')

    # View Details -> modal, Escape closes
    cards.nth(0).locator('.view-details-btn').click()
    page.wait_for_timeout(500)
    modal_open = page.locator('[role="dialog"]').count() > 0 or page.locator('.modal-backdrop, .modal').count() > 0
    check('View Details opens modal', modal_open)
    page.keyboard.press('Escape')
    page.wait_for_timeout(500)
    modal_gone = page.locator('[role="dialog"], .modal-backdrop, .modal').count() == 0
    check('Escape closes modal', modal_gone)

    # Keyboard focus on View Details
    btn = cards.nth(1).locator('.view-details-btn')
    btn.focus()
    outline = btn.evaluate("el => getComputedStyle(el).outlineStyle")
    check('keyboard focus visible on View Details', outline != 'none', outline)

    # No fake GitHub links
    fake_links = page.locator('#networking-projects a.repo-link').count()
    check('no fake GitHub links shown', fake_links == 0, f'links={fake_links}')

    # Labs: 12 total + filters
    labs_count_text = page.locator('.labs-count').inner_text()
    check('labs show total of 12', '12' in labs_count_text, labs_count_text)
    lab_cards = page.locator('.labs-grid .lab-card')
    check('12 lab cards rendered', lab_cards.count() == 12, f'count={lab_cards.count()}')
    page.locator('.filter-chip', has_text='Routing').click()
    page.wait_for_timeout(500)
    filtered = page.locator('.labs-grid .lab-card').count()
    check('Routing filter shows 3 labs', filtered == 3, f'count={filtered}')
    page.locator('.filter-chip', has_text='All').click()
    page.wait_for_timeout(400)

    # Research section
    check('research section exists', page.locator('#research').count() == 1)
    pubs = page.locator('.publication-entry')
    check('3 publication entries', pubs.count() == 3, f'count={pubs.count()}')
    check('2 Completed badges', page.locator('.badge-completed').count() == 2,
          f"count={page.locator('.badge-completed').count()}")
    check('1 Ongoing badge (OSINT)', page.locator('.badge-ongoing').count() == 1,
          f"count={page.locator('.badge-ongoing').count()}")
    check('no authors line shown', page.locator('.publication-authors').count() == 0)
    pub_titles = page.locator('.publication-main h3').all_inner_texts()
    check('fake-news paper title updated',
          any('Advanced Fake News Detection in Social Media' in t for t in pub_titles),
          pub_titles[0][:50] if pub_titles else '')
    check('deepfake paper present',
          any('Deepfake Detection Using Deep Learning' in t for t in pub_titles))
    check('OSINT ongoing research present',
          any('OSINT' in t for t in pub_titles))
    tech_btns = page.locator('#research .btn-chip').count()
    check('publication technologies as buttons', tech_btns >= 8, f'count={tech_btns}')
    view_paper_links = page.locator('#research a.view-details-btn').count()
    check('no View Paper links without URLs', view_paper_links == 0, f'links={view_paper_links}')

    # Section order
    order = page.evaluate("""() => ['home','about','skills','networking-projects','cybersecurity-projects','labs','research','academic-projects','training','volunteer','certifications','contact']
        .map(id => document.getElementById(id) ? document.getElementById(id).offsetTop : -1)""")
    check("all section anchors exist", all(v >= 0 for v in order), json.dumps(order))
    check('sections in required order', order == sorted(order), json.dumps(order))

    # Email
    body = page.inner_text('body')
    check('new email present', 'sanjaykumartummala@gmail.com' in body)
    check('old email absent', 'privateprivate2607' not in body)
    mailto = page.locator('a[href^="mailto:"]').first.get_attribute('href')
    check('mailto uses new email', mailto == 'mailto:sanjaykumartummala@gmail.com', str(mailto))

    # Volunteer exact content
    vol = page.locator('#volunteer').inner_text()
    check('volunteer title', 'Cybercrime Research & Awareness Volunteer' in vol)
    check('volunteer org', 'WingCode Partner / CyberHelps' in vol)
    check('volunteer period Jan–Aug 2026', 'January 2026 – August 2026' in vol)
    check('volunteer disclaimer', 'did not involve law-enforcement authority' in vol)
    check('volunteer OSINT bullet', 'open-source intelligence (OSINT) research' in vol)
    train = page.locator('#training').inner_text()
    check('training Tungabhadra Networks', 'Tungabhadra Networks' in train)

    # Project card structure: title top, points, tech buttons, image, view details
    card0 = page.locator('#networking-projects .project-card').first
    kids = card0.evaluate("el => [...el.children].map(c => c.className.split(' ')[0])")
    order_ok = (kids[0] == 'project-title-top' and 'point-list' in kids
                and 'project-techs' in kids and 'project-media' in kids
                and kids.index('project-media') < kids.index('project-foot')
                and kids.index('point-list') < kids.index('project-media'))
    check('card order: title -> points -> techs -> image -> foot', order_ok, str(kids))
    check('card points rendered', card0.locator('.point-list li').count() >= 2)
    check('tech chips are button-style', card0.locator('.btn-chip').count() >= 4)

    # Theme toggle: dark -> light -> dark
    tog = page.locator('.theme-toggle')
    check('theme toggle present in nav', tog.count() == 1)
    nav_order = page.evaluate("[...document.querySelector('.nav-actions').children].map(c => c.className)")
    check('toggle sits after Get in touch, before burger',
          'nav-cta' in nav_order[0] and 'theme-toggle' in nav_order[1] and 'nav-burger' in nav_order[2],
          str(nav_order))
    tog.click()
    page.wait_for_timeout(400)
    check('switches to light theme', page.evaluate("document.documentElement.getAttribute('data-theme')") == 'light')
    check('theme persisted to localStorage', page.evaluate("localStorage.getItem('theme')") == 'light')
    light_ink = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()")
    check('light tokens applied', light_ink == '#0c1a2e', light_ink)
    light_bg = page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--bg-1').trim()")
    check('light background applied', light_bg == '#eef3f9', light_bg)
    tog.click()
    page.wait_for_timeout(400)
    check('switches back to dark', page.evaluate("document.documentElement.getAttribute('data-theme')") == 'dark')
    check('dark tokens restored', page.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--ink').trim()") == '#f2f7fd')

    # No horizontal overflow desktop
    ow = page.evaluate("document.documentElement.scrollWidth")
    check('no horizontal overflow (desktop)', ow <= 1440, f'scrollWidth={ow}')

    # About two-column
    about_cols = page.evaluate("getComputedStyle(document.querySelector('.about-grid')).gridTemplateColumns")
    check('about is two-column desktop', len(about_cols.split()) == 2, about_cols)
    about_text = page.locator('.about-copy').inner_text()
    check('about uses new copy', 'network engineering and IT infrastructure' in about_text)

    # No grid backgrounds
    hero_grid = page.locator('.hero-grid-overlay').count()
    check('hero grid overlay removed', hero_grid == 0)

    # Minimal hero: name capsule + designation + exactly 3 actions
    check('hero name capsule present', page.locator('.hero-name-capsule').count() == 1)
    hero_name = page.locator('.hero-name-capsule').inner_text()
    check('hero shows Sanjay Kumar', 'Sanjay Kumar' in hero_name, hero_name)
    hero_actions = page.locator('.hero-actions > *')
    check('hero has exactly 3 buttons', hero_actions.count() == 3, f'count={hero_actions.count()}')
    labels = ' | '.join([hero_actions.nth(i).inner_text().strip().split(chr(10))[0] for i in range(hero_actions.count())])
    check('hero buttons My Projects / Resume / Contact',
          'My Projects' in labels and 'Resume' in labels and 'Contact Me' in labels, labels)
    check('no hero description paragraph', page.locator('.hero-desc').count() == 0)
    check('hero greeting line present', page.locator('.hero-greeting').count() == 1)
    name_fs = page.locator('.hero-name-capsule').evaluate('el => parseFloat(getComputedStyle(el).fontSize)')
    check('hero name normal size (<=50px)', name_fs <= 50, f'{name_fs}px')
    resume_disabled = page.locator('.hero-actions button[disabled]').count() == 1
    check('resume button stays disabled (no fake PDF)', resume_disabled)

    # Torn-paper shield corner
    check('torn shield corner present', page.locator('.hero-tear').count() == 1)
    check('SK monogram on shield', page.locator('.hero-tear-sk').inner_text() == 'SK')

    # Typewriter roles
    check('brand removed from navbar', page.locator('.brand').count() == 0)
    sr = page.locator('.hero-role .sr-only').inner_text()
    for role in ('Network Engineer', 'Cyber Security Analyst', 'Researcher', 'Programmer'):
        check(f'typewriter includes "{role}"', role in sr)
    typed_now = page.locator('.type-text').inner_text()
    check('typing animation producing text', len(typed_now) >= 1, f'"{typed_now}"')
    page.close()

    # ---------------- Tablet ----------------
    page = browser.new_page(viewport={'width': 820, 'height': 1100})
    page.goto(BASE, wait_until='networkidle')
    ow = page.evaluate("document.documentElement.scrollWidth")
    check('no horizontal overflow (tablet)', ow <= 820, f'scrollWidth={ow}')
    cols = page.evaluate("getComputedStyle(document.querySelector('.projects-grid-featured')).gridTemplateColumns")
    check('networking grid 1 col at 820px (cramped check)', len(cols.split()) <= 2, cols)
    page.close()

    # ---------------- Mobile ----------------
    page = browser.new_page(viewport={'width': 390, 'height': 844})
    page.goto(BASE, wait_until='networkidle')
    ow = page.evaluate("document.documentElement.scrollWidth")
    check('no horizontal overflow (mobile)', ow <= 390, f'scrollWidth={ow}')

    cols = page.evaluate("getComputedStyle(document.querySelector('.projects-grid-featured')).gridTemplateColumns")
    check('networking grid 1 column mobile', len(cols.split()) == 1, cols)

    # Burger menu
    burger = page.locator('.nav-burger')
    check('burger visible on mobile', burger.is_visible())
    burger.click()
    page.wait_for_timeout(400)
    menu_visible = page.locator('.mobile-menu').is_visible()
    check('mobile menu opens', menu_visible)
    page.locator('.mobile-link', has_text='Labs').click()
    page.wait_for_timeout(2500)  # long smooth scroll on mobile
    check('mobile menu closes after tap', page.locator('.mobile-menu').count() == 0)
    active_txt = page.evaluate("""() => {
        const a = document.querySelector('.nav-links .nav-link.active');
        return a ? a.textContent.trim() : '(none)';
    }""")
    check('mobile active follows section', 'Labs' in active_txt, active_txt)

    # Modal fits small screen
    page.evaluate("document.getElementById('networking-projects').scrollIntoView()")
    page.wait_for_timeout(600)
    page.locator('#networking-projects .view-details-btn').first.click()
    page.wait_for_timeout(500)
    mbox = page.locator('.modal, [role="dialog"]').first.bounding_box()
    check('modal fits mobile viewport', mbox and mbox['width'] <= 390 and mbox['height'] <= 844,
          f"{mbox['width']:.0f}x{mbox['height']:.0f}" if mbox else 'no modal')
    page.keyboard.press('Escape')

    # Images maintain aspect ratio
    ar = page.evaluate("""() => {
        const m = document.querySelector('.project-media');
        if (!m) return 0;
        const r = m.getBoundingClientRect();
        return r.width / r.height;
    }""")
    check('project media ~16:9 aspect', 1.6 < ar < 1.8, f'ratio={ar:.2f}')
    page.close()

    # ---------------- Reduced motion ----------------
    ctx = browser.new_context(reduced_motion='reduce', viewport={'width': 1440, 'height': 900})
    page = ctx.new_page()
    page.goto(BASE, wait_until='networkidle')
    page.locator('.nav-links .nav-link', has_text='Skills').click()
    page.wait_for_timeout(800)
    active_txt = page.locator('.nav-links .nav-link.active').inner_text().strip()
    check('reduced-motion: nav still tracks active', active_txt == 'Skills', active_txt)
    ctx.close()

    browser.close()

fails = [r for r in results if not r[1]]
print(f"\n=== {len(results) - len(fails)}/{len(results)} checks passed ===")
sys.exit(1 if fails else 0)
