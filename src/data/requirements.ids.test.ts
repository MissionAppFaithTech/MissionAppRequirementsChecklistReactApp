import { describe, expect, it } from 'vitest';
import { flattenRequirements } from '@/lib/checklist';
import { allRequirements } from './requirements';

// Node ids are the keys of everyone's saved checkmarks (localStorage + Vercel KV).
// Every id that was ever published. An id may only disappear if it is listed in RETIRED_IDS:
// those requirements changed meaning, so their old checkmarks must not carry over.
// Append the ids of each release to BASELINE_IDS; never remove entries from either list.
const BASELINE_IDS = [
  // before the 2026-12-17 update (Igreja Perseguida, Conteúdos, Página Inicial, Organizações)
  'rf-1', 'rf-1-1', 'rf-1-2', 'rf-1-3', 'rf-1-4', 'rf-1-4-1', 'rf-1-5', 'rf-2', 'rf-2-1', 'rf-2-1-faith',
  'rf-2-1-new-faith', 'rf-2-1-persist', 'rf-2-3', 'rf-2-3-photo', 'rf-2-3-username', 'rf-3', 'rf-3-1',
  'rf-3-1-data', 'rf-3-1-agency', 'rf-3-1-agency-modal', 'rf-3-1-profile', 'rf-3-2', 'rf-3-3', 'rf-3-4',
  'rf-3-5', 'rf-4', 'rf-4-1', 'rf-4-1-1', 'rf-4-1-2', 'rf-4-2', 'rf-4-2-1', 'rf-4-2-2', 'rf-4-3', 'rf-4-3-1',
  'rf-4-3-2', 'rf-4-4', 'rf-4-4-1', 'rf-4-4-2', 'rf-4-5', 'rf-4-5-1', 'rf-4-5-2', 'rf-5', 'rf-5-1',
  'rf-5-1-1', 'rf-5-1-2', 'rf-5-2', 'rf-5-2-1', 'rf-5-2-2', 'rf-5-3', 'rf-5-3-1', 'rf-5-4', 'rf-5-4-1',
  'rf-5-4-2', 'rf-5-5', 'rf-5-5-1', 'rf-5-5-2', 'rf-6', 'rf-6-1', 'rf-6-2', 'rf-6-2-1', 'rf-6-2-2',
  'rf-6-2-3', 'rf-6-2-4', 'rf-6-2-5', 'rf-6-3', 'rf-7', 'rf-7-1', 'rf-7-2', 'rf-7-3', 'rf-8', 'rf-8-1',
  'rf-8-1-caption', 'rf-8-1-images', 'rf-8-2', 'rf-8-3', 'rf-8-4', 'rf-8-5', 'rf-9', 'rf-9-1', 'rf-9-2',
  'rf-9-2-cover', 'rf-9-2-campaign', 'rf-9-3', 'rf-9-4', 'rf-10', 'rf-10-1', 'rf-10-2', 'rf-10-3', 'rf-10-4',
  'rf-10-5', 'rf-10-6', 'rf-10-7', 'rf-11', 'rf-11-1', 'rf-11-2', 'rf-11-3', 'rf-11-4', 'rf-11-5', 'rf-11-6',
  'rf-12', 'rf-12-1', 'rf-12-1-1', 'rf-12-1-2', 'rf-12-1-4', 'rf-12-2', 'rf-12-3', 'rf-13', 'rf-13-1',
  'rf-13-2', 'rf-13-3', 'rf-13-4', 'rf-13-4-1', 'rf-13-4-2', 'rf-13-4-3', 'rf-13-5', 'rf-13-6', 'rf-13-7',
  'rf-14', 'rf-14-1', 'rf-14-2', 'rf-14-2-1', 'rf-14-2-2', 'rf-14-2-3', 'rf-14-2-4', 'rf-14-2-5',
  'rf-14-2-6', 'rf-14-3', 'rf-14-4', 'rf-15', 'rf-15-1', 'rf-15-2', 'rf-15-3', 'rf-15-4', 'rf-15-5', 'rf-16',
  'rf-16-1', 'rf-16-2', 'rf-16-3', 'rf-16-4', 'rf-16-5', 'rf-16-6', 'rf-17', 'rf-17-1', 'rf-17-2', 'rf-17-3',
  'rf-18', 'rf-18-1', 'rf-18-2', 'rf-18-3', 'rf-18-3-1', 'rf-18-3-2', 'rf-18-4', 'rf-18-4-1', 'rf-18-4-2',
  'rf-18-4-3', 'rf-18-4-4', 'rf-18-4-5', 'rf-18-5', 'rf-18-5-1', 'rf-18-5-2', 'rf-18-6', 'rf-18-6-1',
  'rf-18-6-2', 'rf-19', 'rf-19-1', 'rf-19-2', 'rf-19-3', 'rf-20', 'rf-20-1', 'rf-20-2', 'rf-20-3', 'rf-20-4',
  'rf-20-5', 'rf-20-5-1', 'rf-20-5-2', 'rf-20-5-3', 'rf-20-6', 'rf-20-7', 'rnf-1', 'rnf-1-1', 'rnf-1-2',
  'rnf-1-3', 'rnf-1-4', 'rnf-2', 'rnf-2-1', 'rnf-2-2', 'rnf-2-3', 'rnf-2-4', 'rnf-2-5', 'rnf-3', 'rnf-3-1',
  'rnf-4', 'rnf-4-1', 'rnf-4-2', 'rnf-4-3', 'rnf-4-4', 'rnf-4-5', 'rnf-4-5-context', 'rnf-4-5-breadcrumb',
  'rnf-4-5-privacy', 'rnf-5', 'rnf-5-1', 'rnf-5-2', 'rnf-5-3', 'rnf-6', 'rnf-6-1',
  // added by the 2026-12-17 update
  'rf-1-4-new-routes', 'rf-3-1-agency-unverified', 'rf-5-4-1-projects', 'rf-5-4-3', 'rf-6-2-1-home',
  'rf-6-2-6', 'rf-6-2-7', 'rf-7-2-content', 'rf-13-1-type-agency', 'rf-13-3-page', 'rf-13-4-1-outside',
  'rf-13-7-persecuted', 'rf-13-8', 'rf-13-8-1', 'rf-13-8-2', 'rf-14-4-curation', 'rf-18-4-persecuted',
  'rf-18-7', 'rf-18-8', 'rf-18-9', 'rf-18-10', 'rf-18-11', 'rf-19-1-persecuted', 'rf-20-5-4',
  'rf-20-7-extended', 'rf-21', 'rf-21-1', 'rf-21-2', 'rf-21-3', 'rf-21-4', 'rf-21-4-1', 'rf-21-4-2',
  'rf-21-4-3', 'rf-21-4-4', 'rf-21-5', 'rf-21-6', 'rf-22', 'rf-22-1', 'rf-22-2', 'rf-22-3', 'rf-22-4',
  'rf-22-5', 'rf-22-6', 'rf-22-6-1', 'rf-22-6-2', 'rf-22-6-3', 'rf-22-7', 'rf-23', 'rf-23-1', 'rf-23-2',
  'rf-23-3', 'rf-23-4', 'rf-24', 'rf-24-1', 'rf-24-2', 'rf-24-3', 'rf-25', 'rf-25-1', 'rf-25-2', 'rf-25-3',
  'rf-25-4', 'rnf-1-5', 'rnf-2-4-invalidation', 'rnf-4-1-domain',
  // published by the 2026-12-17 second and third rounds
  'rf-4-4-2-feeds', 'rf-5-3-1-home', 'rf-6-2-1-login-home', 'rf-7-2-search-content', 'rf-11-4-explore',
  'rf-18-1-pending', 'rf-18-10-1', 'rf-18-10-2', 'rf-18-10-3', 'rf-18-10-4', 'rf-18-10-5', 'rf-18-10-6',
  'rf-18-12', 'rf-18-13', 'rf-18-14', 'rf-21-4-1-rules', 'rf-21-4-4-cards', 'rf-21-4-5', 'rf-21-4-6',
  'rf-22-4-lifecycle', 'rf-22-8', 'rf-22-8-1', 'rf-22-8-2', 'rf-22-8-3', 'rf-22-8-4', 'rf-22-8-5',
  'rf-22-8-6', 'rf-24-2-sections', 'rf-24-2-sections-mode', 'rf-24-2-sections-config', 'rf-24-3-fixed-feed',
  'rf-24-4', 'rf-24-5',
];

