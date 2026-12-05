import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { qrText } from "@/lib/patient-store";

// Draws the patient's QR code. It only contains "LIFELINK:<id>".
export function useQrImage(id: string) {
  const [src, setSrc] = useState("");
  useEffect(() => {
    // QR colours are fixed (dark on white) so every scanner can read them.
    QRCode.toDataURL(qrText(id), { width: 600, margin: 2, color: { dark: "#0b1530", light: "#ffffff" } }).then(setSrc);
  }, [id]);
  return src;
}

export function MedicalQr({ id, name }: { id: string; name: string }) {
  const src = useQrImage(id);
  return src ? (
    <img src={src} alt={`Medical QR code for ${name}`} className="aspect-square w-full max-w-64 rounded-2xl bg-card" />
  ) : (
    <div className="aspect-square w-full max-w-64 animate-pulse rounded-2xl bg-muted" />
  );
}
