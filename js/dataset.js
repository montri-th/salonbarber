/**
 * CityMETER · Salon and Barber — what belongs to this dataset. Everything else in js/ is the code of the demo kind
 * (“branded shops”, docs/new-demo/STARTER.md of the demo hub) and reads its words from here.
 */

/** Identity. `key` is the dataset's name in the address (`d=`), a proposal until the dataset registry declares it. */
export const DATASET = Object.freeze({
  key: "salonBarber",
  nameEn: "Salon and Barber",
  nameTh: "ร้านทำผมและบาร์เบอร์",
  nounTh: "ร้านทำผม",
  nounEn: "hair salons and barbers",
  footName: "Salon and Barber Thailand",
  sourceTh: 'ชีตวิจัย CityMETER',
  sourceEn: 'CityMETER research register',
  repository: 'https://github.com/montri-th/salonbarber',
});

/** The name the page uses to remember the reader's theme for this demo (index.html data-theme-key). */
export const THEME_KEY = "citymeter-salonbarber-theme";

/**
 * Groups of the page, in the order of the categorical series (series.01–.06): built by scripts/build-data.py from the
 * research master's own values (scripts/dataset.json `segments`). Thai is the source text (English: js/lang-en.js).
 */
export const SEGMENTS = Object.freeze({
  regional: "ร้านทำผมในภูมิภาค",
  barber: "บาร์เบอร์และร้านตัดผมชาย",
  specialist: "ร้านเฉพาะทาง (ญี่ปุ่น เกาหลี ทำสี)",
  family: "ร้านตัดผมเด็กและตัดผมด่วน",
  salon: "ร้านทำผม",
  other: "ร้านอื่นในทะเบียน",
});

/** Short Thai labels for dense surfaces (matrix columns, chips). */
export const SEGMENT_SHORT = Object.freeze({
  regional: "ภูมิภาค",
  barber: "บาร์เบอร์",
  specialist: "เฉพาะทาง",
  family: "เด็กและด่วน",
  salon: "ร้านทำผม",
  other: "อื่น ๆ",
  __unclassified__: 'ยังไม่จัดกลุ่ม',
});

/** The area context the overview reads from CityMETER · Administrative Area (js/trend-view.js). */
export const CONTEXT = Object.freeze({"kind": "pack", "measure": "population", "th": "คนในทะเบียน", "en": "Registered population", "sourceTh": "ทะเบียนราษฎร (CityMETER production)", "sourceEn": "civil register (CityMETER production)", "unitTh": "คน", "grainTh": "รายเดือน", "path": "../administrativearea/data/trend/population-pack/<CODE>.json"});
