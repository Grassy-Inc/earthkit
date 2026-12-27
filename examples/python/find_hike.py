"""Find a hike by name, then get its climb. Two calls, US$0.015 together.

Run: EARTHKIT_API_KEY=ek_live_... python3 find_hike.py "Hallett Peak"
Python 3.9+, standard library only.
"""
import json
import os
import sys
import urllib.error
import urllib.request

API = os.environ.get("EARTHKIT_API_URL", "https://api.earthkit.dev") + "/v1/tools"
KEY = os.environ.get("EARTHKIT_API_KEY")
if not KEY:
    sys.exit("Set EARTHKIT_API_KEY (get a key at https://earthkit.dev/login?start=1)")


def call(tool, args):
    req = urllib.request.Request(
        f"{API}/{tool}",
        data=json.dumps(args).encode(),
        headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req) as res:
            return json.load(res)
    except urllib.error.HTTPError as e:
        try:
            err = json.load(e).get("error", {})
        except ValueError:
            err = {}
        sys.exit(f"{tool}: {err.get('code', e.code)} {err.get('message', e.reason)}")
    except urllib.error.URLError as e:
        sys.exit(f"{tool}: could not reach Earth Kit ({e.reason})")


def dollars(answer):
    return f"${answer.get('usage', {}).get('costMicros', 0) / 1e6:.3f}"


query = sys.argv[1] if len(sys.argv) > 1 else "Hallett Peak"
search = call("search_trails", {"query": query, "limit": 3})
trails = search["data"]["trails"]
for t in trails:
    park = f", {t['park']}" if t.get("park") else ""
    # difficulty is null until a trail's climb has been measured: that never means easy
    print(f"{t['id']}  {t['name']}{park}  {t['lengthKm']} km  {t.get('difficulty') or 'difficulty not known'}")
print(f"search_trails cost {dollars(search)}")

if trails:
    answer = call("get_trail_profile", {"trailId": trails[0]["id"], "samples": 20})
    p = answer["data"]
    print(f"{p['name']}: {p['lengthM'] / 1000:.1f} km, {p['elevationGainM']:.0f} m of climbing, about {p['estimatedHours']} h of walking")
    print("\n".join(p["attribution"]))  # show these lines wherever you show the data
    print(f"get_trail_profile cost {dollars(answer)}")
