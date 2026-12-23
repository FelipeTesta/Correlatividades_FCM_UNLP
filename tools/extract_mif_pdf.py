import fitz
import sys

pdf_path = r'C:\Users\Testa\AppData\Local\Temp\opencode\mif-finales.pdf'
doc = fitz.open(pdf_path)
print('pages:', len(doc))
for i in range(len(doc)):
    text = doc[i].get_text()
    print('--- PAGE', i + 1, '---')
    print(text)
