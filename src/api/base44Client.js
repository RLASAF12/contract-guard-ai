import { createClient } from "@base44/sdk";
import { getAppId } from "@/lib/app-params";

const appId = getAppId() || "000000000000000000000000";

export const base44 = createClient({
  appId,
  // appBaseUrl is only needed for some auth flows; Vite plugin may inject server URL
  appBaseUrl: import.meta.env.VITE_BASE44_APP_BASE_URL || window.location.origin,
});
