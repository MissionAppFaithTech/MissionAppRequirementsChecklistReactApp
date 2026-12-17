import { describe, expect, it } from 'vitest';
import { flattenRequirements } from '@/lib/checklist';
import { allRequirements } from './requirements';

// Expected sub-item codes come from the published spec (MissionAppRequirementsList, 2026-12-17 update:
// Igreja Perseguida, Conteúdos, Página Inicial, Organizações; then persona pages, home as login screen
// and the mandatory admin panel layout). Letter suffixes (e.g. "RF 13.1.a") mark
// additions the spec made inside an existing item, kept as separate checklist items so the original
// item's checkmark stays meaningful.
const EXPECTED_CHILDREN: Record<string, string[]> = {
  'RF 1.4': ['RF 1.4.1', 'RF 1.4.a'],
  'RF 3.1.2': ['RF 3.1.2.a', 'RF 3.1.2.b'],
  'RF 5.4': ['RF 5.4.1', 'RF 5.4.2', 'RF 5.4.3'],
  'RF 6.2': ['RF 6.2.1', 'RF 6.2.2', 'RF 6.2.3', 'RF 6.2.4', 'RF 6.2.5', 'RF 6.2.6', 'RF 6.2.7'],
  'RF 7': ['RF 7.1', 'RF 7.2', 'RF 7.2.a', 'RF 7.3'],
  'RF 13': ['RF 13.1', 'RF 13.1.a', 'RF 13.2', 'RF 13.3', 'RF 13.4', 'RF 13.5', 'RF 13.6', 'RF 13.7', 'RF 13.7.a', 'RF 13.8'],
  'RF 13.8': ['RF 13.8.1', 'RF 13.8.2'],
  'RF 18': ['RF 18.1', 'RF 18.2', 'RF 18.3', 'RF 18.4', 'RF 18.5', 'RF 18.6', 'RF 18.7', 'RF 18.8', 'RF 18.9', 'RF 18.10', 'RF 18.11', 'RF 18.12', 'RF 18.13', 'RF 18.14'],
  'RF 15.2': ['RF 15.2.1', 'RF 15.2.2'],
  'RF 18.10': ['RF 18.10.1', 'RF 18.10.2', 'RF 18.10.3', 'RF 18.10.4', 'RF 18.10.5', 'RF 18.10.6'],
  'RF 18.4': ['RF 18.4.1', 'RF 18.4.2', 'RF 18.4.3', 'RF 18.4.4', 'RF 18.4.5', 'RF 18.4.a'],
  'RF 19': ['RF 19.1', 'RF 19.1.a', 'RF 19.2', 'RF 19.3'],
  'RF 20': ['RF 20.1', 'RF 20.2', 'RF 20.3', 'RF 20.4', 'RF 20.5', 'RF 20.6', 'RF 20.7', 'RF 20.7.a'],
  'RF 20.5': ['RF 20.5.1', 'RF 20.5.2', 'RF 20.5.3', 'RF 20.5.4'],
  'RF 21': ['RF 21.1', 'RF 21.2', 'RF 21.3', 'RF 21.4', 'RF 21.5', 'RF 21.6'],
  'RF 21.4': ['RF 21.4.1', 'RF 21.4.2', 'RF 21.4.3', 'RF 21.4.4', 'RF 21.4.5', 'RF 21.4.6'],
  'RF 22': ['RF 22.1', 'RF 22.2', 'RF 22.3', 'RF 22.4', 'RF 22.5', 'RF 22.6', 'RF 22.7', 'RF 22.8'],
  'RF 22.8': ['RF 22.8.1', 'RF 22.8.2', 'RF 22.8.3', 'RF 22.8.4', 'RF 22.8.5', 'RF 22.8.6'],
  'RF 22.6': ['RF 22.6.1', 'RF 22.6.2', 'RF 22.6.3'],
  'RF 23': ['RF 23.1', 'RF 23.2', 'RF 23.3', 'RF 23.4'],
  'RF 24': ['RF 24.1', 'RF 24.2', 'RF 24.3', 'RF 24.4', 'RF 24.5'],
  'RF 24.2': ['RF 24.2.1', 'RF 24.2.2', 'RF 24.2.3'],
  'RF 25': ['RF 25.1', 'RF 25.2', 'RF 25.3', 'RF 25.4'],
  'NF.1': ['NF 1.1', 'NF 1.2', 'NF 1.3', 'NF 1.4', 'NF 1.5'],
  'NF.2': ['NF 2.1', 'NF 2.2', 'NF 2.3', 'NF 2.4', 'NF 2.4.a', 'NF 2.5'],
  'NF.4': ['NF 4.1', 'NF 4.1.a', 'NF 4.2', 'NF 4.3', 'NF 4.4', 'NF 4.5'],
};

const byCode = new Map(flattenRequirements(allRequirements).map((n) => [n.code, n]));

describe('checklist mirrors the sub-items of the updated spec', () => {
  it.each(Object.entries(EXPECTED_CHILDREN))('%s has the spec sub-items', (parent, children) => {
    expect(byCode.get(parent)?.children?.map((n) => n.code)).toEqual(children);
  });
});
