<template>
  <AppHome v-if="inApp" :ports="ports" :verifications="verificationRecords" />
  <div v-else class="space-y-8">
    <!-- Hero Section: Clean, Direct, High Signal -->
    <section class="border-b border-border bg-card/30 pb-3 pt-4 md:pb-4 md:pt-5">
      <div class="max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-10">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6">
          <div class="space-y-2 max-w-3xl md:space-y-2.5">
            <UiBadge variant="success" class="text-xs">
              Plays on Quest, no PC streaming
            </UiBadge>

            <h1 class="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Standalone VR Ports & Emulators
            </h1>

            <p class="text-sm leading-relaxed text-muted-foreground md:text-base">
              Classic PC and console games running natively on Quest. Install guides, APK links and storage paths.
            </p>
          </div>

          <!-- Quick Stats Counter -->
          <div class="flex items-center gap-4 border-t border-border pt-3 text-xs font-mono md:gap-6 md:border-l md:border-t-0 md:pl-6 md:pt-0" data-testid="hero-stats">
            <div>
              <div class="text-xl font-bold text-foreground md:text-2xl">{{ ports.length }}</div>
              <div class="text-muted-foreground">Indexed Ports</div>
            </div>
            <div v-if="verifiedCount > 0">
              <div class="text-xl font-bold text-emerald-400 md:text-2xl">{{ verifiedCount }}</div>
              <div class="text-muted-foreground">Verified on Headset</div>
            </div>
            <div v-if="lastUpdateLabel">
              <div class="text-xl font-bold text-primary md:text-2xl">{{ lastUpdateLabel }}</div>
              <div class="text-muted-foreground">Last Update</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Catalog Section -->
    <section class="max-w-[1720px] w-full mx-auto px-4 sm:px-6 lg:px-10 space-y-5 max-md:pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
      <CatalogLibraryTabs current="catalog" :count="installedCount" />
      <!-- Search & Filters Toolbar -->
      <div class="max-md:sticky max-md:top-14 max-md:z-40 max-md:-mx-4 max-md:border-x-0 max-md:bg-background/95 max-md:px-4 max-md:py-2 max-md:backdrop-blur space-y-3 rounded-lg border border-border bg-card p-3.5 md:static">
        <!-- Row 1: Search & Category Filter Pills -->
        <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <!-- Search Input -->
          <div class="flex w-full min-w-0 flex-1 items-center gap-2 md:max-w-md">
            <div class="relative min-w-0 flex-1">
            <svg class="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              v-model="searchQuery"
              type="search"
              enterkeyhint="search"
              placeholder="Search by game, engine, or developer..."
              aria-label="Search ports"
              class="w-full min-h-11 rounded-md border border-border bg-muted/80 py-2.5 pl-9 pr-11 text-base text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring md:min-h-0 md:py-1.5 md:pr-8 md:text-sm"
            />
            <button
              v-if="searchQuery"
              type="button"
              @click="searchQuery = ''"
              class="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-xs text-muted-foreground hover:text-foreground md:right-1 md:h-8 md:w-8"
              aria-label="Clear search"
            >
              ✕
            </button>
            </div>
            <button
              type="button"
              class="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-md border border-border bg-muted/80 px-3 text-sm font-medium text-foreground md:hidden"
              @click="filtersOpen = true"
            >
              <span>Filters</span>
              <span v-if="sheetFilterCount" class="inline-flex min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-bold text-primary-foreground">{{ sheetFilterCount }}</span>
            </button>
          </div>

          <!-- Original platform chips -->
          <div class="hidden md:flex md:flex-wrap items-center gap-1.5" data-testid="origin-chips">
            <button
              v-for="chip in originChips"
              :key="chip.id || 'all'"
              type="button"
              @click="selectedOrigin = chip.id"
              class="px-3 py-1.5 rounded-md text-xs transition-colors border select-none cursor-pointer"
              :class="selectedOrigin === chip.id
                ? 'bg-primary text-primary-foreground border-primary font-bold shadow'
                : 'bg-muted/40 text-muted-foreground hover:text-foreground hover:bg-muted border-border font-medium'"
            >
              {{ chip.label }}
            </button>
          </div>
        </div>

        <!-- Row 2: Secondary Dropdowns & View Mode Toggle (desktop) -->
        <div class="hidden md:flex md:flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-border/60">
          <div class="flex flex-wrap items-center gap-2">
            <!-- Sort Filter -->
            <div class="relative inline-flex items-center">
              <select
                v-model="sortBy"
                class="appearance-none bg-muted/80 text-xs text-foreground border border-border rounded-md pl-2.5 pr-7 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer [&>option]:bg-card [&>option]:text-foreground"
              >
                <option value="recent">Recently updated</option>
                <option value="added">Newest</option>
                <option value="az">A–Z (Alphabetical)</option>
                <option value="installs">Most installed</option>
              </select>
              <svg class="w-3 h-3 text-muted-foreground absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <!-- Hardware Filter -->
            <div class="relative inline-flex items-center">
              <select
                v-model="selectedHardware"
                data-testid="headset-filter"
                aria-label="Headset"
                class="appearance-none bg-muted/80 text-xs text-foreground border border-border rounded-md pl-2.5 pr-7 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer [&>option]:bg-card [&>option]:text-foreground"
              >
                <option value="">All Headsets</option>
                <option v-for="headset in headsetOptions" :key="headset" :value="headset">
                  {{ headset }}
                </option>
              </select>
              <svg class="w-3 h-3 text-muted-foreground absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <!-- VR style Filter -->
            <div class="relative inline-flex items-center">
              <select
                v-model="selectedStyle"
                data-testid="style-filter"
                aria-label="VR style"
                class="appearance-none bg-muted/80 text-xs text-foreground border border-border rounded-md pl-2.5 pr-7 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer [&>option]:bg-card [&>option]:text-foreground"
              >
                <option value="">VR style</option>
                <option v-for="option in styleOptions" :key="option.id" :value="option.id">
                  {{ option.label }} ({{ option.count }})
                </option>
              </select>
              <svg class="w-3 h-3 text-muted-foreground absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <button
              type="button"
              data-testid="no-pc-filter"
              class="rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
              :class="onlyNoPc ? 'border-primary bg-primary text-primary-foreground font-bold' : 'border-border bg-muted/40 text-muted-foreground hover:text-foreground'"
              :aria-pressed="onlyNoPc"
              @click="onlyNoPc = !onlyNoPc"
            >
              {{ NO_PC_BADGE }} ({{ noPcCount }})
            </button>
            <button
              type="button"
              data-testid="more-filters"
              class="rounded-md border border-border bg-muted/40 px-2.5 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
              :aria-expanded="moreOpen"
              @click="moreOpen = !moreOpen"
            >
              More filters<span v-if="moreActiveCount" class="ml-1 font-bold text-primary">{{ moreActiveCount }}</span>
            </button>
            <template v-if="moreOpen">
            <!-- Type (port category) Filter -->
            <div class="relative inline-flex items-center">
              <select
                v-model="selectedCategory"
                data-testid="type-filter"
                aria-label="Type"
                class="appearance-none bg-muted/80 text-xs text-foreground border border-border rounded-md pl-2.5 pr-7 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer [&>option]:bg-card [&>option]:text-foreground"
              >
                <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.id === 'all' ? 'All Types' : cat.label }}</option>
              </select>
              <svg class="w-3 h-3 text-muted-foreground absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <!-- Developer Filter -->
            <div class="relative inline-flex items-center">
              <select
                v-model="selectedDeveloper"
                class="appearance-none bg-muted/80 text-xs text-foreground border border-border rounded-md pl-2.5 pr-7 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer [&>option]:bg-card [&>option]:text-foreground"
              >
                <option value="">All Developers</option>
                <option v-for="dev in availableDevelopers" :key="dev" :value="dev">
                  {{ dev }}
                </option>
              </select>
              <svg class="w-3 h-3 text-muted-foreground absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            <!-- Status Filter -->
            <div class="relative inline-flex items-center">
              <select
                v-model="selectedStatus"
                class="appearance-none bg-muted/80 text-xs text-foreground border border-border rounded-md pl-2.5 pr-7 py-1.5 focus:outline-none focus:ring-1 focus:ring-ring cursor-pointer [&>option]:bg-card [&>option]:text-foreground"
              >
                <option value="">All Statuses</option>
                <option value="released">Released</option>
                <option value="playable_beta">Playable Beta</option>
                <option value="in_development">In Development</option>
              </select>
              <svg class="w-3 h-3 text-muted-foreground absolute right-2 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            </template>

            <button
              v-if="hasActiveFilters"
              @click="resetFilters"
              class="text-xs text-primary hover:underline px-2 py-1 cursor-pointer"
            >
              Reset
            </button>
          </div>

          <!-- View Mode Toggle: Grid vs Dense Table. Hidden below md so the wide table cannot widen the page. -->
          <div class="flex items-center gap-1 bg-muted/80 border border-border rounded-md p-0.5">
            <button
              @click="viewMode = 'grid'"
              class="p-1 rounded text-xs transition-colors cursor-pointer"
              :class="viewMode === 'grid' ? 'bg-secondary text-foreground font-semibold shadow-sm' : 'text-muted-foreground hover:text-foreground'"
              title="Grid View"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              @click="viewMode = 'table'"
              class="p-1 rounded text-xs transition-colors cursor-pointer"
              :class="viewMode === 'table' ? 'bg-secondary text-foreground font-semibold shadow-sm' : 'text-muted-foreground hover:text-foreground'"
              title="Dense Table View"
            >
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Results Count & Active Tags -->
      <div ref="resultsAnchor" class="flex scroll-mt-36 items-center justify-between gap-2 text-xs text-muted-foreground px-0.5">
        <div class="min-w-0">
          Showing <strong>{{ filteredPorts.length }}</strong> {{ filteredPorts.length === 1 ? 'port' : 'ports' }}
          <span v-if="selectedDeveloper" class="ml-2 font-mono">
            filtered by <strong>{{ selectedDeveloper }}</strong>
          </span>
        </div>
        <div class="relative inline-flex shrink-0 items-center md:hidden">
          <select
            v-model="sortBy"
            aria-label="Sort"
            class="h-11 appearance-none rounded-md border border-border bg-muted/80 pl-2.5 pr-7 text-base text-foreground focus:outline-none focus:ring-1 focus:ring-ring"
          >
            <option value="recent">Recently updated</option>
            <option value="added">Newest</option>
            <option value="az">A–Z</option>
            <option value="installs">Most installed</option>
          </select>
          <svg class="pointer-events-none absolute right-2 h-3 w-3 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      <!-- View 1: Grid of Cards. On phones, table mode still renders cards so the page cannot grow sideways. -->
      <div
        v-if="filteredPorts.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        :class="viewMode === 'table' ? 'md:hidden' : ''"
      >
        <PortCard
          v-for="(port, index) in filteredPorts"
          :key="port.id"
          :port="port"
          :eager="index < 4"
          :verifications="verificationRecords"
          :class="index >= mobileVisible ? 'max-md:hidden' : ''"
          @click="trackSearchResult(port, index)"
        />
      </div>

      <div v-if="filteredPorts.length > mobileVisible" class="md:hidden">
        <button
          type="button"
          class="inline-flex min-h-11 w-full items-center justify-center rounded-md border border-border bg-card text-sm font-semibold text-foreground"
          @click="loadMore"
        >
          Load more
        </button>
      </div>

      <!-- View 2: High-Density Table (SteamDB / ProtonDB style) -->
      <div v-if="viewMode === 'table' && filteredPorts.length > 0" class="hidden border border-border rounded-lg overflow-hidden bg-card md:block min-w-0 max-w-full">
        <div class="overflow-x-auto max-w-full min-w-0 [contain:inline-size]">
          <table class="w-full text-xs">
            <thead class="bg-muted/60 text-muted-foreground border-b border-border font-medium">
              <tr>
                <th class="py-2.5 px-3 text-left">Game / Port</th>
                <th class="py-2.5 px-3 text-left">Category</th>
                <th class="py-2.5 px-3 text-left">Developer</th>
                <th class="py-2.5 px-3 text-left">Version</th>
                <th class="py-2.5 px-3 text-center">6DoF</th>
                <th class="py-2.5 px-3 text-center">Controls</th>
                <th class="py-2.5 px-3 text-left">Hardware</th>
                <th class="py-2.5 px-3 text-left" :title="`Works Great reports out of all player reports. Shown from ${COMMUNITY_TABLE_MIN} reports.`">Players</th>
                <th class="py-2.5 px-3 text-left">Status</th>
                <th class="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-border">
              <tr
                v-for="(port, index) in filteredPorts"
                :key="port.id"
                @click="openFilteredPort(port, index)"
                class="hover:bg-muted/40 transition-colors cursor-pointer"
              >
                <!-- Title & Cover thumbnail -->
                <td class="py-2 px-3 font-medium text-foreground">
                  <div class="flex items-center gap-2.5">
                    <img
                      :src="coverThumbUrl(port.cover_image_url, mediaBase)"
                      :alt="port.title"
                      width="40"
                      height="24"
                      class="w-10 h-6 object-cover rounded shrink-0 bg-muted"
                      loading="lazy"
                      decoding="async"
                      @error="useFullCover"
                    />
                    <span class="font-semibold hover:text-primary transition-colors flex flex-wrap items-center gap-1.5">
                      {{ port.title }}
                      <span
                        v-if="isPortInstalled(port.slug)"
                        class="text-[10px] font-normal text-muted-foreground"
                      >
                        Installed
                      </span>
                      <VerificationBadge
                        class="!ml-0"
                        variant="inline"
                        :records="verificationRecords"
                        :slug="port.slug"
                        :latest-version="port.latest_version"
                        :install-count="port.installs ?? 0"
                      />
                    </span>
                  </div>
                </td>

                <!-- Category -->
                <td class="py-2 px-3 text-muted-foreground whitespace-nowrap">
                  <UiBadge variant="secondary" class="text-[10px] font-mono">
                    {{ formatCategory(port.category) }}
                  </UiBadge>
                </td>

                <!-- Developer -->
                <td class="py-2 px-3 text-muted-foreground whitespace-nowrap">
                  {{ port.developer }}
                </td>

                <!-- Version -->
                <td class="py-2 px-3 whitespace-nowrap">
                  <PortVersion
                    v-if="formatPortVersion(port.latest_version)"
                    :version="port.latest_version"
                    class="max-w-[14rem] text-[11px] text-muted-foreground"
                  />
                  <span v-else class="text-muted-foreground/40">—</span>
                </td>

                <!-- 6DoF -->
                <td class="py-2 px-3 text-center font-mono">
                  <span :class="port.has_6dof_controls ? 'text-emerald-400 font-bold' : 'text-muted-foreground/40'">
                    {{ port.has_6dof_controls ? '✓ Yes' : '3DoF' }}
                  </span>
                </td>

                <!-- Controls -->
                <td class="py-2 px-3 text-center font-mono text-[11px]">
                  <span :class="port.has_6dof_controls ? 'text-emerald-400' : 'text-muted-foreground'">
                    {{ port.has_6dof_controls ? 'Touch' : 'Gamepad' }}
                  </span>
                </td>

                <!-- Hardware -->
                <td class="py-2 px-3 text-muted-foreground whitespace-nowrap">
                  <span class="font-mono text-[10px]">
                    {{ normalizeHeadsetList(port.supported_hardware).join(', ') }}
                  </span>
                </td>

                <!-- Player reports -->
                <td class="py-2 px-3 whitespace-nowrap font-mono text-[11px]">
                  <span
                    v-if="communityTableLabel(port.community)"
                    class="text-muted-foreground"
                    :title="communityTableLabel(port.community)?.detail"
                  >{{ communityTableLabel(port.community)?.text }}</span>
                  <span v-else class="text-muted-foreground/40">—</span>
                </td>

                <!-- Status -->
                <td class="py-2 px-3 whitespace-nowrap">
                  <UiBadge :variant="port.status === 'released' ? 'success' : 'secondary'" class="text-[10px] font-mono">
                    {{ formatStatus(port.status) }}
                  </UiBadge>
                </td>

                <!-- Action Link -->
                <td class="py-2 px-3 text-right whitespace-nowrap">
                  <NuxtLink
                    :to="`/ports/${port.slug}`"
                    class="text-xs font-semibold text-primary hover:underline"
                  >
                    Guide →
                  </NuxtLink>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <CatalogEmptyState
        v-if="filteredPorts.length === 0"
        :query="searchQuery.trim()"
        :suggestions="suggestionHits"
        :filters-active="hasActiveFilters"
        :requestable="requestable"
        @request="requestThisGame"
        @suggest="suggestModal.open()"
        @clear="resetFilters"
        @open="openSuggestion"
      />

      <button
        v-if="showBackToTop"
        type="button"
        class="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[calc(1rem+env(safe-area-inset-right))] z-40 inline-flex min-h-11 items-center rounded-full border border-border bg-card px-4 text-sm font-semibold text-foreground shadow-lg md:hidden"
        @click="scrollToTop"
      >
        Back to top
      </button>

      <div v-if="filtersOpen" class="fixed inset-0 z-[60] md:hidden">
        <button type="button" class="absolute inset-0 bg-black/70" aria-label="Close filters" @click="filtersOpen = false"></button>
        <div class="absolute inset-x-0 bottom-0 max-h-[calc(100dvh-1rem)] overflow-y-auto rounded-t-xl border border-border bg-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))] shadow-2xl">
          <div class="mb-3 flex items-center justify-between gap-3">
            <h2 class="text-base font-semibold text-foreground">Filters</h2>
            <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-md text-muted-foreground" aria-label="Close filters" @click="filtersOpen = false">✕</button>
          </div>

          <div class="flex flex-wrap gap-2">
            <button
              v-for="chip in originChips"
              :key="`sheet-${chip.id || 'all'}`"
              type="button"
              class="min-h-11 rounded-md border px-3 text-sm"
              :class="selectedOrigin === chip.id
                ? 'border-primary bg-primary font-bold text-primary-foreground'
                : 'border-border bg-muted/40 text-muted-foreground'"
              @click="selectedOrigin = chip.id"
            >
              {{ chip.label }}
            </button>
          </div>

          <button
            type="button"
            class="mt-3 min-h-11 w-full rounded-md border px-3 text-sm"
            :class="onlyNoPc ? 'border-primary bg-primary font-bold text-primary-foreground' : 'border-border bg-muted/40 text-muted-foreground'"
            :aria-pressed="onlyNoPc"
            @click="onlyNoPc = !onlyNoPc"
          >
            {{ NO_PC_BADGE }} ({{ noPcCount }})
          </button>

          <div class="mt-4 space-y-3">
            <label class="block space-y-1 text-sm text-foreground">
              <span>Type</span>
              <select v-model="selectedCategory" aria-label="Type" class="w-full rounded-md border border-border bg-muted/80 px-3 text-base">
                <option v-for="cat in categories" :key="`m-${cat.id}`" :value="cat.id">{{ cat.id === 'all' ? 'All Types' : cat.label }}</option>
              </select>
            </label>
            <label class="block space-y-1 text-sm text-foreground">
              <span>VR style</span>
              <select v-model="selectedStyle" aria-label="VR style" class="w-full rounded-md border border-border bg-muted/80 px-3 text-base">
                <option value="">All styles</option>
                <option v-for="option in styleOptions" :key="`m-${option.id}`" :value="option.id">{{ option.label }} ({{ option.count }})</option>
              </select>
            </label>
            <label class="block space-y-1 text-sm text-foreground">
              <span>Developer</span>
              <select v-model="selectedDeveloper" class="w-full rounded-md border border-border bg-muted/80 px-3 text-base">
                <option value="">All Developers</option>
                <option v-for="dev in availableDevelopers" :key="`m-${dev}`" :value="dev">{{ dev }}</option>
              </select>
            </label>
            <label class="block space-y-1 text-sm text-foreground">
              <span>Headset</span>
              <select v-model="selectedHardware" aria-label="Headset" class="w-full rounded-md border border-border bg-muted/80 px-3 text-base">
                <option value="">All Headsets</option>
                <option v-for="headset in headsetOptions" :key="`m-${headset}`" :value="headset">{{ headset }}</option>
              </select>
            </label>
            <label class="block space-y-1 text-sm text-foreground">
              <span>Status</span>
              <select v-model="selectedStatus" class="w-full rounded-md border border-border bg-muted/80 px-3 text-base">
                <option value="">All Statuses</option>
                <option value="released">Released</option>
                <option value="playable_beta">Playable Beta</option>
                <option value="in_development">In Development</option>
              </select>
            </label>
          </div>

          <div class="mt-4 flex flex-col gap-2">
            <button
              v-if="sheetFilterCount"
              type="button"
              class="min-h-11 rounded-md text-sm font-medium text-primary"
              @click="resetSheetFilters"
            >
              Reset filters
            </button>
            <button
              type="button"
              class="min-h-11 rounded-md bg-primary text-sm font-semibold text-primary-foreground"
              @click="filtersOpen = false"
            >
              Show {{ filteredPorts.length }} {{ filteredPorts.length === 1 ? 'port' : 'ports' }}
            </button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Port, PortCategory, PortStatus } from '~/types/port'
