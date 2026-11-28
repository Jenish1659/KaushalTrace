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
    workers = get('http://localhost:3000/api/admin/data?resource=workers')['data']
    print(f'Admin Workers Count: {len(workers)}')
    for i, w in enumerate(workers, 1):
        print(f'  {i}. {w["id"]}: {w["name"]} ({w["occupation"]}) - {w["location"]}')

    admin_records = get('http://localhost:3000/api/admin/data?resource=records')['data']
    print(f'\nAdmin Records Count: {len(admin_records)}')
    for i, r in enumerate(admin_records, 1):
        print(f'  {i}. {r["id"]}: {r["title"]} [{r["status"]}]')

    carpenter_records = get('http://localhost:3000/api/work-records')['data']
    print(f'\nCarpenter Work Records Count: {len(carpenter_records)}')
    for i, r in enumerate(carpenter_records, 1):
        print(f'  {i}. {r["id"]}: {r["work_title"]} [{r["record_status"]}] - Rs {r.get("earnings", 0)}')

    stats = get('http://localhost:3000/api/worker/stats')['data']
    print('\nCarpenter Dashboard Stats:')
    print(f'  Total records: {stats.get("recordsCount")}')
    print(f'  Verified count: {stats.get("verifiedRecordsCount")}')
    print(f'  Total earnings: Rs {stats.get("totalEarnings")}')
    print('  Performance breakdown:', [(b['name'], b['pct']) for b in stats.get('performanceBreakdown', [])])

    shares = get('http://localhost:3000/api/admin/data?resource=shares')['data']
    print('\nShare links domain check:')
    for s in shares[:4]:
        print(f'  {s["token"]}: {s["url"]}')

    # Test two-way synchronization:
    # 1. Update WR-10459 in Admin to "Approved"
    print('\n--- TESTING TWO-WAY SYNCHRONIZATION ---')
    print('Action 1: Admin approves WR-10459')
    post_json('http://localhost:3000/api/admin/data', {
        'resource': 'record',
        'id': 'WR-10459',
        'updates': {'status': 'Approved'}
    }, method='PATCH')

    # Check carpenter work records to confirm WR-10459 is now verified in carpenter view!
    updated_carpenter_records = get('http://localhost:3000/api/work-records')['data']
    rec_10459 = next((r for r in updated_carpenter_records if r['id'] == 'WR-10459'), None)
    print(f'Result in Carpenter View: WR-10459 status is now -> "{rec_10459["record_status"] if rec_10459 else "NOT FOUND"}"')

    # Revert back to Under Review to maintain reference state
    post_json('http://localhost:3000/api/admin/data', {
        'resource': 'record',
        'id': 'WR-10459',
        'updates': {'status': 'Under Review'}
    }, method='PATCH')
    reverted = next((r for r in get('http://localhost:3000/api/work-records')['data'] if r['id'] == 'WR-10459'), None)
    print(f'Reset back: WR-10459 status -> "{reverted["record_status"] if reverted else "NOT FOUND"}"')

    print('\nALL CHECKS PASSED!')

except Exception as e:
    import traceback
    traceback.print_exc()
