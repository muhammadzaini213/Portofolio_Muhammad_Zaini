// lib/auth.ts
import { createClient } from "@/utils/supabase/server"

/**
 * Pastikan pemanggil adalah admin. Wajib dipanggil di awal setiap server action admin:
 * server action adalah endpoint publik, jadi tidak boleh hanya mengandalkan middleware/layout.
 */
export async function requireAdmin(): Promise<void> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (user?.app_metadata?.role !== "admin") throw new Error("Unauthorized")
}
