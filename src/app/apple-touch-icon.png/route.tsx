import { iconImage } from "@/lib/brand-images";

export const dynamic = "force-static";

export function GET() {
  // iOS applies its own corner mask, so draw a full square.
  return iconImage(180, false);
}
