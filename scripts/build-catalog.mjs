import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import XLSX from "xlsx";
import sharp from "sharp";
import { parseGenericSheet } from "./lib/classify.mjs";
import { loadImageMap } from "./lib/xlsx-images.mjs";
import { slugify, uniqueSlug } from "./lib/translit.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const XLSX_PATH = path.join(ROOT, "ПРАЙС Торговый дом ИНВОЛЬТ 2026..xlsx");
const IMAGES_OUT_DIR = path.join(ROOT, "public", "catalog", "images");
const CATALOG_OUT = path.join(ROOT, "data", "catalog.json");
const SEARCH_INDEX_OUT = path.join(ROOT, "public", "catalog", "search-index.json");

const categoryMeta = JSON.parse(
  fs.readFileSync(path.join(ROOT, "data", "category-meta.json"), "utf8")
);

function sanitize(text) {
  return text.replace(/инвольт/gi, "ELECTROCITY").replace(/involt/gi, "ELECTROCITY");
}

function cellText(v) {
  if (v === undefined || v === null) return "";
  return sanitize(String(v).trim());
}

function parsePoleKits(rows) {
  const kits = [];
  let current = null;
  let currentSection = null;
  // Real kit codes are short alphanumeric codes like "П10-1", "КРМ-1", "ПМ-3" —
  // letters immediately followed by digits. Section headings (pole-series titles)
  // also land in column 0 but leave every other column blank.
  const looksLikeKitCode = (s) => /^[A-ZА-ЯЁ]+-?\d/.test(s);

  for (let i = 1; i < rows.length; i++) {
    const row = rows[i];
    const code = cellText(row[0]);
    const col1 = cellText(row[1]);
    const col2Text = cellText(row[2]);
    const col2Raw = row[2];
    const series = cellText(row[4]);

    if (code && looksLikeKitCode(code)) {
      if (current) kits.push(current);
      current = {
        code,
        description: col2Text,
        series,
        section: currentSection,
        components: [],
        sourceRowIndex: i,
      };
    } else if (code && !col1 && !col2Text) {
      currentSection = code;
    } else if (current && col1) {
      const rawQty = typeof col2Raw === "number" ? col2Raw : Number(col2Text.replace(",", "."));
      current.components.push({
        name: col1,
        qty: Number.isFinite(rawQty) ? rawQty : null,
      });
    } else if (current && code) {
      current.components.push({ name: `${code}: ${col2Text}`.trim(), qty: null });
    }
  }
  if (current) kits.push(current);
  return kits;
}

function parseSimpleTwoColumnSheet(rows) {
  const products = [];
  let currentSubcategory = null;
  for (let i = 0; i < rows.length; i++) {
    const name = cellText(rows[i][0]);
    if (!name) continue;
    const value = cellText(rows[i][1]);
    if (!value) {
      currentSubcategory = name;
      continue;
    }
    products.push({
      name,
      sku: "",
      unit: "",
      weight: "",
      subcategory: currentSubcategory,
      attributes: {},
      sourceRowIndex: i,
    });
  }
  return { products };
}

function parseTraverseCompatibility(rows) {
  const entries = [];
  for (let i = 2; i < rows.length; i++) {
    const row = rows[i];
    const traverse = cellText(row[1]);
    if (!traverse) continue;
    entries.push({
      traverse,
      series: cellText(row[2]),
      connection: cellText(row[3]),
      qtyPerUnit: cellText(row[4]),
      poleMark: cellText(row[5]),
      cap: cellText(row[6]),
      poleType: cellText(row[7]),
      analog: cellText(row[9]) || cellText(row[8]),
    });
  }
  return entries;
}

