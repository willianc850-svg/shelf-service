/* export.js — exportar/importar a coleção e a lista de desejos.
   Formatos: JSON (backup completo, com fotos), CSV (planilha) e PDF (catálogo pra mostrar).
   "Exportar tudo" empacota os três + as fotos soltas num .zip. */

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function todayStamp() {
  return new Date().toISOString().slice(0, 10);
}

const CSV_COLUMNS = [
  ['miniature.brand', 'csv.miniBrand'],
  ['miniature.scale', 'csv.scale'],
  ['miniature.tags', 'csv.tags'],
  ['miniature.releaseYear', 'csv.releaseYear'],
  ['miniature.condition', 'csv.condition'],
  ['miniature.pricePaid', 'csv.pricePaid'],
  ['miniature.acquisitionDate', 'csv.acqDate'],
  ['miniature.acquisitionPlace', 'csv.acqPlace'],
  ['miniature.priority', 'csv.priority'],
  ['miniature.estimatedPrice', 'csv.estPrice'],
  ['realCar.brand', 'csv.realBrand'],
  ['realCar.model', 'csv.realModel'],
  ['realCar.modelYear', 'csv.modelYear'],
  ['realCar.engine', 'csv.engine'],
  ['realCar.horsepower', 'csv.hp'],
  ['realCar.torque', 'csv.torque'],
  ['realCar.topSpeed', 'csv.top'],
  ['realCar.zeroToHundred', 'csv.zero'],
  ['realCar.bodyType', 'csv.body'],
  ['realCar.otherSpecs', 'csv.other'],
  ['purchaseLink', 'csv.link'],
  ['notes', 'csv.notes'],
];

function csvCell(path, value) {
  if (path === 'miniature.condition') {
    return I18n.optionLabel(value, 'cond', I18n.CONDITION_KEYS, I18n.LEGACY_CONDITION);
  }
  if (path === 'miniature.priority') {
    return I18n.optionLabel(value, 'pri', I18n.PRIORITY_KEYS, I18n.LEGACY_PRIORITY);
  }
  if (path === 'miniature.tags') {
    return Array.isArray(value) ? value.filter(Boolean).join(', ') : value;
  }
  return value;
}

function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj) ?? '';
}