import { useQuestAdb } from '~/composables/useQuestAdb'
import { useAppBridge } from '~/composables/useAppBridge'
import { isPortInstalledOnQuest } from '~/data/portPackageMap'
import { countIndexedInstalled } from '~/lib/questLibrary'
import { formatPortVersion } from '~/lib/portVersion'
import { portVerificationSignal } from '~/lib/verification'
import { headsetFilterOptions, normalizeHeadsetList, portSupportsHeadset } from '~/lib/headsets'
import { originPlatformOptions, vrStyleOptions } from '~/lib/portOrigin'
import { DEFAULT_CATALOG_SORT, sortCatalogPorts, type CatalogSort } from '~/lib/catalogSort'
import {
  closestCatalogPorts,
  orderSearchHits,
  searchCatalog,
  searchOutcomeVia,
  type CatalogSearchHit,
  type SearchMatchVia
} from '~/lib/catalogSearch'
import {
  CATALOG_FILTER_PARAM_KEYS,
  catalogCategoryFromQuery,
  readCatalogQuery,
  sanitizeCatalogFilters,
  withCatalogFilterParams,
  type CatalogFilterValues
} from '~/lib/catalogQuery'
import { NO_PC_BADGE, noPcInstall } from '~/lib/noPcInstall'
import { coverThumbUrl } from '~/data/coverUrl'
import { COMMUNITY_TABLE_MIN, communityTableLabel } from '~/lib/communityReviews'
import { useTrack } from '~/composables/useTrack'
import { applyLiveInstallCounts } from '~/lib/liveInstallCounts'

