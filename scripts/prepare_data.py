"""Download and process CET-4/CET-6 vocabulary data from KyleBing/english-vocabulary"""
import json
import urllib.request
import os
import random

# GitHub content API URLs (more reliable than raw.githubusercontent.com in some networks)
CET4_API_URL = "https://api.github.com/repos/KyleBing/english-vocabulary/contents/json/3-CET4-%E9%A1%BA%E5%BA%8F.json"
CET6_API_URL = "https://api.github.com/repos/KyleBing/english-vocabulary/contents/json/4-CET6-%E9%A1%BA%E5%BA%8F.json"

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(SCRIPT_DIR, '..', 'src', 'data')

def download_json(api_url, local_filename):
    """Download JSON from GitHub API with fallback to local cache."""
    local_path = os.path.join(SCRIPT_DIR, local_filename)

    # Try local cache first (for offline/repeat runs)
    if os.path.exists(local_path):
        print(f"  Using cached {local_filename}")
        with open(local_path, 'r', encoding='utf-8') as f:
            return json.load(f)

    print(f"  Downloading from GitHub API...")
    req = urllib.request.Request(api_url, headers={
        'User-Agent': 'Mozilla/5.0',
        'Accept': 'application/vnd.github.raw',
    })
    with urllib.request.urlopen(req, timeout=180) as resp:
        content = resp.read().decode('utf-8')
        # Cache the raw response for future runs
        with open(local_path, 'w', encoding='utf-8') as f:
            f.write(content)
        return json.loads(content)

def simplify_entry(entry, idx):
    """Convert to simplified format: {id, word, meaning}"""
    translations = entry.get('translations', [])
    parts = []
    for t in translations:
        ttype = t.get('type', '')
        text = t.get('translation', '')
        if ttype:
            parts.append(f"{ttype}. {text}")
        else:
            parts.append(text)
    meaning = '；'.join(parts) if parts else ''
    return {'id': idx + 1, 'word': entry['word'], 'meaning': meaning}

def split_core_full(data):
    """Split into core (~30%) and full sets, sampled for coverage"""
    total = len(data)
    core_count = min(total, int(total * 0.3))
    random.seed(42)
    indices = list(range(total))
    random.shuffle(indices)
    core_indices = sorted(indices[:core_count])
    core = [data[i] for i in core_indices]
    return core, data

def main():
    os.makedirs(DATA_DIR, exist_ok=True)

    print("Loading CET-4 data...")
    cet4_raw = download_json(CET4_API_URL, 'cet4_raw.json')
    print(f"  CET-4: {len(cet4_raw)} words")

    print("Loading CET-6 data...")
    cet6_raw = download_json(CET6_API_URL, 'cet6_raw.json')
    print(f"  CET-6: {len(cet6_raw)} words")

    # Simplify format
    cet4_all = [simplify_entry(e, i) for i, e in enumerate(cet4_raw)]
    cet6_all = [simplify_entry(e, i) for i, e in enumerate(cet6_raw)]

    # Split into core and full
    cet4_core, cet4_full = split_core_full(cet4_all)
    cet6_core, cet6_full = split_core_full(cet6_all)

    # Write files
    for name, data in [
        ('cet4-core.json', cet4_core),
        ('cet6-core.json', cet6_core),
        ('cet4-full.json', cet4_full),
        ('cet6-full.json', cet6_full),
    ]:
        path = os.path.join(DATA_DIR, name)
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False)
        print(f"  Wrote {name}: {len(data)} words")

    print("Done!")

if __name__ == '__main__':
    main()
