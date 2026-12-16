from pathlib import Path
import json
import fitz  # PyMuPDF

ROOT = Path("assets/images")
YEARS = ["2026", "2025", "2024", "2023", "2022", "2021"]

docs = []
for year in YEARS:
    folder = ROOT / year
    if not folder.exists():
        print(f"Не знайдено папку: {folder}")
        continue

    # 1. Конвертуємо всі PDF у JPG (якщо ще не конвертовані)
    for pdf_path in sorted(folder.glob("*.pdf")):
        jpg_path = pdf_path.with_suffix(".jpg")
        if not jpg_path.exists():
            doc = fitz.open(pdf_path)
            doc[0].get_pixmap(dpi=150).save(jpg_path)
            doc.close()
            print(f"Створено JPG: {jpg_path.name}")

    # 2. Збираємо всі реальні картинки (.jpg, .jpeg, .png, .webp)
    seen = set()
    for img_path in sorted(folder.iterdir()):
        if img_path.suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            continue
        if img_path.name in seen:
            continue
        seen.add(img_path.name)

        # Робимо охайний заголовок з імені файлу
        clean_title = img_path.stem.replace("Кужда Юрій Тимофійович - ", "").replace("КУЖДА ЮРІЙ ТИМОФІЙОВИЧ_", "").replace("_", " ").strip()
        docs.append({
            "year": year,
            "title": clean_title,
            "src": f"assets/images/{year}/{img_path.name}"
        })

out = "const DOCS = " + json.dumps(docs, ensure_ascii=False, indent=2) + ";"
Path("docs_list.txt").write_text(out, encoding="utf-8")
print(f"\nГотово! Зібрано {len(docs)} унікальних зображень. Список збережено у файл docs_list.txt")