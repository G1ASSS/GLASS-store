import QRCode from "qrcode";
import { formatPrice } from "@/lib/sample-data";

export interface ReceiptLineItem {
  title: string;
  quantity: number;
  amountLabel: string;
}

export interface ReceiptData {
  orderId: string;
  dateLabel: string;
  stampDateLabel: string;
  customerName: string;
  paymentMethodName: string;
  transactionNo?: string;
  totalMMK: number;
  subtotalLabel?: string;
  discountLabel?: string;
  promoCode?: string;
  deliveryFeeLabel?: string;
  shippingLabel?: string;
  items: ReceiptLineItem[];
}

export interface QrMatrix {
  size: number;
  path: string;
  cells: boolean[][];
}

const DISPLAY_FONT =
  "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', Roboto, 'Noto Sans Myanmar', 'Myanmar Text', sans-serif";
const MONO_FONT =
  "'SF Mono', ui-monospace, Menlo, Monaco, Consolas, 'Noto Sans Myanmar', 'Myanmar Text', monospace";

/** Build the QR matrix, SVG path, and 2D lookup grid from a tracking URL. */
export function buildQrMatrix(value: string): QrMatrix {
  const qr = QRCode.create(value, { errorCorrectionLevel: "M" });
  const size = qr.modules.size;
  const cells: boolean[][] = [];
  let path = "";

  for (let row = 0; row < size; row++) {
    const rowCells: boolean[] = [];
    for (let col = 0; col < size; col++) {
      const dark = Boolean(qr.modules.get(row, col));
      rowCells.push(dark);
      if (dark) {
        path += `M${col},${row}h1v1h-1z`;
      }
    }
    cells.push(rowCells);
  }

  return { size, path, cells };
}

function fitText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  const ellipsis = "...";
  let trimmed = text;
  while (
    trimmed.length > 0 &&
    ctx.measureText(`${trimmed}${ellipsis}`).width > maxWidth
  ) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed ? `${trimmed}${ellipsis}` : "";
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
      current = word;
      if (lines.length === maxLines - 1) {
        // Fit remainder onto final allowed line.
        const remainingWords = words.slice(i);
        lines.push(fitText(ctx, remainingWords.join(" "), maxWidth));
        return lines;
      }
    } else {
      lines.push(fitText(ctx, word, maxWidth));
      current = "";
      if (lines.length === maxLines) return lines;
    }
  }

  if (current) {
    lines.push(
      lines.length === maxLines - 1 ? fitText(ctx, current, maxWidth) : current
    );
  }

  return lines.slice(0, maxLines);
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawThermalPaperPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  bodyH: number,
  toothH: number,
  toothCount: number
) {
  const toothW = w / toothCount;
  const bottomY = y + bodyH;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.lineTo(x + w, bottomY);

  for (let i = toothCount; i > 0; i--) {
    const midX = x + (i - 0.5) * toothW;
    const prevX = x + (i - 1) * toothW;
    ctx.lineTo(midX, bottomY + toothH);
    ctx.lineTo(prevX, bottomY);
  }

  ctx.closePath();
}

function drawDashedDivider(
  ctx: CanvasRenderingContext2D,
  x1: number,
  x2: number,
  y: number
) {
  ctx.save();
  ctx.strokeStyle = "#d4d4d8";
  ctx.lineWidth = 1;
  ctx.setLineDash([4, 3]);
  ctx.beginPath();
  ctx.moveTo(x1, y + 0.5);
  ctx.lineTo(x2, y + 0.5);
  ctx.stroke();
  ctx.restore();
}

/**
 * Render the thermal receipt to a high-DPI (3x) PNG Blob containing brand
 * header, customer & payment info, PAID stamp, line items, delivery fee,
 * grand total, and a scannable tracking QR code.
 */
