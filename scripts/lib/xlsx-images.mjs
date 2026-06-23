import AdmZip from "adm-zip";
import { XMLParser } from "fast-xml-parser";

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

function asArray(x) {
  if (x === undefined || x === null) return [];
  return Array.isArray(x) ? x : [x];
}

/**
 * Maps each sheet name to { rowIndex: [zipPathToMediaFile, ...] } by walking the
 * OOXML drawing anchors (xdr:from > xdr:row) and resolving them through the
 * drawing/worksheet relationship files. Row indices line up 1:1 with the
 * 0-indexed rows produced by xlsx's sheet_to_json({header:1}).
 */
export function loadImageMap(xlsxPath) {
  const zip = new AdmZip(xlsxPath);

  const readEntry = (name) => {
    const entry = zip.getEntry(name);
    if (!entry) return null;
    return entry.getData().toString("utf8");
  };

  const readMediaBuffer = (zipPath) => {
    const entry = zip.getEntry(zipPath);
    return entry ? entry.getData() : null;
  };

  const workbook = parser.parse(readEntry("xl/workbook.xml"));
  const sheets = asArray(workbook.workbook.sheets.sheet);

  const workbookRels = parser.parse(readEntry("xl/_rels/workbook.xml.rels"));
  const relMap = {};
  for (const r of asArray(workbookRels.Relationships.Relationship)) {
    relMap[r["@_Id"]] = r["@_Target"];
  }

  const result = {};

  for (const s of sheets) {
    const name = s["@_name"];
    const rId = s["@_r:id"];
    const target = relMap[rId];
    if (!target) continue;

    const sheetBase = target.split("/").pop();
    const sheetRelsXml = readEntry(`xl/worksheets/_rels/${sheetBase}.rels`);
    if (!sheetRelsXml) continue;

    const sheetRels = parser.parse(sheetRelsXml);
    const sRelList = asArray(sheetRels.Relationships.Relationship);
    const drawingRel = sRelList.find((r) => r["@_Type"].endsWith("/drawing"));
    if (!drawingRel) continue;

    const drawingBase = drawingRel["@_Target"].split("/").pop();
    const drawingXml = readEntry(`xl/drawings/${drawingBase}`);
    if (!drawingXml) continue;

    const drawingRelsXml = readEntry(`xl/drawings/_rels/${drawingBase}.rels`);
    const dRelMap = {};
    if (drawingRelsXml) {
      const drawingRels = parser.parse(drawingRelsXml);
      for (const r of asArray(drawingRels.Relationships.Relationship)) {
        dRelMap[r["@_Id"]] = r["@_Target"];
      }
    }

    const drawing = parser.parse(drawingXml);
    const wsDr = drawing["xdr:wsDr"];
    if (!wsDr) continue;

    const rowMap = {};
    for (const anchorType of ["xdr:oneCellAnchor", "xdr:twoCellAnchor"]) {
      for (const anchor of asArray(wsDr[anchorType])) {
        const fromRow = anchor["xdr:from"]?.["xdr:row"];
        if (fromRow === undefined) continue;
        const rowIdx = parseInt(fromRow, 10);
        const blip = anchor["xdr:pic"]?.["xdr:blipFill"]?.["a:blip"];
        const embedId = blip?.["@_r:embed"];
        if (!embedId) continue;
        const mediaTarget = dRelMap[embedId];
        if (!mediaTarget) continue;
        const mediaBase = mediaTarget.split("/").pop();
        const zipPath = `xl/media/${mediaBase}`;
        if (!rowMap[rowIdx]) rowMap[rowIdx] = [];
        rowMap[rowIdx].push(zipPath);
      }
    }
    result[name] = rowMap;
  }

  return { sheetImageRows: result, readMediaBuffer };
}