const RETIRED_IDS = [
  'rf-5-4-1', // campaigns are no longer recommended in the Impact Projects tab (RF 13.4.1)
  'rf-6-2-1', // Home now opens the admin-managed home page, feed is one section (RF 24)
  'rf-13-3', // campaign page lists its projects; the "Ir para a seção de Projetos" button is gone
  'rf-13-4-1', // campaigns are no longer shown at the top of the Impact Projects section
  'rf-14-4', // curated projects come first, but no campaign container is shown anymore
  // 2026-12-17, second round (persona pages, home as login screen, admin panel layout):
  'rf-4-4-2', // personal feed moved to the profile's Postagens tab, connections feed to the home page
  'rf-5-3-1', // the feed is no longer a profile tab; it sits at the end of the home page
  'rf-6-2-1-home', // feed is fixed at the end of the home page, not a configurable section
  'rf-7-2-content', // persona results now open the persona page instead of the campaign page
  'rf-11-4', // supporter profile keeps only the Explorar tab
  'rf-18-1', // the panel's default tab is now Visão Geral; approval lives under Usuários > Missionários
  'rf-21-4-1', // personas now have their own page, always tied to the campaign
  'rf-21-4-4', // personas are shown as vertically stacked cards linking to the persona page
  'rf-24-2', // LATEST_POSTS is no longer a configurable section type
  'rf-24-3', // feed is fixed at the end of the page instead of being a section
  // 2026-12-17, third round (content form, home page editing):
  'rf-22-4', // "em destaque" now means selected in a Destaques section of the home page
  // 2026-12-17, fourth round (featured campaign on the home page):
  'rf-18-10-4', // the panel block became "Em destaque" and also lists the featured campaign
];

describe('saved checklist progress survives requirement updates', () => {
  const current = new Set(flattenRequirements(allRequirements).map((n) => n.id));

  it('keeps every pre-existing id unless it was deliberately retired', () => {
    expect(BASELINE_IDS.filter((id) => !current.has(id) && !RETIRED_IDS.includes(id))).toEqual([]);
  });

  it('really removes the retired ids, so their stale checkmarks are dropped on load', () => {
    expect(RETIRED_IDS.filter((id) => current.has(id))).toEqual([]);
  });

  it('only retires ids that existed in the baseline', () => {
    expect(RETIRED_IDS.filter((id) => !BASELINE_IDS.includes(id))).toEqual([]);
  });
});