const mediaBase = computed(() => String(useRuntimeConfig().public.mediaBase || ''))
const route = useRoute()
const router = useRouter()
const { track } = useTrack()
const { fetchPorts, fetchLiveInstallCounts } = usePorts()
const suggestModal = useSuggestModal()
const questAdb = useQuestAdb()
const { inApp } = useAppBridge()

const { data: portsData } = await useAsyncData('ports', () => fetchPorts())
const ports = computed(() => portsData.value || [])

// The prerendered catalog holds the install counts from deploy time. Swap in
// the live ones after hydration; on failure the prerendered counts stay.
onMounted(async () => {
  const counts = await fetchLiveInstallCounts()
  if (!counts || !portsData.value) return
  portsData.value = applyLiveInstallCounts(portsData.value, counts)
})

const { data: verificationData } = await useAsyncData('port-verifications', () => fetchVerificationRecords())
const verificationRecords = computed(() => verificationData.value || [])

// The cached HTML is the unfiltered catalog. Apply ?q, ?cat, and ?dev from the
// address bar after hydration so the first paint matches that document.
const bootCatalogQuery = import.meta.client && !useNuxtApp().isHydrating
  ? readCatalogQuery(window.location.search)
  : { q: '', cat: 'all' as const, dev: '', nopc: false, platform: '', hw: '', style: '', status: '', sort: '' }
