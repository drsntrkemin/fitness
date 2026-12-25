function ozet(metin: string): number {
  let h = 2166136261;
  for (const k of metin) h = Math.imul(h ^ k.codePointAt(0)!, 16777619);
  return h >>> 0;
}

/** Aynı tohumla hep aynı sırayı verir: ekran yenilenince seçeneklerin yeri değişmez. */
export function karistir<T>(liste: readonly T[], tohum: string): T[] {
  const l = [...liste];
  let h = ozet(tohum);
  for (let i = l.length - 1; i > 0; i--) {
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const j = h % (i + 1);
    [l[i], l[j]] = [l[j], l[i]];
  }
  return l;
}

/** Sıralama sorusu için: tesadüfen doğru sıra çıkarsa bir kaydırır, soru çözülmüş açılmaz. */
export function karisikSira<T>(liste: readonly T[], tohum: string): T[] {
  const l = karistir(liste, tohum);
  return l.every((x, i) => x === liste[i]) ? [...l.slice(1), l[0]] : l;
}
