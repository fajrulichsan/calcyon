
export const SUBSOALS = ['1a','1b','2a','2b','3a','3b','4a','4b', '4c'] as const;

export function extractSubScoresWotWou(record: any) {
  const items = record?.score?.items ?? [];
  const map: Record<string, { wot: number; wou: number }> = {};

  if (Array.isArray(items)) {
    for (const it of items) {
      if (!it?.subSoal) continue;
      map[it.subSoal] = {
        wot: Number(it.wot) || 0,
        wou: Number(it.wou) || 0,
      };
    }
  }

  const out: Record<string, number> = {};
  SUBSOALS.forEach(k => {
    const pair = map[k] ?? { wot: 0, wou: 0 };
    out[`${k}_WoU`] = pair.wou;
    out[`${k}_WoT`] = pair.wot;
  });

  console.log(out, "excel")
  return out;
}
