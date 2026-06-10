/**
 * ───────────────────────────────────────────────────────────────────────────
 *  Cloudinary медиа URL туслах (SDK шаардахгүй, хөнгөн)
 * ───────────────────────────────────────────────────────────────────────────
 *  Зураг/видеогоо Cloudinary руу нэг удаа байршуулаад, доорх `CLOUD`-д өөрийн
 *  "cloud name"-ээ бичнэ. Дараа нь content.ts дотор "public ID"-г тавихад л
 *  болно — дахин build хийх шаардлагагүй, Cloudinary CDN-ээр оновчтой
 *  хэмжээ/форматаар (зураг AVIF/WebP, видео native MP4) хүргэгдэнэ.
 * ───────────────────────────────────────────────────────────────────────────
 */

// Анхдагч (тохируулаагүй) утга — ЭНИЙГ БҮҮ ӨӨРЧИЛ. Зөвхөн доорх CLOUD-г солино.
const PLACEHOLDER = "YOUR_CLOUD_NAME";

// 👉 Энд өөрийн Cloudinary "cloud name"-ээ бичнэ үү:
export const CLOUD: string = "dwrpebxif";

/** Cloud name тохируулсан эсэх (placeholder хэвээр бол false). */
export const cldConfigured = CLOUD !== PLACEHOLDER && CLOUD.length > 0;

/* ── Зураг ─────────────────────────────────────────────────────────────── */
const baseImage = (transform: string, id: string) =>
  `https://res.cloudinary.com/${CLOUD}/image/upload/${transform}/${id}`;

/** Нэг өргөнтэй оновчтой зураг (автомат формат + чанар). */
export const cldSrc = (id: string, w: number) =>
  baseImage(`f_auto,q_auto,c_limit,w_${w}`, id);

/** Бүдэг жижиг LQIP (blur-up) — ачаалахаас өмнө харагдах суурь. */
export const cldLqip = (id: string) =>
  baseImage(`e_blur:1000,q_1,f_auto,w_40`, id);

/** Responsive srcset — браузер дэлгэцэндээ тохирох хэмжээг сонгоно. */
export const cldSrcSet = (id: string) =>
  [480, 768, 1080, 1600].map((w) => `${cldSrc(id, w)} ${w}w`).join(", ");

/* ── Видео (native MP4) ────────────────────────────────────────────────── */
const baseVideo = (transform: string, id: string) =>
  `https://res.cloudinary.com/${CLOUD}/video/upload/${transform}/${id}`;

/** Оновчтой MP4 эх сурвалж — өргөнийг 1280px-д хязгаарлаж дата хэмнэнэ. */
export const cldVideo = (id: string) =>
  `${baseVideo("q_auto,c_limit,w_1280", id)}.mp4`;

/** Видеоны төлөөлөл кадраас үүсгэсэн poster зураг (so_auto — хоосон/хар
 *  эхний кадрын оронд агуулгатай кадрыг автоматаар сонгоно). */
export const cldVideoPoster = (id: string) =>
  `${baseVideo("so_auto,f_auto,q_auto,c_limit,w_1280", id)}.jpg`;
