import { withCert } from "@/lib/cert-context";
import { getAvailability } from "@/lib/exam/service";

async function GET_handler() {
  return Response.json(await getAvailability());
}

export const GET = withCert(GET_handler);
