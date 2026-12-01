from pathlib import Path

root = Path(r"c:\Users\makmi\OneDrive\Desktop\МАКСА ШКОЛА\HTML + CSS\baobao")
images_dir = root / 'assets' / 'images'
images = [p.name for p in images_dir.iterdir() if p.is_file()]

for html in root.glob('*.html'):
    text = html.read_text(encoding='utf-8')
    replacements = {
        'href="./favicon_io/': 'href="assets/favicon/',
        'href="favicon_io/': 'href="assets/favicon/',
        'href="style.css"': 'href="css/style.css"',
        'href="style1.css"': 'href="css/style1.css"',
        'src="./logo.png"': 'src="assets/images/logo.png"',
        'src="script.js"': 'src="js/script.js"',
        'src="./script.js"': 'src="js/script.js"',
        'href="./script.js"': 'href="js/script.js"',
    }
    for old, new in replacements.items():
        text = text.replace(old, new)
    for name in images:
        text = text.replace(f'src="{name}"', f'src="assets/images/{name}"')
        text = text.replace(f'src="./{name}"', f'src="assets/images/{name}"')
        text = text.replace(f"src='{name}'", f"src='assets/images/{name}'")
        text = text.replace(f"src='./{name}'", f"src='assets/images/{name}'")
    html.write_text(text, encoding='utf-8')

style1 = root / 'css' / 'style1.css'
text = style1.read_text(encoding='utf-8')
text = text.replace('background-image: url(tuff.avif);', "background-image: url('../assets/images/tuff.avif');")
style1.write_text(text, encoding='utf-8')

print('Updated project asset references.')
print(f'Processed {len(list(root.glob("*.html")))} HTML files and {len(images)} image assets.')