// Menu filters from the address, limited to values this catalog has.
const catalogFilterOptions = () => ({
  platforms: originPlatformOptions(ports.value).map(option => option.id as string),
  headsets: headsetFilterOptions(ports.value.map(port => port.supported_hardware)),
  styles: vrStyleOptions(ports.value).map(option => option.id as string)
})
const bootFilters = sanitizeCatalogFilters(bootCatalogQuery, catalogFilterOptions())
const searchQuery = ref(bootCatalogQuery.q)
const selectedCategory = ref<string>(bootCatalogQuery.cat)
const selectedStatus = ref<string>(bootFilters.status)
const selectedHardware = ref<string>(bootFilters.hw)
const selectedOrigin = ref<string>(bootFilters.platform)
const selectedStyle = ref<string>(bootFilters.style)
const selectedDeveloper = ref(bootCatalogQuery.dev)
const onlyNoPc = ref(bootCatalogQuery.nopc)
const sortBy = ref<CatalogSort>(bootFilters.sort)
const viewMode = ref<'grid' | 'table'>('grid')
const filtersOpen = ref(false)
const mobileVisible = ref(12)
const MOBILE_PAGE = 12
const resultsAnchor = ref<HTMLElement | null>(null)
const showBackToTop = ref(false)

const sheetFilterCount = computed(() => {
  let count = 0
  if (selectedCategory.value !== 'all') count += 1
  if (selectedStatus.value) count += 1
  if (selectedHardware.value) count += 1
  if (selectedOrigin.value) count += 1
  if (selectedStyle.value) count += 1
  if (selectedDeveloper.value) count += 1
  if (onlyNoPc.value) count += 1
  return count
})

