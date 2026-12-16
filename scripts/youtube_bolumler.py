"""YouTube kanalındaki yeni bölümleri bulup assets/bolumler.json'a yazar.
Kural: Shorts olmayan ve başlığında "Tip N" geçen ilk video o tipin bölümüdür.
"Can Çıkar, Huy Çıkmaz", "Enneagram'a Giriş" ya da "Bölüm 1" geçen video giriş bölümüdür.
Elle düzeltme: assets/bolumler_elle.json (aynı biçim) her zaman önceliklidir."""
import json, os, re, sys, urllib.request
import xml.etree.ElementTree as ET

KANAL = 'https://www.youtube.com/@TipikMeseleler'
DOSYA, ELLE = 'assets/bolumler.json', 'assets/bolumler_elle.json'
UA = {'User-Agent': 'Mozilla/5.0 (tipikmeseleler.com bolum kontrolu)', 'Accept-Language': 'tr'}

def al(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=30).read().decode('utf-8', 'replace')

def oku(p):
    try:
        return json.load(open(p, encoding='utf-8'))
    except Exception:
        return {}

kanal_id = os.environ.get('KANAL_ID', '').strip()
if not kanal_id:
    m = re.search(r'"(?:channelId|externalId)":"(UC[\w-]{22})"', al(KANAL)) or re.search(r'channel/(UC[\w-]{22})', al(KANAL))
    if not m:
        sys.exit('Kanal kimliği bulunamadı')
    kanal_id = m.group(1)

ns = {'a': 'http://www.w3.org/2005/Atom'}
kok = ET.fromstring(al('https://www.youtube.com/feeds/videos.xml?channel_id=' + kanal_id))
videolar = []
for e in kok.findall('a:entry', ns):
    baslik = e.findtext('a:title', '', ns)
    link = e.find('a:link', ns).get('href', '')
    if '/shorts/' in link:
        continue
    videolar.append((e.findtext('a:published', '', ns), baslik, link))
videolar.sort()  # en eski önce: aynı tip için ilk yayınlanan esas bölümdür

eski = oku(DOSYA)
yeni = dict(eski)
for tarih, baslik, link in videolar:
    b = baslik.replace('I', 'ı').replace('İ', 'i').casefold()
    if 'can çıkar' in b or 'huy çıkmaz' in b or 'enneagram\'a giriş' in b or 'enneagrama giriş' in b or re.search(r'\bbölüm\s*0?1\b', b):
        yeni.setdefault('giris', {'url': link, 'baslik': baslik, 'tarih': tarih[:10]})
        continue
    m = re.search(r'\btip\s*([1-9])\b', b)
    if m:
        yeni.setdefault(m.group(1), {'url': link, 'baslik': baslik, 'tarih': tarih[:10]})
yeni.update(oku(ELLE))

if yeni != eski:
    os.makedirs('assets', exist_ok=True)
    json.dump(yeni, open(DOSYA, 'w', encoding='utf-8'), ensure_ascii=False, indent=1, sort_keys=True)
    print('Güncellendi:', ', '.join(sorted(set(yeni) - set(eski))) or 'değişiklik')
else:
    print('Yeni bölüm yok')
