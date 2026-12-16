import QRCode from "qrcode";
import { site } from "@/config/site";

const QUIET_ZONE = 2;

function modulesPath(qr: ReturnType<typeof QRCode.create>): string {
  let path = "";

  for (let row = 0; row < qr.modules.size; row += 1) {
    for (let col = 0; col < qr.modules.size; col += 1) {
      if (qr.modules.get(row, col)) {
        path += `M${col} ${row}h1v1h-1z`;
      }
    }
  }

  return path;
}

export function WhatsAppQrCode() {
  const qr = QRCode.create(site.whatsappUrl, { errorCorrectionLevel: "M" });
  const size = qr.modules.size;
  const viewBoxSize = size + QUIET_ZONE * 2;

  return (
    <div
      data-anim="fade-in"
      data-delay="0.1"
      data-duration="0.6"
      className="hidden shrink-0 rounded-xl border border-border-subtle bg-white p-2 sm:block"
    >
      <svg
        role="img"
        aria-label="QR code pour écrire sur WhatsApp"
        viewBox={`${-QUIET_ZONE} ${-QUIET_ZONE} ${viewBoxSize} ${viewBoxSize}`}
        className="h-24 w-24"
      >
        <rect
          x={-QUIET_ZONE}
          y={-QUIET_ZONE}
          width={viewBoxSize}
          height={viewBoxSize}
          fill="#ffffff"
        />
        <path
          d={modulesPath(qr)}
          fill="#0b2a6f"
          shapeRendering="crispEdges"
        />
      </svg>
    </div>
  );
}