const loadMore = () => {
  mobileVisible.value += MOBILE_PAGE
}

const resetSheetFilters = () => {
  selectedCategory.value = 'all'
  selectedStatus.value = ''
  selectedHardware.value = ''
  selectedOrigin.value = ''
  selectedStyle.value = ''
  selectedDeveloper.value = ''
  onlyNoPc.value = false
}

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const onScroll = () => {
  showBackToTop.value = window.scrollY > 700
}

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') filtersOpen.value = false
}

const useFullCover = (event: Event) => {
  const img = event.target as HTMLImageElement | null
  if (!img || img.dataset.full === '1') return
  const card = img.closest('tr')
  const title = img.alt
  const match = ports.value.find(port => port.title === title)
  img.dataset.full = '1'
  img.src = match?.cover_image_url || 'https://images.unsplash.com/photo-1592478411213-6153e4ebc07d?auto=format&fit=crop&w=120&q=70'
  void card
}

let applyingLocation = false
// The prerendered page hydrates on "/" while the router briefly drops the query, so
// window.location.search is empty here on a reload. The plugin saved the real one.
const hydratedSearch = import.meta.client && useNuxtApp().isHydrating
  ? String(useNuxtApp().$initialSearch || '')
  : ''

// Grid or table is how you like to read the list, not a filter, so it stays in this
// browser and not in the address.
const VIEW_MODE_KEY = 'questports_catalog_view'
const readViewMode = () => {
  try {
    const saved = window.localStorage.getItem(VIEW_MODE_KEY)
    if (saved === 'grid' || saved === 'table') viewMode.value = saved
  } catch { /* private window or blocked storage */ }
}
watch(viewMode, (mode) => {
  try { window.localStorage.setItem(VIEW_MODE_KEY, mode) } catch { /* ignore */ }
})