async function processImage(buffer, destSlug) {
  if (!buffer || buffer.length < 200) return null;
  try {
    const fileName = `${destSlug}.webp`;
    const destPath = path.join(IMAGES_OUT_DIR, fileName);
    await sharp(buffer)
      .resize({ width: 1000, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(destPath);
    return `/catalog/images/${fileName}`;
  } catch (err) {
    console.warn(`  ! image failed for ${destSlug}: ${err.message}`);
    return null;
  }
}

async function main() {
  console.log("Reading workbook...");
  const workbook = XLSX.readFile(XLSX_PATH);
  const { sheetImageRows, readMediaBuffer } = loadImageMap(XLSX_PATH);

  fs.mkdirSync(IMAGES_OUT_DIR, { recursive: true });
  fs.mkdirSync(path.dirname(CATALOG_OUT), { recursive: true });

  const usedSlugs = new Set();
  const categories = [];
  const searchIndex = [];
  let totalProducts = 0;
  let totalImages = 0;

  // Pass 1: parse the compatibility-table sheet so it can be merged into its target category.
  const mergeData = {};
  for (const meta of categoryMeta) {
    if (meta.kind !== "compatibilityTable") continue;
    const sheet = workbook.Sheets[meta.sheet];
    if (!sheet) continue;
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
    mergeData[meta.mergeInto] = parseTraverseCompatibility(rows);
  }

  for (const meta of categoryMeta) {
    if (meta.kind === "compatibilityTable") continue; // merged elsewhere, not its own category
    const sheet = workbook.Sheets[meta.sheet];
    if (!sheet) {
      console.warn(`! sheet not found: ${meta.sheet}`);
      continue;
    }
    const rows = XLSX.utils.sheet_to_json(sheet, { header: 1, defval: "" });
    const imageRowMap = sheetImageRows[meta.sheet] || {};

    console.log(`Processing "${meta.sheet}" (${rows.length} rows)...`);

    let parsed;
    if (meta.kind === "poleKits") {
      const kits = parsePoleKits(rows);
      parsed = {
        products: kits.map((kit) => ({
          name: `Комплектация опоры ${kit.code}`,
          sku: kit.code,
          unit: "",
          weight: "",
          subcategory: kit.section || kit.series || null,
          attributes: {
            Назначение: kit.description || "—",
            "Серия/проект": kit.series || "—",
          },
          bom: kit.components,
          sourceRowIndex: kit.sourceRowIndex,
        })),
      };
    } else if (meta.kind === "introOnly") {
      // Sheet is corporate cover-letter prose from the original price list, not
      // structured SKUs — the category page uses the hand-written description
      // in category-meta.json instead of anything scraped from this sheet.
      parsed = { products: [] };
    } else if (meta.kind === "simpleList") {
      parsed = parseSimpleTwoColumnSheet(rows);
    } else {
      parsed = parseGenericSheet(rows);
    }

    const subcategoryOrder = [];
    const subcategorySlugs = new Map();

    const products = [];
    for (const p of parsed.products) {
      let subcategorySlug = null;
      if (p.subcategory) {
        if (!subcategorySlugs.has(p.subcategory)) {
          const base = slugify(p.subcategory) || "razdel";
          subcategorySlugs.set(p.subcategory, base);
          subcategoryOrder.push({ slug: base, name: p.subcategory });
        }
        subcategorySlug = subcategorySlugs.get(p.subcategory);
      }

      const baseSlug = slugify(p.name) || `tovar-${p.sourceRowIndex}`;
      const slug = uniqueSlug(baseSlug, usedSlugs);

      let image = null;
      const imageRefs = imageRowMap[p.sourceRowIndex];
      if (imageRefs && imageRefs.length) {
        const buffer = readMediaBuffer(imageRefs[0]);
        image = await processImage(buffer, slug);
        if (image) totalImages += 1;
      }

      const product = {
        slug,
        name: p.name,
        sku: p.sku || "",
        unit: p.unit || "",
        weight: p.weight || "",
        categorySlug: meta.slug,
        categoryName: meta.name,
        subcategorySlug,
        subcategoryName: p.subcategory || null,
        attributes: p.attributes,
        bom: p.bom || null,
        image,
      };
      products.push(product);
      searchIndex.push({
        slug: product.slug,
        name: product.name,
        sku: product.sku,
        categorySlug: product.categorySlug,
        categoryName: product.categoryName,
      });
    }

    totalProducts += products.length;

    categories.push({
      slug: meta.slug,
      name: meta.name,
      shortDescription: meta.shortDescription,
      icon: meta.icon,
      subcategories: subcategoryOrder,
      compatibilityTable: mergeData[meta.slug] || null,
      productCount: products.length,
      products,
    });

    console.log(`  -> ${products.length} products, ${subcategoryOrder.length} subcategories`);
  }

  fs.writeFileSync(CATALOG_OUT, JSON.stringify({ categories }));
  fs.writeFileSync(SEARCH_INDEX_OUT, JSON.stringify(searchIndex));

  console.log("\nDone.");
  console.log(`Categories: ${categories.length}`);
  console.log(`Products:   ${totalProducts}`);
  console.log(`Images:     ${totalImages}`);
  console.log(`Output:     ${path.relative(ROOT, CATALOG_OUT)}`);
  console.log(`Search idx: ${path.relative(ROOT, SEARCH_INDEX_OUT)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
