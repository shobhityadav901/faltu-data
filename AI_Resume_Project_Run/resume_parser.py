
from pdfminer.high_level import extract_text
import docx2txt

def extract_text_from_resume(path):
    if path.endswith(".pdf"):
        return extract_text(path)
    elif path.endswith(".docx"):
        return docx2txt.process(path)
    else:
        return ""