export async function renderReceiptToPngBlob(
  receipt: ReceiptData,
  trackingUrl: string
): Promise<Blob> {
  const SCALE = 3;
  const CANVAS_W = 408;
  const PAD_X = 28;
  const PAPER_TOP = 24;
  const PAPER_W = CANVAS_W - PAD_X * 2;
  const INNER_PAD = 22;
  const LEFT = PAD_X + INNER_PAD;
  const RIGHT = PAD_X + PAPER_W - INNER_PAD;
  const CONTENT_W = RIGHT - LEFT;
  const TOOTH_H = 10;
  const TOOTH_COUNT = 32;
  const BOTTOM_PAD = 28;

  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  if (!measureCtx) {
    throw new Error("Unable to initialize canvas context");
  }

  // Pre-measure wrapped line items so dynamic receipt heights never clip.
  const preparedItems = receipt.items.map((item) => {
    measureCtx.font = `600 10.5px ${MONO_FONT}`;
    const amtW = measureCtx.measureText(item.amountLabel).width;
    const maxTitleW = Math.max(80, CONTENT_W - amtW - 14);
    const lines = wrapText(
      measureCtx,
      `${item.quantity}X ${item.title}`,
      maxTitleW,
      2
    );
    return {
      lines,
      amountLabel: item.amountLabel,
    };
  });

  const summaryRows: Array<{
    label: string;
    value: string;
    color: string;
    bold?: boolean;
  }> = [];

  if (receipt.subtotalLabel) {
    summaryRows.push({
      label: "Subtotal",
      value: receipt.subtotalLabel,
      color: "#52525b",
    });
  }
  if (receipt.discountLabel) {
    summaryRows.push({
      label: receipt.promoCode
        ? `Discount (${receipt.promoCode})`
        : "Discount",
      value: receipt.discountLabel,
      color: "#dc2626",
      bold: true,
    });
  }
  if (receipt.shippingLabel) {
    summaryRows.push({
      label: receipt.deliveryFeeLabel ?? "Delivery Fee",
      value: receipt.shippingLabel,
      color: receipt.shippingLabel.startsWith("FREE") ? "#047857" : "#3f3f46",
      bold: true,
    });
  }

  const itemsHeight = preparedItems.reduce(
    (sum, item) => sum + item.lines.length * 14 + 6,
    0
  );
  const summaryHeight =
    summaryRows.length > 0 ? summaryRows.length * 17 + 18 : 0;

  const paperBodyH =
    22 +
    42 +
    14 +
    18 +
    54 +
    14 +
    itemsHeight +
    4 +
    14 +
    summaryHeight +
    28 +
    18 +
    126 +
    22;

  const totalH = PAPER_TOP + paperBodyH + TOOTH_H + BOTTOM_PAD;

  const canvas = document.createElement("canvas");
  canvas.width = CANVAS_W * SCALE;
  canvas.height = totalH * SCALE;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Unable to acquire 2D rendering context");
  }

  ctx.scale(SCALE, SCALE);
  ctx.textBaseline = "top";
  ctx.textAlign = "left";

  // Studio Backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, totalH);
  bgGrad.addColorStop(0, "#efece6");
  bgGrad.addColorStop(1, "#e2dfd7");
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, CANVAS_W, totalH);

  // Soft studio highlight behind the slip
  const glow = ctx.createRadialGradient(
    CANVAS_W / 2,
    PAPER_TOP + 90,
    20,
    CANVAS_W / 2,
    PAPER_TOP + 120,
    240
  );
  glow.addColorStop(0, "rgba(255, 255, 255, 0.55)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CANVAS_W, totalH);

  // Thermal Paper Sheet + Shadow
  ctx.save();
  drawThermalPaperPath(
    ctx,
    PAD_X,
    PAPER_TOP,
    PAPER_W,
    paperBodyH,
    TOOTH_H,
    TOOTH_COUNT
  );
  ctx.shadowColor = "rgba(15, 23, 42, 0.16)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = "#fcfcfa";
  ctx.fill();
  ctx.restore();

  // Subtle top printer-feed shade
  ctx.save();
  drawThermalPaperPath(
    ctx,
    PAD_X,
    PAPER_TOP,
    PAPER_W,
    paperBodyH,
    TOOTH_H,
    TOOTH_COUNT
  );
  ctx.clip();
  const topShade = ctx.createLinearGradient(0, PAPER_TOP, 0, PAPER_TOP + 16);
  topShade.addColorStop(0, "rgba(0, 0, 0, 0.06)");
  topShade.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = topShade;
  ctx.fillRect(PAD_X, PAPER_TOP, PAPER_W, 16);
  ctx.restore();

  let y = PAPER_TOP + 22;

  // 1. Brand Header
  ctx.fillStyle = "#09090b";
  ctx.font = `800 13px ${DISPLAY_FONT}`;
  ctx.fillText("G1ASS STORE", LEFT, y);

  ctx.fillStyle = "#71717a";
  ctx.font = `500 9.5px ${MONO_FONT}`;
  ctx.fillText("DIGITAL ORDER RECEIPT", LEFT, y + 18);

  // G1 Monogram Badge
  drawRoundedRectPath(ctx, RIGHT - 28, y, 28, 28, 7);
  ctx.fillStyle = "#09090b";
  ctx.fill();
  ctx.save();
  ctx.fillStyle = "#dfc5a4";
  ctx.font = `900 11px ${DISPLAY_FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("G1", RIGHT - 14, y + 14.5);
  ctx.restore();

  y += 42;
  drawDashedDivider(ctx, LEFT, RIGHT, y);
  y += 14;

  // 2. Customer + Payment Row
  ctx.font = `600 9.5px ${MONO_FONT}`;
  ctx.fillStyle = "#52525b";
  const rawPay = `${receipt.paymentMethodName}${
    receipt.transactionNo ? ` · ${receipt.transactionNo}` : ""
  }`.toUpperCase();
  const payLabel = fitText(ctx, rawPay, CONTENT_W * 0.48);
  const payWidth = ctx.measureText(payLabel).width;

  ctx.save();
  ctx.textAlign = "right";
  ctx.fillText(payLabel, RIGHT, y);
  ctx.restore();

  const custLabel = fitText(
    ctx,
    `CUSTOMER: ${receipt.customerName}`.toUpperCase(),
    Math.max(90, CONTENT_W - payWidth - 10)
  );
  ctx.fillText(custLabel, LEFT, y);

  y += 18;

  // 3. Hero Total + Tilted Red PAID Stamp
  const totalText = formatPrice(receipt.totalMMK, "MMK");
  let heroFontSize = 24;
  ctx.font = `800 ${heroFontSize}px ${DISPLAY_FONT}`;
  while (
    heroFontSize > 16 &&
    ctx.measureText(totalText).width > CONTENT_W - 96
  ) {
    heroFontSize -= 2;
    ctx.font = `800 ${heroFontSize}px ${DISPLAY_FONT}`;
  }
  ctx.fillStyle = "#09090b";
  ctx.fillText(totalText, LEFT, y + (24 - heroFontSize) * 0.35);

  ctx.fillStyle = "#71717a";
  ctx.font = `500 9px ${MONO_FONT}`;
  ctx.fillText(
    fitText(
      ctx,
      `${receipt.dateLabel} · ORDER CONFIRMED`.toUpperCase(),
      CONTENT_W - 96
    ),
    LEFT,
    y + 31
  );

  // Tilted PAID Stamp
  ctx.save();
  ctx.translate(RIGHT - 43, y + 20);
  ctx.rotate((-10 * Math.PI) / 180);
  drawRoundedRectPath(ctx, -42, -17, 84, 34, 6);
  ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
  ctx.fill();
  ctx.strokeStyle = "#dc2626";
  ctx.lineWidth = 1.6;
  ctx.setLineDash([4, 2.5]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#dc2626";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `900 13.5px ${MONO_FONT}`;
  ctx.fillText("PAID", 0, -5);
  ctx.font = `700 7.5px ${MONO_FONT}`;
  ctx.fillText(receipt.stampDateLabel.toUpperCase(), 0, 9.5);
  ctx.restore();

  y += 54;
  drawDashedDivider(ctx, LEFT, RIGHT, y);
  y += 14;

  // 4. Line Items
  for (const item of preparedItems) {
    ctx.font = `600 10.5px ${MONO_FONT}`;
    ctx.fillStyle = "#27272a";
    item.lines.forEach((line, idx) => {
      ctx.fillText(line, LEFT, y + idx * 14);
    });

    ctx.save();
    ctx.fillStyle = "#3f3f46";
    ctx.font = `500 10.5px ${MONO_FONT}`;
    ctx.textAlign = "right";
    ctx.fillText(item.amountLabel, RIGHT, y);
    ctx.restore();

    y += item.lines.length * 14 + 6;
  }

  y += 4;
  drawDashedDivider(ctx, LEFT, RIGHT, y);
  y += 14;

  // 5. Subtotal, Discount & Delivery Fee
  if (summaryRows.length > 0) {
    for (const row of summaryRows) {
      ctx.font = `500 10px ${MONO_FONT}`;
      ctx.fillStyle = row.color === "#dc2626" ? "#dc2626" : "#52525b";
      ctx.fillText(fitText(ctx, row.label, CONTENT_W * 0.6), LEFT, y);

      ctx.save();
      ctx.font = `${row.bold ? "600" : "500"} 10px ${MONO_FONT}`;
      ctx.fillStyle = row.color;
      ctx.textAlign = "right";
      ctx.fillText(row.value, RIGHT, y);
      ctx.restore();

      y += 17;
    }

    y += 4;
    drawDashedDivider(ctx, LEFT, RIGHT, y);
    y += 14;
  }

  // 6. GRAND TOTAL
  ctx.fillStyle = "#09090b";
  ctx.font = `800 12px ${MONO_FONT}`;
  ctx.fillText("GRAND TOTAL", LEFT, y);

  ctx.save();
  ctx.textAlign = "right";
  ctx.fillText(totalText, RIGHT, y);
  ctx.restore();

  y += 28;

  // 7. Footer + Crisp Scannable QR Code
  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#71717a";
  ctx.font = `600 8.5px ${MONO_FONT}`;
  ctx.fillText("THANK YOU FOR SHOPPING WITH G1ASS STORE!", CANVAS_W / 2, y);
  ctx.restore();

  y += 18;

  const qrCardSize = 116;
  const qrCardX = CANVAS_W / 2 - qrCardSize / 2;
  drawRoundedRectPath(ctx, qrCardX, y, qrCardSize, qrCardSize, 12);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.strokeStyle = "#e4e4e7";
  ctx.lineWidth = 1;
  ctx.stroke();

  const qrMatrix = buildQrMatrix(trackingUrl);
  const modulePx = Math.max(2, Math.floor(98 / qrMatrix.size));
  const qrDrawSize = modulePx * qrMatrix.size;
  const qrOriginX = Math.round(qrCardX + (qrCardSize - qrDrawSize) / 2);
  const qrOriginY = Math.round(y + (qrCardSize - qrDrawSize) / 2);

  ctx.fillStyle = "#111827";
  for (let row = 0; row < qrMatrix.size; row++) {
    for (let col = 0; col < qrMatrix.size; col++) {
      if (!qrMatrix.cells[row]?.[col]) continue;
      ctx.fillRect(
        qrOriginX + col * modulePx,
        qrOriginY + row * modulePx,
        modulePx,
        modulePx
      );
    }
  }

  y += 126;

  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#71717a";
  ctx.font = `700 8.5px ${MONO_FONT}`;
  ctx.fillText(`SCAN TO TRACK · ${receipt.orderId}`.toUpperCase(), CANVAS_W / 2, y);
  ctx.restore();

  return await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
        } else {
          reject(new Error("Failed to export receipt PNG"));
        }
      },
      "image/png",
      1
    );
  });
}

/**
 * Trigger a photo save for the customer: uses the native mobile Share Sheet
 * (Save Image -> Photos) on touch devices when available over HTTPS, falling
 * back cleanly to direct PNG download everywhere else.
 */
export async function saveReceiptPhoto(
  receipt: ReceiptData,
  trackingUrl: string
): Promise<"saved" | "cancelled"> {
  const blob = await renderReceiptToPngBlob(receipt, trackingUrl);
  const safeOrderId = receipt.orderId.replace(/[^a-zA-Z0-9_-]/g, "");
  const fileName = `G1ASS-Receipt-${safeOrderId || "Order"}.png`;

  const isTouchDevice =
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches;

  if (isTouchDevice && typeof navigator !== "undefined" && navigator.canShare) {
    try {
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `G1ASS Store Receipt — ${receipt.orderId}`,
        });
        return "saved";
      }
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") {
        return "cancelled";
      }
      // Fall through to standard file download on non-abort share failures.
    }
  }

  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = fileName;
  anchor.rel = "noopener";
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 15000);
  return "saved";
}

