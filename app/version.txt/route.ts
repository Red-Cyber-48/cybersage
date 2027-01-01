/** The version online now. A page left open for days compares it with its own: see lib/new-version.ts. */
export const dynamic = "force-static";

export function GET() {
  return new Response(process.env.NEXT_PUBLIC_BUILD_ID);
}