onMounted(async () => {
  applyingLocation = true
  const parsed = readCatalogQuery(hydratedSearch || window.location.search)
  if (parsed.q !== searchQuery.value) searchQuery.value = parsed.q
  if (parsed.cat !== selectedCategory.value) selectedCategory.value = parsed.cat
  if (parsed.dev !== selectedDeveloper.value) selectedDeveloper.value = parsed.dev
  if (parsed.nopc !== onlyNoPc.value) onlyNoPc.value = parsed.nopc
  const filters = sanitizeCatalogFilters(parsed, catalogFilterOptions())
  if (filters.status !== selectedStatus.value) selectedStatus.value = filters.status
  if (filters.hw !== selectedHardware.value) selectedHardware.value = filters.hw
  if (filters.platform !== selectedOrigin.value) selectedOrigin.value = filters.platform
  if (filters.style !== selectedStyle.value) selectedStyle.value = filters.style
  if (filters.sort !== sortBy.value) sortBy.value = filters.sort
  readViewMode()
  await nextTick()
  applyingLocation = false
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})
let searchTrackTimer: ReturnType<typeof setTimeout> | undefined

const trackFilter = (filter: string, value: string) => {
  if (applyingLocation) return
  if (!value || value === 'all' || value === 'recent') return
  track('filter_used', { path: route.path, props: { filter, value } })
}

onUnmounted(() => {
  if (searchTrackTimer) clearTimeout(searchTrackTimer)
  if (!import.meta.client) return
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
})

watch([searchQuery, selectedCategory, selectedStatus, selectedHardware, selectedOrigin, selectedStyle, selectedDeveloper, onlyNoPc, sortBy], () => {
  mobileVisible.value = MOBILE_PAGE
})

watch(searchQuery, async (value) => {
  if (applyingLocation || !import.meta.client || !value.trim()) return
  if (window.matchMedia('(min-width: 768px)').matches) return
  await nextTick()
  resultsAnchor.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
})

watch(selectedCategory, (value) => trackFilter('category', value))
watch(selectedStatus, (value) => trackFilter('status', value))
watch(selectedHardware, (value) => trackFilter('hardware', value))
watch(selectedOrigin, (value) => trackFilter('platform', value))
watch(selectedStyle, (value) => trackFilter('style', value))
watch(selectedDeveloper, (value) => trackFilter('developer', value))
watch(sortBy, (value) => trackFilter('sort', value))

let searchWaits = 0
let lastSearchKey = ''

