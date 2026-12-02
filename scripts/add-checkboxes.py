"""Ajoute de vraies cases à cocher (champs de formulaire PDF) sur les cases dessinées de la checklist.

Usage : python3 scripts/add-checkboxes.py fichier.pdf positions.json
positions.json : [{"x":…, "y":…, "w":…, "h":…}, …] en pixels CSS (96 ppp), origine en haut à gauche de la page A4.
Le fichier PDF est réécrit sur place.
"""
import json
import sys

from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, BooleanObject, DecodedStreamObject, DictionaryObject, FloatObject, NameObject, NumberObject, TextStringObject

PX = 0.75  # 1 px CSS = 0,75 pt PDF

def stream(writer, content, w, h):
    s = DecodedStreamObject()
    s.set_data(content.encode())
    s.update({NameObject("/Type"): NameObject("/XObject"), NameObject("/Subtype"): NameObject("/Form"),
              NameObject("/BBox"): ArrayObject([FloatObject(0), FloatObject(0), FloatObject(w), FloatObject(h)])})
    return writer._add_object(s)

def main(pdf_path, pos_path):
    boxes = json.load(open(pos_path))
    reader = PdfReader(pdf_path)
    writer = PdfWriter(clone_from=reader)
    page = writer.pages[0]
    H = float(page.mediabox.height)
    fields = ArrayObject()
    annots = page.get("/Annots") or ArrayObject()
    for i, b in enumerate(boxes, 1):
        x0, y1 = b["x"] * PX, H - b["y"] * PX
        w, h = b["w"] * PX, b["h"] * PX
        rect = ArrayObject([FloatObject(x0), FloatObject(y1 - h), FloatObject(x0 + w), FloatObject(y1)])
        # Coche bordeaux (#b91e2b) dessinée dans la case ; état « Off » : rien (la case imprimée reste visible)
        check = (f"q 0.725 0.118 0.169 RG 1.9 w 1 J 1 j "
                 f"{w*0.22:.2f} {h*0.52:.2f} m {w*0.42:.2f} {h*0.30:.2f} l {w*0.80:.2f} {h*0.74:.2f} l S Q")
        on = stream(writer, check, w, h)
        off = stream(writer, "", w, h)
        field = DictionaryObject({
            NameObject("/Type"): NameObject("/Annot"), NameObject("/Subtype"): NameObject("/Widget"),
            NameObject("/FT"): NameObject("/Btn"), NameObject("/T"): TextStringObject(f"tache{i}"),
            NameObject("/TU"): TextStringObject(f"Tâche {i}"),
            NameObject("/Rect"): rect, NameObject("/F"): NumberObject(4), NameObject("/P"): page.indirect_reference,
            NameObject("/V"): NameObject("/Off"), NameObject("/AS"): NameObject("/Off"),
            NameObject("/MK"): DictionaryObject({NameObject("/CA"): TextStringObject("4")}),
            NameObject("/AP"): DictionaryObject({
                NameObject("/N"): DictionaryObject({NameObject("/Oui"): on, NameObject("/Off"): off}),
                NameObject("/D"): DictionaryObject({NameObject("/Oui"): on, NameObject("/Off"): off}),
            }),
        })
        ref = writer._add_object(field)
        annots.append(ref)
        fields.append(ref)
    page[NameObject("/Annots")] = annots
    writer._root_object[NameObject("/AcroForm")] = DictionaryObject({
        NameObject("/Fields"): fields, NameObject("/NeedAppearances"): BooleanObject(False),
    })
    with open(pdf_path, "wb") as f:
        writer.write(f)
    print(f"  {len(boxes)} cases à cocher ajoutées")

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
