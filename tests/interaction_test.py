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
    page.evaluate("document.getElementById('labs').scrollIntoView({ behavior: 'instant' })")
    page.wait_for_timeout(900)
    active_txt = page.locator('.nav-links .nav-link.active').inner_text().strip()
    check('scroll-spy activates Labs', active_txt == 'Labs', active_txt)

    # Research in nav
    check('Research nav item exists', page.locator('.nav-links .nav-link', has_text='Research').count() == 1)

    # Networking grid: 2 columns on desktop
    cols = page.evaluate("getComputedStyle(document.querySelector('.projects-grid-featured')).gridTemplateColumns")
    check('networking grid = 2 columns desktop', len(cols.split()) == 2, cols)
    cards = page.locator('#networking-projects .project-card')
    check('19 networking cards', cards.count() == 19, f'count={cards.count()}')
    # Round 10: mandated sequence, statuses, level headings
    titles = cards.locator('.project-title-top').all_inner_texts()
    expected = [
        'Enterprise DHCP & IP Address Management',
        'Advanced Enterprise Switching – VLAN, STP & EtherChannel',
        'Enterprise Campus Network Design',
        'NAT/PAT – Enterprise Internet Access',
        'Multi-Area OSPF – Enterprise & Service Provider',
        'HSRP/VRRP – Gateway Redundancy',
        'IPv6 Dual-Stack Network Implementation',
        'BGP Routing – Enterprise Internet Connectivity',
        'MPLS Layer 3 VPN Architecture',
        'Enterprise Banking WAN/LAN Network Architecture',
    ]
    check('completed projects in mandated order (1-10)', titles[:10] == expected,
          str(titles[:3]) + ' ...')
    nums = cards.locator('.project-num').all_inner_texts()
    check('project numbers 01-19 in sequence',
          nums == [f'{i:02d}' for i in range(1, 20)], str(nums))
    done_pills = page.locator('#networking-projects .status-pill.status-completed').count()
    plan_pills = page.locator('#networking-projects .status-pill.status-planned').count()
    check('10 completed + 9 planned status pills', done_pills == 10 and plan_pills == 9,
          f'done={done_pills} planned={plan_pills}')
    level_heads = page.locator('#networking-projects .level-head .level-name').all_inner_texts()
    check('4 level headings in order + further group',
          level_heads == ['Networking Foundations', 'Enterprise Network Implementation',
                          'Advanced Network Engineering',
                          'Service Provider & Enterprise Architecture',
                          'Further Networking Projects'], str(level_heads))
    check('first card sits under Level 1',
          cards.nth(0).locator('.level-badge').inner_text().startswith('LEVEL 1'))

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

    # Eye quick-view -> modal, Escape closes
    cards.nth(0).locator('.card-eye').click()
    page.wait_for_timeout(500)
    modal_open = page.locator('[role="dialog"]').count() > 0 or page.locator('.modal-backdrop, .modal').count() > 0
    check('eye opens modal', modal_open)
    page.keyboard.press('Escape')
    page.wait_for_timeout(500)
    modal_gone = page.locator('[role="dialog"], .modal-backdrop, .modal').count() == 0
    check('Escape closes modal', modal_gone)

    # Keyboard focus on the eye button
    btn = cards.nth(1).locator('.card-eye')
    btn.focus()
    outline = btn.evaluate("el => getComputedStyle(el).outlineStyle")
    check('keyboard focus visible on eye button', outline != 'none', outline)

    # Round 6: eye quick-view button on every card
    eyes = page.locator('#networking-projects .card-eye')
    check('View Details button on every networking card', eyes.count() == 19, f'count={eyes.count()}')

    # Eye opens the same details modal
    first_title = cards.nth(0).locator('h3').inner_text().strip()
    eyes.nth(0).click()
    page.wait_for_timeout(500)
    dialog = page.locator('[role="dialog"]')
    modal_title = dialog.locator('h3').first.inner_text().strip() if dialog.count() else ''
    check('eye opens details modal', dialog.count() > 0 and modal_title == first_title,
          f'title={modal_title!r}')

    # Footer: Back to Projects + Prev/Next + counter
    check('modal has Back to Projects button', page.locator('.modal-back-btn').count() == 1)
    nav_btns = page.locator('.modal-nav-btn')
    check('modal has Prev and Next buttons', nav_btns.count() == 2, f'count={nav_btns.count()}')
    counter = page.locator('.modal-counter').inner_text().strip()
    check('counter starts at 1 / 19', counter == '1 / 19', counter)
    check('Prev disabled on first project', page.locator('.modal-nav-btn').first.is_disabled())

    # Next switches to the 2nd project
    second_title = cards.nth(1).locator('h3').inner_text().strip()
    page.locator('.modal-nav-btn').nth(1).click()
    page.wait_for_timeout(500)
    modal_title2 = dialog.locator('h3').first.inner_text().strip()
    counter2 = page.locator('.modal-counter').inner_text().strip()
    check('Next switches to project 2', modal_title2 == second_title and counter2 == '2 / 19',
          f'{modal_title2!r} {counter2}')

    # ArrowLeft goes back to project 1
    page.keyboard.press('ArrowLeft')
    page.wait_for_timeout(500)
    modal_title3 = dialog.locator('h3').first.inner_text().strip()
    check('ArrowLeft returns to project 1', modal_title3 == first_title, modal_title3)

    # Back to Projects closes the dialog
    page.locator('.modal-back-btn').click()
    page.wait_for_timeout(500)
    check('Back to Projects closes modal', page.locator('[role="dialog"], .modal-backdrop').count() == 0)

    # Hero particle canvas is present and sized
    pw = page.locator('.hero-particles').evaluate('el => el.width')
    check('hero particle canvas rendered', pw > 0, f'width={pw}')

    # Round 7: rich full-screen project page
    eyes.nth(0).click()
    page.wait_for_timeout(600)
    label_txt = page.locator('.rp-label').inner_text().strip()
    check('rich label shows project number', label_txt.startswith('PROJECT 01'), label_txt)
    section_titles = page.locator('.rp-section-title').all_inner_texts()
    check('rich sections render', 'Project Objective' in section_titles and 'Configuration Tasks' in section_titles,
          f'{len(section_titles)} sections')
    spec_headings = ['Project Objective', 'Problem Statement', 'Network Topology',
                     'Technical Architecture', 'Technologies & Protocols',
                     'Configuration Tasks', 'Verification & Testing', 'Key Outcomes']
    check('all 8 spec sections present in order', section_titles[:8] == spec_headings,
          str(section_titles[:8]))
    chips_count = page.locator('.project-chips .chip').count()
    check('technologies & protocols chips render', chips_count >= 10, f'chips={chips_count}')
    caption = page.locator('[role="dialog"] .placeholder-label').first.inner_text()
    check('topology labelled as illustrative', 'illustrative' in caption.lower(), caption)
    tb = page.locator('.rp-counter').inner_text().strip()
    check('toolbar back + counter', page.locator('.rp-back').count() == 1 and tb == 'Project 01 of 19', tb)
    check('problem/solution cards on mapped project', page.locator('.rp-ps-card').count() == 2,
          f'count={page.locator(chr(46) + "rp-ps-card").count()}')
    next_lbl = page.locator('.modal-nav-btn').nth(1).get_attribute('aria-label') or ''
    check('footer next names the next project', 'Advanced Enterprise Switching' in next_lbl, next_lbl)
    page.keyboard.press('Escape')
    page.wait_for_timeout(500)
    check('rich modal closes on Escape', page.locator('[role="dialog"], .modal-backdrop').count() == 0)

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

    # Round 9: lab card details + lab details dialog
    opens = page.locator('.lab-card .lab-open').count()
    check('View Lab Details on every lab card', opens == 12, f'count={opens}')
    acts_txt = page.locator('.labs-grid .lab-card').first.locator('.lab-acts').inner_text()
    check('lab card shows key-activities count', 'key activities' in acts_txt, acts_txt)
    check('lab card has emoji + category badge',
          page.locator('.labs-grid .lab-card').first.locator('.lab-emoji').count() == 1
          and page.locator('.labs-grid .lab-card').first.locator('.lab-cat-badge').count() == 1)

    page.locator('.lab-card .lab-open').first.click()
    page.wait_for_timeout(600)
    check('lab dialog opens', page.locator('[role="dialog"]').count() > 0)
    check('lab dialog has Objective and Outcome',
          page.locator('.lab-objective').count() == 1 and page.locator('.lab-outcome').count() == 1)
    lab_acts = page.locator('.lab-activities li').count()
    check('lab dialog lists key activities', lab_acts >= 4, f'count={lab_acts}')
    check('lab dialog has Tools card', page.locator('.lab-tools-block .btn-chip').count() >= 2,
          f"chips={page.locator('.lab-tools-block .btn-chip').count()}")
    page.locator('.lab-back').click()
    page.wait_for_timeout(500)
    check('Back to Labs closes dialog', page.locator('[role="dialog"], .modal-backdrop').count() == 0)

    centers = page.locator('.section-head.center').count()
    check('section headings centered', centers >= 8, f'count={centers}')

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
    check('pending paper button removed',
          page.locator('#research .repo-pending').count() == 0
          and 'View Paper — pending' not in page.locator('#research').inner_text())

    # Section order
    order = page.evaluate("""() => ['home','about','skills','networking-projects','cybersecurity-projects','academic-projects','labs','research','training','volunteer','certifications','contact']
        .map(id => document.getElementById(id) ? document.getElementById(id).offsetTop : -1)""")
    check("all section anchors exist", all(v >= 0 for v in order), json.dumps(order))
    check('sections in required order', order == sorted(order), json.dumps(order))

    # Email
    body = page.inner_text('body')
    check('email kept out of plain text (copy button only)', 'sanjaykumartummala@gmail.com' not in body)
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
    order_ok = (kids[0] == 'project-card-top' and 'project-title-top' in kids
                and 'level-badge' in kids and 'project-summary' in kids
                and 'project-techs' in kids and 'project-media' in kids and 'card-eye' in kids
                and kids.index('project-card-top') < kids.index('project-title-top')
                and kids.index('project-media') < kids.index('card-eye'))
    check('card order: number+status -> title -> level -> summary -> techs -> media -> View Details',
          order_ok, str(kids))
    check('View Details is the single card action',
          card0.locator('.view-details-btn').count() == 0 and card0.locator('.card-eye').count() == 1)
    check('View Details label on card button', 'View Details' in card0.locator('.card-eye').inner_text(),
          card0.locator('.card-eye').inner_text())
    check('no legacy NP-xx index element',
          card0.locator('.project-index').count() == 0 and 'project-index' not in kids)
    check('no GitHub-pending text on card', 'GitHub' not in card0.inner_text())
    check('card summary rendered (short technical description)',
          len(card0.locator('.project-summary').inner_text()) > 40,
          card0.locator('.project-summary').inner_text()[:50])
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
    resume_links = page.locator('.hero-actions a', has_text='Resume')
    resume_href = resume_links.first.get_attribute('href') or '' if resume_links.count() else ''
    check('resume button opens the resume viewer page (no pending pill)',
          resume_links.count() == 1
          and resume_href.endswith('resume/index.html')
          and page.locator('.hero-actions button[disabled]').count() == 0
          and page.locator('.hero-actions .pending-pill').count() == 0,
          resume_href)
    rp = page.request.get(BASE + 'resume/index.html')
    rp_text = rp.text() if rp.status == 200 else ''
    check('resume page: paper favicon + Sanjay Kumar Resume title',
          rp.status == 200
          and 'Sanjay Kumar Resume' in rp_text
          and 'favicon.svg' in rp_text
          and 'Sanjay_Network_Engineer.pdf' in rp_text,
          f'status={rp.status}')

    # Torn-paper shield corner
    check('torn shield corner present', page.locator('.hero-tear').count() == 1)
    check('SK monogram on shield', page.locator('.hero-tear-sk').inner_text() == 'SK')

    # Typewriter roles
    check('brand removed from navbar', page.locator('.brand').count() == 0)
    sr = page.locator('.hero-role .sr-only').inner_text()
    for role in ('Network Engineer', 'Cyber Security Analyst', 'Researcher', 'Programmer'):
        check(f'typewriter includes "{role}"', role in sr)
    # Poll — the loop has a brief empty gap (~350ms) between titles
    typed_now = ''
    for _ in range(10):
        typed_now = page.locator('.type-text').inner_text()
        if len(typed_now) >= 1:
            break
        page.wait_for_timeout(400)
    check('typing animation producing text', len(typed_now) >= 1, f'"{typed_now}"')
    page.close()

    # ---------------- Tablet ----------------
    page = browser.new_page(viewport={'width': 820, 'height': 1100})
    page.goto(BASE, wait_until='networkidle')
    ow = page.evaluate("document.documentElement.scrollWidth")
    check('no horizontal overflow (tablet)', ow <= 820, f'scrollWidth={ow}')
    cols = page.evaluate("getComputedStyle(document.querySelector('.projects-grid-featured')).gridTemplateColumns")
    check('networking grid 1 col at 820px (cramped check)', len(cols.split()) <= 2, cols)

    # Contact quick actions: Email Me · LinkedIn · Download Resume (ref: Let's Connect)
    actions = page.locator('.contact-actions')
    check('contact action box present', actions.count() == 1)
    check('long info cards removed from contact', page.locator('.contact-card').count() == 0)
    check('contact section is centered single column',
          page.eval_on_selector('#contact .contact-grid', 'el => getComputedStyle(el).display') == 'block')
    email_btn = actions.locator('a', has_text='Email Me')
    li_btn = actions.locator('a', has_text='LinkedIn')
    resume_btn = actions.locator('a', has_text='Download Resume')
    check('Email Me button (mailto)',
          email_btn.count() == 1 and (email_btn.get_attribute('href') or '').startswith('mailto:'),
          email_btn.get_attribute('href') if email_btn.count() else '')
    check('LinkedIn button (real profile URL)',
          li_btn.count() == 1 and 'linkedin.com/in/sanjaykumarcs' in (li_btn.get_attribute('href') or '')
          and li_btn.get_attribute('target') == '_blank',
          li_btn.get_attribute('href') if li_btn.count() else '')
    check('Download Resume button with download symbol',
          resume_btn.count() == 1
          and (resume_btn.get_attribute('href') or '').endswith('resume/index.html')
          and resume_btn.locator('svg').count() >= 1
          and resume_btn.get_attribute('target') == '_blank',
          resume_btn.get_attribute('href') if resume_btn.count() else '')

    # ---------- Cybersecurity cards: same treatment as before ----------
    cyber = page.locator('#cybersecurity-projects .project-card')
    check('exactly 2 cybersecurity cards', cyber.count() == 2, f'count={cyber.count()}')
    c_nums = cyber.locator('.project-num').all_inner_texts()
    check('cyber numbers plain 01 / 02 (no SP-xx)',
          c_nums == ['01', '02'], str(c_nums))
    c_done = page.locator('#cybersecurity-projects .status-pill.status-completed').count()
    check('cyber cards marked Completed', c_done == 2, f'done={c_done}')
    c_all = page.locator('#cybersecurity-projects').inner_text()
    check('no SP-xx / GitHub-pending leftovers on cyber cards',
          'SP-0' not in c_all and 'pending' not in c_all.lower())
    check('cyber View Details labelled button',
          cyber.locator('.card-eye', has_text='View Details').count() == 2)
    check('cyber summaries rendered',
          all(len(t) > 30 for t in cyber.locator('.project-summary').all_inner_texts()))

    # SP-01 / SP-02 visuals: blank title plates in cards + gallery + lightbox
    check('cyber cards have no media images (blank until upload)',
          cyber.locator('.project-media img').count() == 0)
    plates = page.locator('#cybersecurity-projects .project-media-blank')
    check('blank media plates on both cyber cards', plates.count() == 2,
          f'count={plates.count()}')
    p0 = plates.nth(0).inner_text()
    p1 = plates.nth(1).inner_text()
    check('blank plate shows project title',
          'Network Traffic Analysis Using Wireshark and Nmap' in p0
          and 'Windows Security Monitoring Using Sysmon and Splunk' in p1)
    check('blank plate shows Security Lab Project label',
          'security lab project' in p0.lower() and 'security lab project' in p1.lower())
    check('cyber card titles render (h3 not empty)',
          all(len(t) > 20 for t in cyber.locator('.project-title-top').all_inner_texts()),
          str(cyber.locator('.project-title-top').all_inner_texts()))

    # SP-01 modal gallery
    cyber.nth(0).locator('.card-eye').click()
    page.wait_for_timeout(700)
    g_items = page.locator('.rp-gallery-item')
    check('SP-01 gallery has 6 visuals', g_items.count() == 6, f'count={g_items.count()}')
    page.locator('.rp-gallery').scroll_into_view_if_needed()
    g_loaded = False
    for _ in range(10):
        page.wait_for_timeout(400)
        g_loaded = page.locator('.rp-gallery img').evaluate_all(
            'imgs => imgs.length === 6 && imgs.every(i => i.complete && i.naturalWidth > 0)')
        if g_loaded:
            break
    check('all 6 SP-01 gallery images load', g_loaded)
    check('gallery authenticity note shown',
          'not genuine captured lab evidence' in page.locator('.rp-gallery-note').inner_text())
    check('no fake GitHub block in cyber modal', page.locator('.rp-repo').count() == 0)

    # lightbox
    g_items.nth(0).click()
    page.wait_for_timeout(400)
    lb = page.locator('.rp-lightbox')
    check('lightbox opens on gallery click', lb.count() == 1
          and 'project-thumbnail.svg' in (page.locator('.rp-lightbox-figure img').get_attribute('src') or ''))
    check('lightbox counter 1 / 6',
          page.locator('.rp-lightbox-count').inner_text().strip() == '1 / 6',
          page.locator('.rp-lightbox-count').inner_text())
    page.locator('.rp-lightbox-btn[aria-label="Next visual"]').click()
    page.wait_for_timeout(300)
    check('lightbox next -> 2 / 6',
          page.locator('.rp-lightbox-count').inner_text().strip() == '2 / 6')
    page.keyboard.press('Escape')
    page.wait_for_timeout(300)
    check('Escape closes lightbox, modal stays open',
          page.locator('.rp-lightbox').count() == 0 and page.locator('[role="dialog"]').count() == 1)
    page.keyboard.press('Escape')
    page.wait_for_timeout(400)
    check('second Escape closes modal', page.locator('[role="dialog"]').count() == 0)

    # SP-02 modal gallery
    cyber.nth(1).locator('.card-eye').click()
    page.wait_for_timeout(700)
    g2 = page.locator('.rp-gallery-item')
    check('SP-02 gallery has 6 visuals', g2.count() == 6, f'count={g2.count()}')
    page.locator('.rp-gallery').scroll_into_view_if_needed()
    g2_loaded = False
    for _ in range(10):
        page.wait_for_timeout(400)
        g2_loaded = page.locator('.rp-gallery img').evaluate_all(
            'imgs => imgs.length === 6 && imgs.every(i => i.complete && i.naturalWidth > 0)')
        if g2_loaded:
            break
    check('all 6 SP-02 gallery images load', g2_loaded)
    check('SP-02 gallery order starts with thumbnail',
          'project-thumbnail.svg' in (g2.nth(0).locator('img').get_attribute('src') or ''))
    page.keyboard.press('Escape')
    page.wait_for_timeout(400)

    # ---------- Laser dividers + relevant symbols ----------
    laser = page.eval_on_selector('#labs', "el => getComputedStyle(el, '::before').backgroundImage")
    check('laser line between sections', 'linear-gradient' in laser, laser[:60])
    card0_chips = page.locator('#networking-projects .project-card').nth(0).locator('.btn-chip')
    sym0 = card0_chips.locator('.chip-logo, .chip-logo-img, .chip-lucide, .chip-sym').count()
    check('project card chips carry accurate symbols (logo/lucide/emoji)', sym0 >= 4,
          f'symbols={sym0}')
    luc0 = card0_chips.locator('.chip-lucide').count()
    check('lucide icons render on networking chips', luc0 >= 3, f'lucide={luc0}')
    a_sym = page.locator('#academic-projects .acad-card').first.locator(
        '.chip-logo, .chip-logo-img, .chip-lucide, .chip-sym').count()
    check('academic card chips carry symbols', a_sym >= 4, f'symbols={a_sym}')
    # Skills + About use the same symbol system as projects/labs
    s_sym = page.locator('#skills .chip').locator(
        '.chip-logo, .chip-logo-img, .chip-lucide, .chip-sym').count()
    check('skills chips carry project-style symbols', s_sym >= 28, f'symbols={s_sym}')
    check('skills group icons are lucide symbols',
          page.locator('#skills .xp-icon [data-icon]').count() == 5)
    check('about facts use lucide symbols',
          page.locator('#about [data-icon="GraduationCap"]').count() == 1
          and page.locator('#about [data-icon="MapPin"]').count() == 1
          and page.locator('#about [data-icon="Network"]').count() >= 1)

    # Lab cards are plain like every other card (no accent bar)
    check('lab cards have no accent line',
          page.locator('.labs-grid .lab-accent').count() == 0)

    # Colored concept icons (no flat monochrome symbols)
    icon_color = page.locator('#networking-projects .chip-lucide').first.evaluate(
        "el => el.style.color || ''")
    check('chip concept icon carries a color',
          icon_color.startswith('rgb') or icon_color.startswith('#'), icon_color)

    static_icon = page.locator('.lab-card').first.locator('.lab-emoji [data-icon]')
    check('routing lab uses lucide CornerDownRight',
          static_icon.count() == 1 and static_icon.get_attribute('data-icon') == 'CornerDownRight',
          static_icon.get_attribute('data-icon') if static_icon.count() else 'none')
    ws_logo = page.locator('.lab-card', has_text='Wireshark Analysis').locator('.lab-emoji [data-logo]')
    nmap_logo = page.locator('.lab-card', has_text='Nmap Host Discovery').locator('.lab-emoji [data-logo]')
    check('Wireshark lab -> official Wireshark logo, Nmap lab -> official Nmap logo',
          ws_logo.count() == 1 and ws_logo.get_attribute('data-logo') == 'wireshark'
          and nmap_logo.count() == 1 and nmap_logo.get_attribute('data-logo') == 'nmap',
          f'{ws_logo.get_attribute("data-logo") if ws_logo.count() else "-"} / '
          f'{nmap_logo.get_attribute("data-logo") if nmap_logo.count() else "-"}')

    # ---------- Accurate tool/technology symbols (official logos) ----------
    sp1_chips = page.locator('#cybersecurity-projects .project-card').nth(0).locator('.btn-chip')
    sp1_logos = sp1_chips.locator('.chip-logo').count()
    sp1_img = sp1_chips.locator('.chip-logo-img').count()
    check('SP-01 card: official Wireshark + Nmap logos',
          sp1_logos >= 1 and sp1_img >= 1,
          f'masked={sp1_logos} img={sp1_img}')
    df_card = page.locator('#academic-projects .acad-card').nth(1)
    df_logos = df_card.locator('.chip-logo').count()
    check('Deepfake card: TensorFlow/Keras/Python official logos', df_logos >= 3,
          f'logos={df_logos}')
    nmap_src = sp1_chips.locator('.chip-logo-img').first.get_attribute('src') or ''
    check('Nmap uses its official logo file', 'tech/nmap.svg' in nmap_src, nmap_src)

    # ---------- Certifications: pending warnings removed ----------
    cert_pending = page.locator('.cert-pending').count()
    live_body = page.locator('body').inner_text()
    check('credential pending warnings removed',
          cert_pending == 0 and 'pending verification' not in live_body
          and 'Credential URLs will be added here' not in live_body,
          f'pending={cert_pending}')

    # ---------- Academic Projects (round 10c) ----------
    acad = page.locator('#academic-projects .acad-card')
    check('exactly 2 academic cards', acad.count() == 2, f'count={acad.count()}')
    a_titles = acad.locator('.project-title-top').all_inner_texts()
    check('academic order: Fake News then Deepfake',
          a_titles == ['Fake News Detection Using Machine Learning and NLP',
                       'Deepfake Detection Using Deep Learning'], str(a_titles))
    a_done = page.locator('#academic-projects .status-pill.status-completed').count()
    check('both academic projects marked Completed', a_done == 2, f'done={a_done}')
    a0 = acad.nth(0).inner_text()
    a1 = acad.nth(1).inner_text()
    check('Fake News card: category + reported result',
          'artificial intelligence | machine learning | natural language processing' in a0.lower()
          and '62.93%' in a0
          and acad.nth(0).locator('.acad-emoji').inner_text().strip() == '📰')
    check('Deepfake card: category + reported result',
          'artificial intelligence | deep learning | computer vision' in a1.lower()
          and '82.66%' in a1
          and acad.nth(1).locator('.acad-emoji').inner_text().strip() == '🎭')
    check('academic chips keep previous emoji symbols (no lucide) + real logos',
          acad.nth(0).locator('.chip-lucide').count() == 0
          and acad.nth(1).locator('.chip-logo, .chip-logo-img').count() >= 3)
    check('View Details on both academic cards',
          acad.locator('.card-eye').count() == 2)

    # Academic modal — 10 sections + illustrative workflow
    acad.nth(0).locator('.card-eye').click()
    page.wait_for_timeout(600)
    a_dialog = page.locator('[role="dialog"]')
    a_h3 = a_dialog.locator('h3').first.inner_text().strip() if a_dialog.count() else ''
    check('academic modal opens (Fake News)', a_h3 == a_titles[0], a_h3)
    a_sections = page.locator('.rp-section-title').all_inner_texts()
    expected_sections = ['Project Overview', 'Problem Statement', 'Research Objective',
                         'Methodology', 'System Architecture / Workflow',
                         'Technologies & Tools', 'Algorithms & Models',
                         'Experimental Results', 'Key Findings', 'Key Learning Outcomes']
    check('academic modal has all 10 sections in order',
          a_sections[:10] == expected_sections, str(a_sections[:10]))
    check('fake-news workflow: 6 labelled nodes',
          page.locator('.wf-item').count() == 6
          and page.locator('.wf-node .wf-label').first.inner_text() == 'News Text')
    check('workflow labelled illustrative (not evidence)',
          'illustrative' in page.locator('.wf-caption').inner_text().lower())
    check('academic counter Project 01 of 02',
          page.locator('.rp-counter').inner_text().strip() == 'Project 01 of 02',
          page.locator('.rp-counter').inner_text())
    check('Random Forest result shown, no invented metrics',
          '62.93%' in a_dialog.inner_text() and 'Random Forest' in a_dialog.inner_text())
    page.keyboard.press('Escape')
    page.wait_for_timeout(400)
    check('academic modal closes on Escape', page.locator('[role="dialog"]').count() == 0)

    # Deepfake modal
    acad.nth(1).locator('.card-eye').click()
    page.wait_for_timeout(500)
    d_h3 = page.locator('[role="dialog"] h3').first.inner_text().strip()
    check('academic modal opens (Deepfake)', d_h3 == a_titles[1], d_h3)
    check('deepfake workflow nodes',
          page.locator('.wf-node .wf-label').first.inner_text() == 'Input Image'
          and page.locator('.wf-item').count() == 6)
    check('Xception result shown', '82.66%' in page.locator('[role="dialog"]').inner_text())
    modal_logos = page.locator('[role="dialog"] .chip-logo').count()
    check('deepfake modal tech chips carry official logos', modal_logos >= 3,
          f'logos={modal_logos}')
    page.keyboard.press('Escape')
    page.wait_for_timeout(400)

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
    page.locator('#networking-projects .card-eye').first.click()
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