const scheduleSearchTrack = () => {
  if (applyingLocation || inApp.value) return
  if (searchTrackTimer) clearTimeout(searchTrackTimer)
  const query = searchQuery.value.trim()
  if (!query) {
    lastSearchKey = ''
    searchWaits = 0
    return
  }
  searchTrackTimer = setTimeout(() => {
    if (!ports.value.length) {
      if (searchWaits < 8) {
        searchWaits += 1
        scheduleSearchTrack()
      }
      return
    }
    searchWaits = 0
    const hits = visibleHits.value
    const catalogMatches = rankedSearch.value?.length ?? 0
    const via = searchOutcomeVia(hits)
    const key = `${query}|${hits.length}|${via}|${catalogMatches}`
    if (key === lastSearchKey) return
    lastSearchKey = key
    const results = hits.map(hit => hit.item.slug).join(',')
    track('search', {
      path: route.path,
      props: {
        q: query,
        length: query.length,
        count: hits.length,
        via,
        ...(results ? { results } : {})
      }
    })
    if (hits.length === 0) {
      track('search_no_results', { path: route.path, props: { q: query } })
      if (catalogMatches === 0) {
        track('game_request_shown', { path: route.path, props: { q: query } })
      }
    }
  }, 600)
}

watch(searchQuery, scheduleSearchTrack)
watch(ports, () => {
  if (searchQuery.value.trim()) scheduleSearchTrack()
})

const isPortInstalled = (slug: string) => {
  if (!questAdb.isConnected.value) return false
  return isPortInstalledOnQuest(slug, questAdb.installedPackages.value)
}

const installedCount = computed(() => {
  if (!questAdb.isConnected.value) return 0
  return countIndexedInstalled(
    ports.value.map(port => port.slug),
    questAdb.installedPackages.value
  )
})

// Sync with URL query parameter (?dev=...)
watch(() => route.query.dev, (newDev) => {
  selectedDeveloper.value = (newDev as string) || ''
})

watch(() => route.query.cat, (value) => {
  const next = catalogCategoryFromQuery(value)
  if (next !== selectedCategory.value) selectedCategory.value = next
})

watch(() => route.query.q, (q) => {
  searchQuery.value = typeof q === 'string' ? q : ''
})

const noPcCount = computed(() => ports.value.filter(port => noPcInstall(port.slug) === 'yes').length)
const headsetOptions = computed(() => headsetFilterOptions(ports.value.map(port => port.supported_hardware)))
const originOptions = computed(() => originPlatformOptions(ports.value))
const styleOptions = computed(() => vrStyleOptions(ports.value))
// Chips for the original platform. '' is "All"; it clears the filter.
const originChips = computed(() => [
  { id: '', label: 'All' },
  ...originOptions.value.map(option => ({ id: option.id as string, label: option.label }))
])

// Type, developer, and status are rarely used, so they sit behind "More filters".
// A ?cat= or ?dev= link, or an active value, keeps the row open so the filter stays visible.
const moreOpen = ref(Boolean(bootCatalogQuery.dev) || bootCatalogQuery.cat !== 'all' || Boolean(bootFilters.status))
const moreActiveCount = computed(() =>
  (selectedCategory.value !== 'all' ? 1 : 0) + (selectedDeveloper.value ? 1 : 0) + (selectedStatus.value ? 1 : 0)
)
watch(moreActiveCount, (count) => {
  if (count) moreOpen.value = true
})

// Same rule as the card badge: a manual check of the current catalog version.
const verifiedCount = computed(() =>
  ports.value.filter(port => portVerificationSignal(verificationRecords.value, port.slug, port.latest_version).kind === 'verified').length
)

// Fixed locale and UTC so the prerendered HTML and the hydrated page print the same text.
const lastUpdateLabel = computed(() => {
  let newest = 0
  // A port added today counts as an update even when its upstream release is older.
  for (const port of ports.value) {
    for (const value of [port.last_github_update, port.created_at]) {
      const time = value ? Date.parse(value) : NaN
      if (Number.isFinite(time) && time > newest) newest = time
    }
  }
  if (!newest) return ''
  return new Date(newest).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
})

watch(selectedDeveloper, (newDev) => {
  const current = typeof route.query.dev === 'string' ? route.query.dev : ''
  if (newDev === current) return
  if (newDev) {
    router.replace({ query: { ...route.query, dev: newDev } })
  } else {
    const query = { ...route.query }
    delete query.dev
    router.replace({ query })
  }
})

// Keep the menu filters in the address too (?platform, ?hw, ?style, ?status, ?sort).
watch([selectedOrigin, selectedHardware, selectedStyle, selectedStatus, sortBy], () => {
  const values: CatalogFilterValues = {
    platform: selectedOrigin.value,
    hw: selectedHardware.value,
    style: selectedStyle.value,
    status: selectedStatus.value,
    sort: sortBy.value
  }
  const next = withCatalogFilterParams(route.query, values)
  const same = CATALOG_FILTER_PARAM_KEYS.every(key => String(route.query[key] ?? '') === String(next[key] ?? ''))
  if (same) return
  router.replace({ query: next as Record<string, string> })
})

// Keep the filter in the address so Back from a port page brings it back.
watch(onlyNoPc, (value) => {
  if ((route.query.nopc === '1') === value) return
  const query = { ...route.query }
  if (value) query.nopc = '1'
  else delete query.nopc
  router.replace({ query })
})

