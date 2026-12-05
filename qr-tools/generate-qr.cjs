// Génère le QR code TAHA RESIDENCE (noir & blanc + logo) et une affiche A4 imprimable
const QRCode = require("qrcode");
const fs = require("fs");
const path = require("path");

const URL = "https://www.taharesidencebenin.com/?utm_source=qr&utm_medium=print&utm_campaign=qr_code";
const OUT = path.join(__dirname, "..", "qr-code");
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  // Niveau H = 30% de correction -> le logo central ne gêne pas la lecture
  const qr = QRCode.create(URL, { errorCorrectionLevel: "H" });
  const n = qr.modules.size;
  const m = 4; // marge (quiet zone)
  const total = n + m * 2;
  let rects = "";
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++)
      if (qr.modules.get(x, y)) rects += `<rect x="${x + m}" y="${y + m}" width="1.02" height="1.02"/>`;

  const logoSize = total * 0.22;
  const c = total / 2;
  const qrSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">
<rect width="100%" height="100%" fill="#fff"/>
<g fill="#000">${rects}</g>
<rect x="${c - logoSize / 2 - 0.8}" y="${c - logoSize / 2 - 0.8}" width="${logoSize + 1.6}" height="${logoSize + 1.6}" rx="1.5" fill="#fff"/>
<rect x="${c - logoSize / 2}" y="${c - logoSize / 2}" width="${logoSize}" height="${logoSize}" rx="1.2" fill="#000"/>
<text x="${c}" y="${c + logoSize * 0.17}" text-anchor="middle" font-family="Georgia, 'Playfair Display', serif" font-weight="700" font-size="${logoSize * 0.5}" fill="#fff">TR</text>
</svg>`;
  fs.writeFileSync(path.join(OUT, "qr-taha-residence.svg"), qrSvg);

  const poster = `<!doctype html>
<html lang="fr"><head><meta charset="UTF-8">
<title>Affiche QR - TAHA RESIDENCE</title>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { font-family: Inter, sans-serif; background: #e5e5e5; }
.page { width: 210mm; height: 297mm; margin: 10mm auto; background: #fff; padding: 18mm 16mm;
  display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center;
  border: 0; position: relative; }
.frame { position: absolute; inset: 8mm; border: 1.5mm solid #000; pointer-events: none; }
.frame::after { content: ""; position: absolute; inset: 2mm; border: 0.4mm solid #000; }
.brand { font-family: 'Playfair Display', serif; font-size: 34pt; letter-spacing: 6pt; font-weight: 700; margin-top: 6mm; }
.sub { font-size: 12pt; letter-spacing: 3pt; text-transform: uppercase; margin-top: 3mm; color: #333; }
.cta { font-family: 'Playfair Display', serif; font-size: 30pt; font-weight: 700; }
.cta small { display: block; font-family: Inter, sans-serif; font-size: 12pt; font-weight: 400; margin-top: 3mm; color: #333; }
.qr { width: 120mm; height: 120mm; padding: 4mm; border: 0.6mm solid #000; border-radius: 4mm; }
.qr svg { width: 100%; height: 100%; display: block; }
.steps { display: flex; gap: 8mm; font-size: 10.5pt; color: #222; }
.steps b { display: inline-flex; width: 7mm; height: 7mm; border-radius: 50%; background: #000; color: #fff;
  align-items: center; justify-content: center; margin-right: 2mm; font-size: 9pt; }
.foot { font-size: 11pt; line-height: 1.6; margin-bottom: 4mm; }
.foot .url { font-weight: 600; font-size: 13pt; letter-spacing: .5pt; }
.print-btn { position: fixed; top: 16px; right: 16px; padding: 12px 22px; background: #000; color: #fff;
  border: 0; border-radius: 8px; font: 600 14px Inter, sans-serif; cursor: pointer; }
@media print { body { background: #fff; } .page { margin: 0; } .print-btn { display: none; } }
</style></head>
<body>
<button class="print-btn" onclick="window.print()">Imprimer / PDF</button>
<div class="page">
  <div class="frame"></div>
  <div>
    <div class="brand">TAHA RESIDENCE</div>
    <div class="sub">Guest House · Calavi Bidossessi</div>
  </div>
  <div class="cta">Scannez pour réserver<small>Chambres climatisées & suites familiales dès 8 000 FCFA / nuit</small></div>
  <div class="qr">${qrSvg}</div>
  <div class="steps"><span><b>1</b>Ouvrez l'appareil photo</span><span><b>2</b>Visez le code</span><span><b>3</b>Touchez le lien</span></div>
  <div class="foot">
    <div class="url">www.taharesidencebenin.com</div>
    <div>WhatsApp : +229 01 95 86 20 80 · +229 01 97 69 37 39</div>
  </div>
</div>
</body></html>`;
  fs.writeFileSync(path.join(OUT, "affiche-qr-A4.html"), poster);

  // PNG haute résolution sans logo-texte vectoriel (pour WhatsApp / réseaux)
  await QRCode.toFile(path.join(OUT, "qr-taha-residence-simple.png"), URL, {
    errorCorrectionLevel: "H", width: 1200, margin: 4, color: { dark: "#000000", light: "#ffffff" },
  });
  console.log("OK ->", OUT);
})();
