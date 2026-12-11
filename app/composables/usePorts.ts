import { INITIAL_PORTS, mockPortInstallCount } from '~/data/mockPorts'
import { applyRecordedFeatures } from '~/data/recordedPortFeatures'
import { versionedCoverUrl } from '~/data/coverUrl'
import type { Port } from '~/types/port'
import { withCatalogFilterFields } from '~/lib/portOrigin'
import { readCommunityScore } from '~/lib/communityReviews'
import { readInstallCountRows } from '~/lib/liveInstallCounts'

/**
 * Fields the catalog cards, filters, sort, library rows, and in-app home use.
 * Guides, troubleshooting, features, and store links load on the port page.
 */
export const CATALOG_PORT_COLUMNS = [
  'id',
  'slug',
  'title',
  'short_description',
  'developer',
  'category',
  'status',
  'cover_image_url',
  'supported_hardware',
  'has_6dof_controls',
  'last_github_update',
  'latest_version',
  'port_download_url',
  'created_at'
] as const

export const CATALOG_PORT_SELECT = CATALOG_PORT_COLUMNS.join(', ')

/**
 * Read only to derive the "Original platform" and "VR style" filters. They are
 * stripped again in `catalogRow`, so they never reach the cached page.
 */
export const CATALOG_FILTER_SOURCE_COLUMNS = ['base_game_store', 'locomotion_types'] as const

const CATALOG_ROW_SELECT = `${CATALOG_PORT_SELECT}, ${CATALOG_FILTER_SOURCE_COLUMNS.join(', ')}`
const CATALOG_SELECT = `${CATALOG_ROW_SELECT}, ports_install_count(installs, last_install_at)`
/** Adds player report counts. Until its migration is applied this fails and CATALOG_SELECT is used. */
const CATALOG_SCORED_SELECT = `${CATALOG_SELECT}, ports_community_score(total_reviews, works_great_count, needs_tweaks_count, cant_run_count)`

function catalogRow(row: Port): Port {
  const { base_game_store: _store, locomotion_types: _locomotion, ...rest } = withCatalogFilterFields(row)
  return rest as Port
}

/** One port. The detail page needs the guide and the rest of the row. */
const PORT_DETAIL_SELECT = '*, ports_install_count(installs, last_install_at)'

function withLocalCover(port: Port, mediaBase: string): Port {
  return {
    ...port,
    cover_image_url: versionedCoverUrl(port.cover_image_url, mediaBase)
  }
}

function readInstallCount(value: unknown): number {
  const row = Array.isArray(value) ? value[0] : value
  if (!row || typeof row !== 'object' || !('installs' in row)) return 0
  const raw = (row as { installs?: unknown }).installs
  const n = typeof raw === 'number' ? raw : typeof raw === 'string' ? Number(raw) : 0
  if (!Number.isFinite(n) || n <= 0) return 0
  return Math.floor(n)
}

type EmbeddedPortRow = Port & { ports_install_count?: unknown; ports_community_score?: unknown }

function attachInstallCount(row: EmbeddedPortRow, mediaBase: string): Port {
  const installs = readInstallCount(row.ports_install_count)
  const community = readCommunityScore(row.ports_community_score)
  const { ports_install_count: _embed, ports_community_score: _score, ...port } = row
  return withLocalCover({ ...catalogRow(port as Port), installs, ...(community ? { community } : {}) }, mediaBase)
}

function mockPort(port: Port, mediaBase: string): Port {
  return applyRecordedFeatures(withLocalCover({
    ...withCatalogFilterFields(port),
    installs: mockPortInstallCount(port.slug)
  }, mediaBase))
}

export const usePorts = () => {
  const { client, isConfigured } = useSupabase()
  const mediaBase = String(useRuntimeConfig().public.mediaBase || '')

  const fetchPorts = async (): Promise<Port[]> => {
    if (isConfigured && client) {
      try {
        const scored = await client
          .from('ports')
          .select(CATALOG_SCORED_SELECT)
          .order('featured', { ascending: false })
          .order('title', { ascending: true })

        if (!scored.error && scored.data && scored.data.length > 0) {
          return (scored.data as EmbeddedPortRow[]).map(row => attachInstallCount(row, mediaBase))
        }

        if (scored.error) {
          console.warn('[QuestPorts] Catalog player reports unavailable, loading ports without them:', scored.error.message)
        }

        const embedded = await client
          .from('ports')
          .select(CATALOG_SELECT)
          .order('featured', { ascending: false })
          .order('title', { ascending: true })

        if (!embedded.error && embedded.data && embedded.data.length > 0) {
          return (embedded.data as EmbeddedPortRow[]).map(row => attachInstallCount(row, mediaBase))
        }

        if (embedded.error) {
          console.warn('[QuestPorts] Catalog install counts unavailable, loading ports without them:', embedded.error.message)
        }

        const { data, error } = await client
          .from('ports')
          .select(CATALOG_ROW_SELECT)
          .order('featured', { ascending: false })
          .order('title', { ascending: true })

        if (!error && data && data.length > 0) {
          return (data as Port[]).map(port => withLocalCover({ ...catalogRow(port), installs: 0 }, mediaBase))
        }
      } catch (err) {
        console.warn('Failed to connect to Supabase, falling back to local dataset:', err)
      }
    }
    return INITIAL_PORTS.map(port => mockPort(port, mediaBase))
  }

  /**
   * Live install counts for the browser, read after hydration. The prerendered
   * catalog keeps the counts from deploy time. Null when the read fails.
   */
  const fetchLiveInstallCounts = async (): Promise<Record<string, number> | null> => {
    if (!isConfigured || !client) return null
    try {
      const { data, error } = await client
        .from('port_install_counts')
        .select('port_slug, installs')
      if (error) return null
      return readInstallCountRows(data)
    } catch {
      return null
    }
  }

  const fetchPortBySlug = async (slug: string): Promise<Port | null> => {
    if (isConfigured && client) {
      try {
        const embedded = await client
          .from('ports')
          .select(PORT_DETAIL_SELECT)
          .eq('slug', slug)
          .single()

        if (!embedded.error && embedded.data) {
          return attachInstallCount(embedded.data as Port & { ports_install_count?: unknown }, mediaBase)
        }

        if (embedded.error && embedded.error.code !== 'PGRST116') {
          console.warn(`[QuestPorts] Install count unavailable for ${slug}:`, embedded.error.message)
          const { data, error } = await client
            .from('ports')
            .select('*')
            .eq('slug', slug)
            .single()
          if (!error && data) return withLocalCover({ ...(data as Port), installs: 0 }, mediaBase)
        }
      } catch (err) {
        console.warn(`Failed to fetch port ${slug} from Supabase:`, err)
      }
    }
    const local = INITIAL_PORTS.find(p => p.slug === slug)
    return local ? mockPort(local, mediaBase) : null
  }

  return {
    fetchPorts,
    fetchPortBySlug,
    fetchLiveInstallCounts
  }
}
