"""Gera site-unico/index.html: o site inteiro em um único arquivo HTML.

CSS, JS, fontes e fotos ficam embutidos (base64), então o arquivo funciona
em qualquer hospedagem. Usa uma resolução por foto para manter o arquivo leve.
Uso: python3 tools/build_single.py
"""
import base64
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = ROOT / 'site'
OUT = ROOT / 'site-unico' / 'index.html'
MIME = {'.webp': 'image/webp', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.woff2': 'font/woff2'}


def data_uri(rel):
    path = SITE / rel.lstrip('/')
    return f"data:{MIME[path.suffix]};base64,{base64.b64encode(path.read_bytes()).decode()}"


html = (SITE / 'index.html').read_text(encoding='utf-8')
css = (SITE / 'assets/css/styles.css').read_text(encoding='utf-8')
js = (SITE / 'assets/js/main.js').read_text(encoding='utf-8')

# Fontes dentro do CSS
css = re.sub(r'url\("(/assets/fonts/[^"]+)"\)', lambda m: f'url("{data_uri(m.group(1))}")', css)

# Preloads não fazem sentido com tudo embutido
html = re.sub(r'\s*<link rel="preload"[^>]*>', '', html)
html = html.replace('<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
                    f'<link rel="icon" href="{data_uri("/favicon.svg")}" type="image/svg+xml">')
html = html.replace('<link rel="stylesheet" href="/assets/css/styles.css">', f'<style>\n{css}\n</style>')

# Uma resolução por foto: troca srcset por um src embutido
ESCOLHA = {'hero': 'hero-1600.webp', 'hero-m': 'hero-m-800.webp', 'carta-destaque': 'carta-destaque-700.webp',
           'villa': 'villa-1000.webp', 'dalvano': 'dalvano-560.webp'}


def troca_srcset(tag):
    m = re.search(r'srcset="/assets/img/([a-z-]+?)-\d+\.webp', tag)
    if not m:
        return tag
    uri = data_uri('/assets/img/' + ESCOLHA[m.group(1)])
    tag = re.sub(r'\s(srcset|sizes)="[^"]*"', '', tag)
    if tag.startswith('<source'):
        return tag.replace('<source', f'<source srcset="{uri}"', 1)
    return re.sub(r'src="[^"]*"', f'src="{uri}"', tag, count=1)


html = re.sub(r'<(?:img|source)\b[^>]*>', lambda m: troca_srcset(m.group(0)), html)
html = html.replace('src="/assets/img/logo.svg"', f'src="{data_uri("/assets/img/logo.svg")}"')

# Fotos dos cards de objetivos (renderizados pelo JS)
fotos = {n: data_uri(f'/assets/img/{n}-700.webp') for n in ['obj-imovel', 'obj-veiculo', 'obj-patrimonio', 'obj-financeiro']}
fotos_js = 'window.DS_IMG = {' + ','.join(f'"{k}":"{v}"' for k, v in fotos.items()) + '};'
html = html.replace('<script src="/assets/js/main.js" defer></script>', f'<script>\n{fotos_js}\n{js}\n</script>')

# Formulário: sem Netlify Forms, envia pelo WhatsApp
html = html.replace('data-netlify="true" netlify-honeypot="empresa" data-contact', 'data-contact data-modo="whatsapp"')

# sobra só o caminho reserva do JS (usado quando DS_IMG não existe)
assert not re.search(r'(src|href)="/assets(?!/img/\$\{)|url\("/assets', html)
OUT.parent.mkdir(exist_ok=True)
OUT.write_text(html, encoding='utf-8')
print(OUT, f'{OUT.stat().st_size / 1024:.0f} KB')
