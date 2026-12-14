import { flashDownloads } from "../../lib/flash-download";
import installer from "../../lib/install-flash.sh?raw";

export async function GET() {
  const { x64, arm } = await flashDownloads();
  const script = installer
    .replace("@X64_URL@", x64.href).replace("@X64_HASH@", x64.checksum)
    .replace("@ARM_URL@", arm.href).replace("@ARM_HASH@", arm.checksum);
  return new Response(script, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
