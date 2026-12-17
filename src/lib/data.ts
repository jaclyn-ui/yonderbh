import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

export const reader = createReader(process.cwd(), keystaticConfig);

export async function getSettings() {
  const s = await reader.singletons.settings.readOrThrow();
  return {
    ...s,
    addressLine: `${s.street}, ${s.city}, ${s.state} ${s.zip}`,
    mapEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(
      `${s.street}, ${s.city}, ${s.state} ${s.zip}`
    )}&output=embed`,
  };
}

export async function getPrograms() {
  const all = await reader.collections.programs.all();
  return all
    .map((p) => ({ slug: p.slug, ...p.entry }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export async function getProgramsByCluster(cluster: 'treatment' | 'therapies' | 'programs') {
  const all = await getPrograms();
  return all.filter((p) => p.cluster === cluster);
}

export async function getStaff() {
  const all = await reader.collections.staff.all();
  return all
    .map((s) => ({ slug: s.slug, ...s.entry }))
    .sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}
