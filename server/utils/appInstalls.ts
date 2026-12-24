import type { SupabaseClient } from '@supabase/supabase-js'
import type { AnalyticsInsertRow } from './analytics'
import { fingerprintValue } from './verificationIngest'

/** `app` = installed on the headset by the QuestPorts app. `remote` = Send to Quest. */
export type AppInstallSource = 'app' | 'remote'

/**
 * Slug to count for a tracked event, or null.
 * The server's own user-agent check decides, so the `?inApp=1` simulator in a
 * desktop browser is not counted. Installing QuestPorts itself has no slug.
 */
export function appInstallSlug(row: AnalyticsInsertRow): string | null {
  if (row.event !== 'install_success' || !row.port_slug) return null
  if (row.props?.app !== true || row.browser !== 'QuestPortsApp') return null
  return row.port_slug
}

/** The bridge has no serial, so this is the same IP fallback `/api/verifications` uses. */
export function appInstallFingerprint(ip: string, salt: string): string {
  return fingerprintValue(`ip:${fingerprintValue(ip, salt)}`, salt)
}

/** One row per port and device. A repeat install only moves `last_install_at`. */
export async function recordAppInstall(
  admin: Pick<SupabaseClient, 'from'> | null,
  input: { slug: string; ip: string; salt: string; source: AppInstallSource }
): Promise<void> {
  if (!admin) return
  try {
    const { error } = await admin.from('port_app_installs').upsert({
      port_slug: input.slug,
      device_fingerprint: appInstallFingerprint(input.ip, input.salt),
      source: input.source,
      last_install_at: new Date().toISOString()
    }, { onConflict: 'port_slug,device_fingerprint' })
    if (error) console.error('[QuestPorts] App install count failed:', error.message)
  } catch {
    // The count must never break tracking or a remote install.
    console.error('[QuestPorts] App install count failed')
  }
}
