import { PeekDeckApp } from "@/components/peek-deck-app";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;

  return <PeekDeckApp userEmail={user?.email ?? null} />;
}