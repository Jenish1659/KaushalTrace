import os
from playwright.sync_api import sync_playwright

os.makedirs('scratch/visual_checks', exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={'width': 1366, 'height': 850})

    targets = [
        ('dashboard', 'http://localhost:3000/dashboard'),
        ('records', 'http://localhost:3000/records'),
        ('admin_workers', 'http://localhost:3000/admin/workers'),
        ('admin_records', 'http://localhost:3000/admin/records'),
        ('admin_shares', 'http://localhost:3000/admin/shares'),
    ]

    for name, url in targets:
        try:
            print(f'Navigating to {url}...')
            page.goto(url, wait_until='networkidle', timeout=20000)
            page.wait_for_timeout(1000)
            out_path = f'scratch/visual_checks/{name}.png'
            page.screenshot(path=out_path, full_page=False)
            print(f'Saved {out_path}')
        except Exception as e:
            print(f'Error navigating to {url}: {e}')

    browser.close()
    print('All screenshots captured successfully!')
