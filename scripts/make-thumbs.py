"""Genera miniaturas (lado corto 400 px) para las tarjetas de los catálogos.

Las tarjetas muestran la foto a ~200 px; bajar la foto completa (700-900 px)
gasta datos de más en el celular. Las miniaturas quedan en <carpeta>/sm/ y la
foto grande se sigue usando en pantallas de alta densidad y en las fichas.

Uso: python3 scripts/make-thumbs.py  (solo crea las que faltan o cambiaron)
"""
import glob, os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..', 'src', 'games')
SETS = [('p5r/assets/personas', '*-iz.webp'), ('p3r/assets/personas', '*-iz.webp'),
        ('p5s/assets/personas', '*-iz.webp'), ('p4g/assets/personas', '*.webp'),
        ('p3r/assets/links', '*.webp'), ('p4r/assets/personas', '*.webp')]
SHORT = 400
made = 0
for folder, pattern in SETS:
    src_dir = os.path.join(ROOT, folder); out_dir = os.path.join(src_dir, 'sm')
    if not os.path.isdir(src_dir):  # todavía no hay imágenes propias (P4 Revival antes de las capturas)
        continue
    os.makedirs(out_dir, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(src_dir, pattern))):
        out = os.path.join(out_dir, os.path.basename(f))
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f):
            continue
        im = Image.open(f); w, h = im.size; k = SHORT / min(w, h)
        if k >= 0.85:  # ya es chica: no vale la pena
            if os.path.exists(out): os.remove(out)
            continue
        im.resize((round(w * k), round(h * k)), Image.LANCZOS).save(out, 'webp', quality=80, method=6)
        made += 1
print('miniaturas nuevas:', made)
