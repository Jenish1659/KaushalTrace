import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { AuthService } from "./auth.service";

export const getWorkerSession = cache(async () => {
  const sessionId = (await cookies()).get("kt_artisan_session")?.value;
  return sessionId ? AuthService.getCurrentUser(sessionId) : null;
});
