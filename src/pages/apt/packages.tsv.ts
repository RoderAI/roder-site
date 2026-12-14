import { flashDownloads } from "../../lib/flash-download";

export async function GET() {
  const { debX64, debArm } = await flashDownloads();
  return new Response([debX64, debArm].map(b => [b.checksum, b.href].join("\t")).join("\n") + "\n");
}
