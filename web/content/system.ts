import systemData from "@/content/data/system.json";
import type { SystemContent } from "@/content/types";

/**
 * Interface copy for framework-level states. It is kept outside the content
 * provider because the error boundary is a Client Component that cannot await
 * an async provider, and because these strings are not CMS-managed.
 */
export const systemContent: SystemContent = systemData;
