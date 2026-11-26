#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""xuat_docx.py: xuất bài luận Markdown (định dạng engine/06) sang DOCX.

Python 3 thuần, không cần python-docx. Giữ nguyên nội dung, chỉ dàn trang:
khổ A4, chữ Times New Roman 12, mỗi chương sang trang mới, bảng có kẻ, số trang.

Cách dùng:
  python3 xuat_docx.py bai_luan.md "Luan Bat Tu.docx"
"""
import re, sys, zipfile
try:  # Windows: in tiếng Việt không lỗi
    sys.stdout.reconfigure(encoding='utf-8'); sys.stderr.reconfigure(encoding='utf-8')
except Exception:
    pass
from xml.sax.saxutils import escape

VERSION = 'R11-docx 1.0'
FONT = 'Times New Roman'
MAU = '7A2E1F'  # màu tiêu đề


def run(text, bold=False, italic=False, size=None, color=None, caps=False):
    pr = ''
    if bold:
        pr += '<w:b/>'
    if italic:
        pr += '<w:i/>'
    if caps:
        pr += '<w:caps/>'
    if color:
        pr += '<w:color w:val="%s"/>' % color
    if size:
        pr += '<w:sz w:val="%d"/><w:szCs w:val="%d"/>' % (size, size)
    return '<w:r><w:rPr>%s</w:rPr><w:t xml:space="preserve">%s</w:t></w:r>' % (pr, escape(text))


def inline(text, **kw):
    out = []
    for k, part in enumerate(re.split(r'\*\*', text)):
        if part:
            out.append(run(part, bold=(k % 2 == 1) or kw.get('bold', False),
                           **{x: y for x, y in kw.items() if x != 'bold'}))
    return ''.join(out)


def para(content, style=None, align=None, before=None, after=None, page_break=False, keep_next=False, num=None):
    pr = ''
    if style:
        pr += '<w:pStyle w:val="%s"/>' % style
    if keep_next:
        pr += '<w:keepNext/>'
    if page_break:
        pr += '<w:pageBreakBefore/>'
    if num is not None:
        pr += '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>'
    if before is not None or after is not None:
        pr += '<w:spacing w:before="%d" w:after="%d"/>' % (before or 0, after or 0)
    if align:
        pr += '<w:jc w:val="%s"/>' % align
    return '<w:p><w:pPr>%s</w:pPr>%s</w:p>' % (pr, content)


def table(rows):
    ncol = max(len(r) for r in rows)
    total = 9638  # độ rộng vùng chữ A4 lề 2 cm, đơn vị twip
    if ncol == 2:
        widths = [2800, total - 2800]
    else:
        first = [1500, 900, 1200]
        rest = (total - sum(first[:min(3, ncol)])) // max(1, ncol - 3)
        widths = (first[:ncol] + [rest] * max(0, ncol - 3))[:ncol]
    grid = ''.join('<w:gridCol w:w="%d"/>' % w for w in widths)
    out = ['<w:tbl><w:tblPr><w:tblW w:w="%d" w:type="dxa"/><w:tblBorders>' % total +
           ''.join('<w:%s w:val="single" w:sz="4" w:space="0" w:color="B8A99A"/>' % b
                   for b in ('top', 'left', 'bottom', 'right', 'insideH', 'insideV')) +
           '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="90" w:type="dxa"/><w:right w:w="90" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>%s</w:tblGrid>' % grid]
    for k, r in enumerate(rows):
        r = r + [''] * (ncol - len(r))
        cells = []
        for j, c in enumerate(r):
            shade = '<w:shd w:val="clear" w:color="auto" w:fill="%s"/>' % ('7A2E1F' if k == 0 else ('F7F2EC' if j == 0 and ncol == 2 else 'FFFFFF'))
            content = inline(c.replace('**', ''), bold=(k == 0 or (j == 0 and ncol == 2)), color=('FFFFFF' if k == 0 else None), size=21)
            cells.append('<w:tc><w:tcPr><w:tcW w:w="%d" w:type="dxa"/>%s</w:tcPr>%s</w:tc>' %
                         (widths[j], shade, para(content, after=40, before=40)))
        hdr = '<w:trPr><w:tblHeader/><w:cantSplit/></w:trPr>' if k == 0 else '<w:trPr><w:cantSplit/></w:trPr>'
        out.append('<w:tr>%s%s</w:tr>' % (hdr, ''.join(cells)))
    out.append('</w:tbl>')
    return ''.join(out) + para('', after=0)


def convert(md):
    lines = md.split('\n')
    body = []
    i = 0
    first_h1 = True
    while i < len(lines):
        l = lines[i].rstrip()
        if not l.strip():
            i += 1
            continue
        if l.startswith('|'):
            rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                r = lines[i].strip()
                i += 1
                if re.match(r'^\|[\s:\-|]+\|$', r):
                    continue
                rows.append([c.strip() for c in r.strip('|').split('|')])
            body.append(table(rows))
            continue
        m = re.match(r'^(#{1,3})\s+(.*)$', l)
        if m:
            cap, ten = len(m.group(1)), m.group(2).strip()
            if cap == 1 and first_h1:
                first_h1 = False
                body.append(para(run(ten, bold=True, size=24, color='9C7A3C', caps=True), align='center', before=2400, after=200))
                i += 1
                k = 0
                while i < len(lines) and lines[i].strip() and not lines[i].startswith('#'):
                    t = lines[i].strip()
                    body.append(para(inline(t, bold=(k != 1), size=(36 if k == 0 else 24), color=MAU), align='center', after=160))
                    k += 1
                    i += 1
                continue
            if cap == 1:
                mm = re.match(r'^(Chương \d+)\.\s*(.*)$', ten)
                if mm:
                    body.append(para(run(mm.group(1).upper(), bold=True, size=20, color='9C7A3C'), page_break=True, keep_next=True, after=60))
                    body.append(para(run(mm.group(2), bold=True, size=32, color=MAU), style='Heading1', keep_next=True, after=240))
                else:
                    body.append(para(run(ten, bold=True, size=32, color=MAU), style='Heading1', page_break=True, keep_next=True, after=240))
            elif cap == 2:
                body.append(para(run(ten, bold=True, size=26, color=MAU), style='Heading2', keep_next=True, before=240, after=120))
            else:
                body.append(para(run(ten, bold=True, size=24), style='Heading3', keep_next=True, before=200, after=80))
            i += 1
            continue
        mm = re.match(r'^\d+\.\s+(.*)$', l)
        if mm:
            body.append(para(inline(mm.group(1)), num=True, after=100, align='both'))
        else:
            body.append(para(inline(l), after=140, align='both'))
        i += 1
    return ''.join(body)


DOC = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
       '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" '
       'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:body>%s'
       '<w:sectPr><w:footerReference w:type="default" r:id="rIdF"/><w:pgSz w:w="11906" w:h="16838"/>'
       '<w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="567" w:footer="567" w:gutter="0"/></w:sectPr>'
       '</w:body></w:document>')
STYLES = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
          '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
          '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="{f}" w:hAnsi="{f}" w:cs="{f}" w:eastAsia="{f}"/>'
          '<w:sz w:val="24"/><w:szCs w:val="24"/><w:lang w:val="vi-VN"/></w:rPr></w:rPrDefault>'
          '<w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="312" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
          '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'
          '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr></w:style>'
          '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:outlineLvl w:val="1"/></w:pPr></w:style>'
          '<w:style w:type="paragraph" w:styleId="Heading3"><w:name w:val="heading 3"/><w:basedOn w:val="Normal"/><w:pPr><w:keepNext/><w:outlineLvl w:val="2"/></w:pPr></w:style>'
          '</w:styles>').replace('{f}', FONT)
NUMBERING = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
             '<w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="decimal"/>'
             '<w:lvlText w:val="%1."/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="567" w:hanging="397"/></w:pPr></w:lvl></w:abstractNum>'
             '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>')
FOOTER = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
          '<w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:p><w:pPr><w:jc w:val="center"/></w:pPr>'
          '<w:r><w:rPr><w:sz w:val="18"/></w:rPr><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:rPr><w:sz w:val="18"/></w:rPr><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r>'
          '<w:r><w:rPr><w:sz w:val="18"/></w:rPr><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:sz w:val="18"/></w:rPr><w:t>1</w:t></w:r>'
          '<w:r><w:rPr><w:sz w:val="18"/></w:rPr><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>')
CT = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
      '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
      '<Default Extension="xml" ContentType="application/xml"/>'
      '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
      '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
      '<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>'
      '<Override PartName="/word/footer1.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.footer+xml"/>'
      '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
      '</Types>')
RELS = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'
        '</Relationships>')
DOC_RELS = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rIdS" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
            '<Relationship Id="rIdN" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>'
            '<Relationship Id="rIdF" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/footer" Target="footer1.xml"/>'
            '</Relationships>')
CORE = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '
        'xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Luận Bát Tự tổng quan</dc:title></cp:coreProperties>')


def main(argv=None):
    argv = argv or sys.argv[1:]
    if len(argv) != 2:
        print('Cách dùng: python3 xuat_docx.py bai_luan.md ten_tep.docx')
        return 2
    md = open(argv[0], encoding='utf-8').read()
    with zipfile.ZipFile(argv[1], 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml', CT)
        z.writestr('_rels/.rels', RELS)
        z.writestr('word/_rels/document.xml.rels', DOC_RELS)
        z.writestr('word/document.xml', DOC % convert(md))
        z.writestr('word/styles.xml', STYLES)
        z.writestr('word/numbering.xml', NUMBERING)
        z.writestr('word/footer1.xml', FOOTER)
        z.writestr('docProps/core.xml', CORE)
    print('Đã xuất %s (%s)' % (argv[1], VERSION))
    return 0


if __name__ == '__main__':
    sys.exit(main())
