import { toPng, toSvg } from "html-to-image";

export async function exportAsPng(
  element: HTMLElement,
  filename: string = "qrcode.png"
): Promise<void> {
  try {
    const dataUrl = await toPng(element, {
      quality: 1.0,
      pixelRatio: 3,
      backgroundColor: undefined,
    });

    const link = document.createElement("a");
    link.download = filename;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error("Export PNG failed:", error);
    throw error;
  }
}

export async function exportAsSvg(
  element: HTMLElement,
  filename: string = "qrcode.svg"
): Promise<void> {
  try {
    const dataUrl = await toSvg(element, {
      backgroundColor: undefined,
    });

    const link = document.createElement("a");
    link.download = filename;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error("Export SVG failed:", error);
    throw error;
  }
}
