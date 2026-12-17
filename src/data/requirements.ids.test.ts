import { describe, expect, it } from 'vitest';
import { flattenRequirements } from '@/lib/checklist';
import { allRequirements } from './requirements';

// Node ids are the keys of everyone's saved checkmarks (localStorage + Vercel KV).
// Snapshot of every id that existed before the 2026-12-17 spec update (Igreja Perseguida,
// Conteúdos, Página Inicial, Organizações). An id may only disappear if it is listed in
// RETIRED_IDS: those requirements changed meaning, so their old checkmarks must not carry over.
const BASELINE_IDS = [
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
];

const RETIRED_IDS = [
  'rf-5-4-1', // campaigns are no longer recommended in the Impact Projects tab (RF 13.4.1)
  'rf-6-2-1', // Home now opens the admin-managed home page, feed is one section (RF 24)
  'rf-13-3', // campaign page lists its projects; the "Ir para a seção de Projetos" button is gone
  'rf-13-4-1', // campaigns are no longer shown at the top of the Impact Projects section
  'rf-14-4', // curated projects come first, but no campaign container is shown anymore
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