watch(selectedCategory, (value) => {
  const current = catalogCategoryFromQuery(route.query.cat)
  if (value === current) return
  const query = { ...route.query }
  if (value !== 'all') query.cat = value
  else delete query.cat
  router.replace({ query })
})

// Dynamically extract unique developers
const availableDevelopers = computed(() => {
  const devs = new Set<string>()
  ports.value.forEach(p => {
    if (p.developer) devs.add(p.developer)
  })
  return Array.from(devs).sort()
})

const categories = [
  { id: 'all', label: 'All' },
  { id: 'source_port', label: 'Source Ports' },
  { id: 'decompilation', label: 'Decomps' },
  { id: 'engine_recreation', label: 'Engine Recreations' },
  { id: 'emulator', label: 'Emulators' },
  { id: 'wrapper', label: 'Wrappers' },
  { id: 'vr_injection', label: 'VR Mods' }
]

const hasActiveFilters = computed(() => {
  return (
    searchQuery.value !== '' ||
    selectedCategory.value !== 'all' ||
    selectedStatus.value !== '' ||
    selectedHardware.value !== '' ||
    selectedOrigin.value !== '' ||
    selectedStyle.value !== '' ||
    selectedDeveloper.value !== '' ||
    onlyNoPc.value ||
    sortBy.value !== 'recent'
  )
})

const resetFilters = () => {
  searchQuery.value = ''
  selectedCategory.value = 'all'
  selectedStatus.value = ''
  selectedHardware.value = ''
  selectedOrigin.value = ''
  selectedStyle.value = ''
  selectedDeveloper.value = ''
  onlyNoPc.value = false
  sortBy.value = 'recent'
}

const navigateToPort = (slug: string) => {
  router.push(`/ports/${slug}`)
}

const trackSearchResult = (port: Port, index: number, via?: SearchMatchVia) => {
  const query = searchQuery.value.trim()
  if (!query) return
  const matchVia = via || visibleHits.value.find(hit => hit.item.slug === port.slug)?.via
  if (!matchVia) return
  track('search_result_click', {
    path: route.path,
    portSlug: port.slug,
    props: { q: query, position: index + 1, via: matchVia }
  })
}

const openFilteredPort = (port: Port, index: number) => {
  trackSearchResult(port, index)
  navigateToPort(port.slug)
}

const openSuggestion = (hit: CatalogSearchHit<Port>, index: number) => {
  trackSearchResult(hit.item, index, hit.via)
}

const requestThisGame = () => {
  const query = searchQuery.value.trim()
  if (!query) return
  track('game_request_click', { path: route.path, props: { q: query } })
  suggestModal.open(query, { fromSearch: true })
}

const formatCategory = (cat: PortCategory) => {
  switch (cat) {
    case 'source_port': return 'Source Port'
    case 'decompilation': return 'Decomp'
    case 'engine_recreation': return 'Engine Recreation'
    case 'emulator': return 'Emulator'
    case 'wrapper': return 'Wrapper'
    case 'vr_injection': return 'VR Injection'
    case 'game_mod': return 'Game Mod'
    default: return cat
  }
}

const formatStatus = (status: PortStatus) => {
  switch (status) {
    case 'released': return 'Released'
    case 'playable_beta': return 'Beta'
    case 'in_development': return 'In Dev'
    default: return status
  }
}

const passesFilters = (port: Port) => {
  if (selectedCategory.value !== 'all' && port.category !== selectedCategory.value) return false
  if (selectedStatus.value && port.status !== selectedStatus.value) return false
  if (selectedHardware.value && !portSupportsHeadset(port.supported_hardware, selectedHardware.value)) return false
  if (selectedOrigin.value && port.origin_platform !== selectedOrigin.value) return false
  if (selectedStyle.value && port.vr_style !== selectedStyle.value) return false
  if (selectedDeveloper.value && port.developer.toLowerCase() !== selectedDeveloper.value.toLowerCase()) return false
  if (onlyNoPc.value && noPcInstall(port.slug) !== 'yes') return false
  return true
}

const rankedSearch = computed(() => {
  const query = searchQuery.value.trim()
  if (!query) return null
  return searchCatalog(ports.value, query)
})

const visibleHits = computed(() => {
  const ranked = rankedSearch.value
  if (!ranked) return []
  return orderSearchHits(ranked.filter(hit => passesFilters(hit.item)), sortBy.value)
})

const suggestionHits = computed(() => {
  const query = searchQuery.value.trim()
  if (!query || filteredPorts.value.length > 0) return []
  const ranked = rankedSearch.value || []
  if (ranked.length) return orderSearchHits(ranked, sortBy.value).slice(0, 3)
  return closestCatalogPorts(ports.value, query, 3)
})

const requestable = computed(() => {
  const query = searchQuery.value.trim()
  if (!query || filteredPorts.value.length > 0) return false
  return (rankedSearch.value || []).length === 0
})

const filteredPorts = computed(() => {
  if (rankedSearch.value) return visibleHits.value.map(hit => hit.item)
  const list = ports.value.filter(passesFilters)
  return sortCatalogPorts(list, sortBy.value)
})
</script>
