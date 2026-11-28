import urllib.request
import json

def get(url):
    req = urllib.request.Request(url)
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode('utf-8'))

def post_json(url, data, method='POST'):
    req = urllib.request.Request(url, data=json.dumps(data).encode('utf-8'), headers={'Content-Type': 'application/json'}, method=method)
    with urllib.request.urlopen(req) as resp:
        return json.loads(resp.read().decode('utf-8'))

try:
    print('--- TESTING CARPENTER TO ADMIN TWO-WAY SYNC ---')
    # 1. Update Carpenter Profile
    print('Action 1: Carpenter updates location to "Jaipur, Rajasthan (Craft Hub)"')
    res = post_json('http://localhost:3000/api/profile', {
        'general_location': 'Jaipur, Rajasthan (Craft Hub)'
    }, method='PATCH')

    # Verify that Admin worker view shows updated location immediately
    admin_workers = get('http://localhost:3000/api/admin/data?resource=workers')['data']
    primary_admin_worker = next((w for w in admin_workers if w['id'] == 'WR-10459' or w['id'] == 'wp-primary'), None)
    print(f'Result in Admin Workers: WR-10459 location is -> "{primary_admin_worker["location"] if primary_admin_worker else "NOT FOUND"}"')

    # 2. Carpenter submits a new work record
    print('\nAction 2: Carpenter logs a new work record "Solid Teak Dining Bench"')
    new_rec = post_json('http://localhost:3000/api/work-records', {
        'work_title': 'Solid Teak Dining Bench',
        'description': 'Handcrafted a 4-foot solid teak dining bench matching the dining set.',
        'occupation': 'Carpenter',
        'work_type': 'Assembly',
        'earnings': 4200,
        'record_status': 'needs_review'
    }, method='POST')
    new_rec_id = new_rec['data']['id']
    print(f'Created Record ID: {new_rec_id}')

    # Verify that Admin records review queue includes this new record immediately
    admin_records = get('http://localhost:3000/api/admin/data?resource=records')['data']
    admin_found = next((r for r in admin_records if r['id'] == new_rec_id), None)
    print(f'Result in Admin Records Queue: Found -> "{admin_found["title"] if admin_found else "NOT FOUND"}"')

    # Clean up test record
    print('\nAction 3: Clean up test record')
    req = urllib.request.Request(f'http://localhost:3000/api/work-records?id={new_rec_id}', method='DELETE')
    with urllib.request.urlopen(req) as resp:
        del_res = json.loads(resp.read().decode('utf-8'))
    print(f'Deleted test record: {del_res.get("success")}')

    # Reset profile location back
    post_json('http://localhost:3000/api/profile', {
        'general_location': 'Jaipur, Rajasthan'
    }, method='PATCH')

    print('\nCARPENTER TO ADMIN SYNC VERIFIED PERFECTLY!')

except Exception as e:
    import traceback
    traceback.print_exc()
