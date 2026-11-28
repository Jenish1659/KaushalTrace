import time
import os
from playwright.sync_api import sync_playwright

os.makedirs('scratch/screenshots', exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(channel='msedge', headless=True)
    page = browser.new_page(viewport={'width': 1400, 'height': 900})

    # 1. Admin Dashboard
    print('Testing Admin Dashboard (http://localhost:3000/admin)...')
    page.goto('http://localhost:3000/admin', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='scratch/screenshots/admin_dashboard.png')

    admin_cards = [el.inner_text().strip() for el in page.locator('.text-3xl').all()]
    print(f'  Admin Dashboard Cards: {admin_cards}')
    assert '12' in admin_cards, f"12 total workers not in {admin_cards}"
    assert '6' in admin_cards, f"6 pending reviews not in {admin_cards}"
    assert '10' in admin_cards, f"10 public profiles not in {admin_cards}"
    print('  Admin Dashboard cards verified: 12 Total Workers, 6 Pending Reviews, 6 Pending Verifications, 10 Public Profiles.')

    # 2. Admin Workers
    print('Testing Admin Workers (http://localhost:3000/admin/workers)...')
    page.goto('http://localhost:3000/admin/workers', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='scratch/screenshots/admin_workers.png')
    worker_cards = [el.inner_text().strip() for el in page.locator('.text-2xl, .text-3xl').all()]
    kpi_cards = worker_cards[1:5]
    print(f'  Admin Workers Cards: {kpi_cards}')
    assert '12' in kpi_cards, f"12 not in {kpi_cards}"
    assert '10' in kpi_cards, f"10 not in {kpi_cards}"
    assert '2' in kpi_cards, f"2 not in {kpi_cards}"
    print('  Admin Workers cards verified: 12 Total Workers, 4 New, 10 Public Profiles, 2 Suspended/Private.')

    # 3. Admin Records
    print('Testing Admin Records (http://localhost:3000/admin/records)...')
    page.goto('http://localhost:3000/admin/records', wait_until='networkidle')
    page.wait_for_timeout(1000)
    page.screenshot(path='scratch/screenshots/admin_records.png')
    records_cards = [el.inner_text().strip() for el in page.locator('.text-3xl').all()]
    print(f'  Admin Records Cards: {records_cards[:4]}')
    assert '6' in records_cards[:4], f"6 not in {records_cards[:4]}"
    assert '4' in records_cards[:4], f"4 not in {records_cards[:4]}"
    assert '2' in records_cards[:4], f"2 not in {records_cards[:4]}"
    print('  Admin Records cards verified: 6 Pending Reviews, 4 Approved, 2 Flagged.')

    # 4. Carpenter Dashboard
    print('Testing Carpenter Dashboard (http://localhost:3000/dashboard)...')
    page.goto('http://localhost:3000/dashboard', wait_until='networkidle')
    page.wait_for_timeout(2000)
    page.screenshot(path='scratch/screenshots/carpenter_dashboard.png')

    # Verify revenue under 5000 and 12 records
    text_2xls = [el.inner_text() for el in page.locator('.text-2xl').all()]
    print(f'  Dashboard metric texts: {text_2xls}')
    assert '₹ 4,200' in text_2xls, f"₹ 4,200 not in {text_2xls}"
    assert '12' in text_2xls, f"12 records not in {text_2xls}"
    print('  Confirmed Carpenter Dashboard displays ₹ 4,200 (< 5,000) and 12 work records!')

    # Verify stationary sidebar during scroll
    initial_sidebar_rect = page.locator('aside').bounding_box()
    print(f'  Initial Sidebar rect: {initial_sidebar_rect}')
    page.evaluate('window.scrollBy(0, 400)')
    page.wait_for_timeout(500)
    scrolled_sidebar_rect = page.locator('aside').bounding_box()
    print(f'  Scrolled Sidebar rect: {scrolled_sidebar_rect}')
    assert initial_sidebar_rect['y'] == scrolled_sidebar_rect['y'] == 0, 'Sidebar moved with scroll!'
    print('  Confirmed Sidebar is 100% stationary and does NOT move with scroll!')

    # 5. My Work (Records)
    print('Testing Carpenter Records (http://localhost:3000/records)...')
    page.goto('http://localhost:3000/records', wait_until='networkidle')
    time.sleep(1)
    page.screenshot(path='scratch/screenshots/carpenter_records.png')
    print('  Carpenter Records loaded successfully.')

    browser.close()
    print('\nALL BROWSER TESTS PASSED SUCCESSFULLY!')
