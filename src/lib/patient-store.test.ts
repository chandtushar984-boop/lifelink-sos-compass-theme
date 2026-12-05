import { describe, expect, it } from "vitest";
import { parseQrText, qrText } from "./patient-store";

describe("Medical QR format", () => {
  it("reads a valid Life Link QR", () => expect(parseQrText(qrText("LL-1002"))).toBe("LL-1002"));
  it("rejects other QR codes", () => expect(parseQrText("https://example.com")).toBeNull());
});
