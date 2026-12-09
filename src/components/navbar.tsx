import { SiteHeader } from "@/components/site-header";
import { getCurrentUser } from "@/lib/guards";

export async function Navbar() {
  const user = await getCurrentUser();
  return <SiteHeader signedIn={Boolean(user)} />;
}