function csvEscape(value) {
  const s = String(value ?? '');
  if (/[",\n;]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

const Exporter = {
  toCSV(items) {
    const header = CSV_COLUMNS.map(([, key]) => csvEscape(t(key))).join(',');
    const rows = items.map((item) => CSV_COLUMNS.map(([path]) => csvEscape(csvCell(path, getPath(item, path)))).join(','));
    return '\uFEFF' + [header, ...rows].join('\n');
  },

  downloadJSON(items, baseName) {
    const payload = { exportedAt: new Date().toISOString(), app: 'Shelf Service', items };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    triggerDownload(blob, `${baseName}-${todayStamp()}.json`);
  },

  downloadCSV(items, baseName) {
    const blob = new Blob([this.toCSV(items)], { type: 'text/csv;charset=utf-8' });
    triggerDownload(blob, `${baseName}-${todayStamp()}.csv`);
  },

  async buildPDF(items, title) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 40;
    let y = margin;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.text(title, margin, y);
    y += 16;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(120);
    const dateLocale = I18n.lang === 'en' ? 'en-US' : 'pt-BR';
    doc.text(t('pdf.count', { n: items.length, date: new Date().toLocaleDateString(dateLocale) }), margin, y);
    doc.setTextColor(20);
    y += 24;

    for (const item of items) {
      const blockHeight = 130;
      if (y + blockHeight > doc.internal.pageSize.getHeight() - margin) {
        doc.addPage();
        y = margin;
      }
      const photo = item.miniature?.photos?.[0];
      const imgSize = 90;
      if (photo) {
        try {
          doc.addImage(photo, 'JPEG', margin, y, imgSize, imgSize, undefined, 'FAST');
        } catch {
          try { doc.addImage(photo, 'PNG', margin, y, imgSize, imgSize, undefined, 'FAST'); } catch {}
        }
      } else {
        doc.setDrawColor(210);
        doc.rect(margin, y, imgSize, imgSize);
      }

      const textX = margin + imgSize + 16;
      let ty = y + 12;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(13);
      const miniTitle = [item.miniature?.brand, item.miniature?.scale].filter(Boolean).join(' · ') || t('pdf.miniature');
      doc.text(miniTitle, textX, ty);
      ty += 16;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      const realCarLine = [item.realCar?.brand, item.realCar?.model, item.realCar?.modelYear].filter(Boolean).join(' ');
      if (realCarLine) { doc.text(realCarLine, textX, ty); ty += 14; }

      const specsLine = [
        item.realCar?.engine && `${t('pdf.engine')}: ${item.realCar.engine}`,
        item.realCar?.horsepower && `${t('pdf.hp')}: ${item.realCar.horsepower}`,
      ].filter(Boolean).join('   ');
      if (specsLine) {
        const specLines = doc.splitTextToSize(specsLine, pageW - textX - margin);
        doc.text(specLines, textX, ty);
        ty += 14 * specLines.length;
      }

      if (item.purchaseLink) {
        doc.setTextColor(30, 90, 200);
        doc.textWithLink(t('pdf.link'), textX, ty, { url: item.purchaseLink });
        doc.setTextColor(20);
        ty += 14;
      }

      if (item.notes) {
        const lines = doc.splitTextToSize(item.notes, pageW - textX - margin);
        doc.text(lines.slice(0, 3), textX, ty);
      }

      y += blockHeight;
    }

    return doc;
  },

  async downloadPDF(items, title, baseName) {
    const doc = await this.buildPDF(items, title);
    doc.save(`${baseName}-${todayStamp()}.pdf`);
  },

  async downloadZipAll({ cars, wishlist }) {
    const zip = new window.JSZip();
    zip.file(`${t('zip.cars')}.json`, JSON.stringify({ exportedAt: new Date().toISOString(), items: cars }, null, 2));
    zip.file(`${t('zip.cars')}.csv`, this.toCSV(cars));
    zip.file(`${t('zip.wish')}.json`, JSON.stringify({ exportedAt: new Date().toISOString(), items: wishlist }, null, 2));
    zip.file(`${t('zip.wish')}.csv`, this.toCSV(wishlist));

    try {
      const pdfCars = await this.buildPDF(cars, t('export.carsTitle'));
      zip.file(`${t('zip.cars')}.pdf`, pdfCars.output('blob'));
    } catch (e) { /* segue sem o pdf se algo falhar */ }
    try {
      const pdfWish = await this.buildPDF(wishlist, t('export.wishTitle'));
      zip.file(`${t('zip.wish')}.pdf`, pdfWish.output('blob'));
    } catch (e) {}

    const photosFolder = zip.folder(t('zip.photos'));
    let photoIndex = 1;
    [...cars, ...wishlist].forEach((item) => {
      (item.miniature?.photos || []).forEach((photo) => {
        const m = /^data:image\/(\w+);base64,(.*)$/.exec(photo || '');
        if (!m) return;
        const ext = m[1] === 'jpeg' ? 'jpg' : m[1];
        photosFolder.file(`foto-${String(photoIndex).padStart(3, '0')}.${ext}`, m[2], { base64: true });
        photoIndex += 1;
      });
    });

    const blob = await zip.generateAsync({ type: 'blob' });
    triggerDownload(blob, `${t('zip.backup')}-${todayStamp()}.zip`);
  },

  async importJSONFile(file) {
    const text = await file.text();
    const parsed = JSON.parse(text);
    const items = Array.isArray(parsed) ? parsed : parsed.items;
    if (!Array.isArray(items)) throw new Error(t('import.badFile'));
    return items;
  },
};
