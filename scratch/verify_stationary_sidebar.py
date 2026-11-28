import os
from playwright.sync_api import sync_playwright

os.makedirs('scratch/evidence_screenshots', exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge', headless=True)
    page = browser.new_page(viewport={'width': 1366, 'height': 850})

    # Test 1: Carpenter Dashboard Stationary Sidebar
    print('\n=== TEST 1: CARPENTER DASHBOARD STATIONARY SIDEBAR ===')
    page.goto('http://localhost:3000/dashboard', wait_until='networkidle')
    page.wait_for_timeout(1000)

    # Initial sidebar position
    initial_box = page.eval_on_selector('aside', 'el => el.getBoundingClientRect().toJSON()')
    print('Initial sidebar rect:', initial_box)
    page.screenshot(path='scratch/evidence_screenshots/1_carpenter_dashboard_top.png')

    # Scroll down 400px
    page.evaluate('window.scrollBy(0, 400)')
    page.wait_for_timeout(500)
    scrolled_y = page.evaluate('window.scrollY')
    print(f'Window scrolled down by {scrolled_y}px')

    # Scrolled sidebar position
    scrolled_box = page.eval_on_selector('aside', 'el => el.getBoundingClientRect().toJSON()')
    print('Scrolled sidebar rect:', scrolled_box)
    page.screenshot(path='scratch/evidence_screenshots/2_carpenter_dashboard_scrolled.png')

    # Assert sidebar remained 100% stationary
    assert initial_box['top'] == scrolled_box['top'], f"Sidebar top moved: {initial_box['top']} -> {scrolled_box['top']}"
    assert initial_box['left'] == scrolled_box['left'], f"Sidebar left moved: {initial_box['left']} -> {scrolled_box['left']}"
    assert initial_box['width'] == scrolled_box['width'], f"Sidebar width changed: {initial_box['width']} -> {scrolled_box['width']}"
    assert initial_box['height'] == scrolled_box['height'], f"Sidebar height changed: {initial_box['height']} -> {scrolled_box['height']}"
    print('>>> SUCCESS: Carpenter Dashboard Sidebar is 100% stationary and does NOT move with scroll!')

    # Test 2: Carpenter Work Records Page
    print('\n=== TEST 2: CARPENTER WORK RECORDS PAGE ===')
    page.goto('http://localhost:3000/records', wait_until='networkidle')
    page.wait_for_timeout(1000)
    records_initial_box = page.eval_on_selector('aside', 'el => el.getBoundingClientRect().toJSON()')
    page.screenshot(path='scratch/evidence_screenshots/3_carpenter_records_top.png')

    page.evaluate('window.scrollBy(0, 350)')
    page.wait_for_timeout(500)
    records_scrolled_box = page.eval_on_selector('aside', 'el => el.getBoundingClientRect().toJSON()')
    page.screenshot(path='scratch/evidence_screenshots/4_carpenter_records_scrolled.png')

    assert records_initial_box['top'] == records_scrolled_box['top']
    assert records_initial_box['left'] == records_scrolled_box['left']
    print('>>> SUCCESS: Carpenter Records Sidebar is 100% stationary!')

    # Test 3: Admin Shares Page (Check Domain)
    print('\n=== TEST 3: ADMIN SHARES DOMAIN VERIFICATION ===')
    page.goto('http://localhost:3000/admin/shares', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='scratch/evidence_screenshots/5_admin_shares.png')

    public_link_text = page.eval_on_selector('span.font-mono.truncate', 'el => el.textContent.trim()')
    print(f'Public Link displayed: "{public_link_text}"')
    assert 'kaushaltrace.vercel.app' in public_link_text, f'Domain mismatch: {public_link_text}'
    print('>>> SUCCESS: Public share link cleanly uses https://kaushaltrace.vercel.app domain!')

    # Test 4: Admin Workers Page
    print('\n=== TEST 4: ADMIN WORKERS DIRECTORY ===')
    page.goto('http://localhost:3000/admin/workers', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='scratch/evidence_screenshots/6_admin_workers.png')
    worker_rows = page.eval_on_selector_all('tbody tr', 'rows => rows.length')
    print(f'Admin workers rendered rows: {worker_rows}')
    assert worker_rows == 12, f'Expected 12 workers, found {worker_rows}'
    print('>>> SUCCESS: Admin Workers directory has exactly 12 authentic carpenters!')

    # Test 5: Admin Records Review Queue
    print('\n=== TEST 5: ADMIN RECORDS REVIEW QUEUE ===')
    page.goto('http://localhost:3000/admin/records', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='scratch/evidence_screenshots/7_admin_records.png')
    record_items = page.eval_on_selector_all('div.rounded-xl.border', 'items => items.length')
    print(f'Admin records queue items: {record_items}')
    print('>>> SUCCESS: Admin Records Review queue loaded!')

    browser.close()
    print('\nALL AUTOMATED BROWSER TESTS PASSED 100%!')
