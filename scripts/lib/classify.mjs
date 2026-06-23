// The source price list is from the old wholesaler ("Торговый дом ИНВОЛЬТ") —
// any leftover brand mention must become the new ELECTROCITY brand, never leak.
function sanitize(text) {
  return text.replace(/инвольт/gi, "ELECTROCITY").replace(/involt/gi, "ELECTROCITY");
}

// Letterhead/contact lines (phone, email, website) from the original price
// list's cover pages — never a real product or category heading.
function isNoiseLine(text) {
  return /@/.test(text) || /www\.\S+\.(kz|com|ru)/i.test(text) || /^тел\.?:?\s*[:+]/i.test(text);
}

function cell(row, idx) {
  if (idx === -1 || idx === undefined) return "";
  const v = row[idx];
  if (v === undefined || v === null) return "";
  return sanitize(String(v).trim());
}

function detectHeaderRow(rows) {
  for (let i = 0; i < Math.min(rows.length, 10); i++) {
    if (rows[i].some((c) => /наимен|описан/i.test(String(c ?? "")))) return i;
  }
  return -1;
}

function looksNumericOrOnRequest(s) {
  return /^-?[\d\s.,]+$/.test(s) || /запрос|заказ|расп/i.test(s);
}

// Model/SKU codes mix letters and digits (often with hyphens or parens around a
// numeric range), unlike broad section headings which are plain descriptive text.
function looksLikeModelCode(name) {
  if (/\([^)]*\d[^)]*\)/.test(name)) return true;
  if (/[A-Za-zА-Яа-яёЁ]\d/.test(name)) return true;
  return (name.match(/\d+/g) || []).length >= 2;
}

function assignColumns(headerRow, sampleRows) {
  const numCols = Math.max(
    headerRow ? headerRow.length : 0,
    ...sampleRows.map((r) => r.length),
    1
  );
  const headers = headerRow || [];
  let nameCol = -1;
  let skuCol = -1;
  let unitCol = -1;
  let weightCol = -1;

  headers.forEach((h, i) => {
    const text = String(h ?? "");
    if (nameCol === -1 && /наимен|описан/i.test(text)) nameCol = i;
    else if (skuCol === -1 && /^код|артикул/i.test(text)) skuCol = i;
    else if (unitCol === -1 && /ед\.?\s*изм|единиц/i.test(text)) unitCol = i;
    else if (weightCol === -1 && /вес/i.test(text)) weightCol = i;
  });

  const reserved = new Set([nameCol, skuCol, unitCol, weightCol]);
  const colStats = {};
  for (let c = 0; c < numCols; c++) {
    if (reserved.has(c)) continue;
    let total = 0;
    let numericLike = 0;
    let textLenSum = 0;
    for (const row of sampleRows) {
      const v = cell(row, c);
      if (!v) continue;
      total += 1;
      if (looksNumericOrOnRequest(v)) numericLike += 1;
      textLenSum += v.length;
    }
    colStats[c] = { total, numericLike, avgLen: total ? textLenSum / total : 0 };
  }

  const priceCols = [];
  let attrCols = [];
  for (const c of Object.keys(colStats).map(Number)) {
    const st = colStats[c];
    if (st.total === 0) continue;
    if (st.numericLike / st.total >= 0.6) priceCols.push(c);
    else attrCols.push(c);
  }

  if (nameCol === -1) {
    let best = -1;
    let bestLen = -1;
    for (const c of attrCols) {
      if (colStats[c].avgLen > bestLen) {
        bestLen = colStats[c].avgLen;
        best = c;
      }
    }
    nameCol = best !== -1 ? best : 0;
    attrCols = attrCols.filter((c) => c !== nameCol);
  }

  const attrLabels = {};
  for (const c of attrCols) {
    attrLabels[c] = (headers[c] && String(headers[c]).trim()) || `Параметр ${c + 1}`;
  }

  return { nameCol, skuCol, unitCol, weightCol, priceCols, attrCols, attrLabels };
}

function classifyRows(rows, startIdx, cols) {
  const introParagraphs = [];
  const products = [];
  let currentSubcategory = null;

  for (let i = startIdx; i < rows.length; i++) {
    const row = rows[i];
    let name = cell(row, cols.nameCol);
    if (name && isNoiseLine(name)) continue;

    if (!name) {
      // Heading text sometimes lands in a different column than the regular
      // name column (e.g. a "№" column repurposed for a section title row).
      // Only treat it as a heading when nothing else in the row is filled,
      // otherwise an ordinary numeric "№" column would get misread as a price.
      const nonEmpty = row.map((_, idx) => cell(row, idx)).filter((v) => v !== "");
      if (
        nonEmpty.length === 1 &&
        !/^-?[\d\s.,]+$/.test(nonEmpty[0]) &&
        !isNoiseLine(nonEmpty[0])
      ) {
        const headingText = nonEmpty[0];
        if (headingText.length > 140 || headingText.includes("\n")) {
          introParagraphs.push(headingText);
        } else {
          currentSubcategory = headingText;
        }
      }
      continue;
    }

    const hasPrice = cols.priceCols.some((c) => cell(row, c) !== "");
    const filledAttrs = cols.attrCols.filter((c) => cell(row, c) !== "");

    if (!hasPrice && filledAttrs.length === 0) {
      if (name.length > 140 || name.includes("\n")) {
        introParagraphs.push(name);
      } else if (looksLikeModelCode(name)) {
        products.push({
          name,
          sku: "",
          unit: "",
          weight: "",
          subcategory: currentSubcategory,
          attributes: {},
          sourceRowIndex: i,
        });
      } else {
        currentSubcategory = name;
      }
      continue;
    }

    const attributes = {};
    for (const c of filledAttrs) {
      attributes[cols.attrLabels[c]] = cell(row, c);
    }

    products.push({
      name,
      sku: cell(row, cols.skuCol),
      unit: cell(row, cols.unitCol),
      weight: cell(row, cols.weightCol),
      subcategory: currentSubcategory,
      attributes,
      sourceRowIndex: i,
    });
  }

  return { introParagraphs, products };
}

export function parseGenericSheet(rows) {
  const headerIdx = detectHeaderRow(rows);
  const startIdx = headerIdx !== -1 ? headerIdx + 1 : 0;
  const headerRow = headerIdx !== -1 ? rows[headerIdx] : null;
  const sampleRows = rows.slice(startIdx, startIdx + 60);
  const cols = assignColumns(headerRow, sampleRows.length ? sampleRows : rows.slice(0, 60));
  return classifyRows(rows, startIdx, cols);
}
