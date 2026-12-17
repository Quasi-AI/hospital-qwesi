import dbConnect from '@/lib/mongodb';
import { ttlCached } from '@/lib/ttlCache';
import WebsiteContent from '@/models/WebsiteContent';
import { defaultWebsiteContent, type WebsiteContentData } from '@/lib/defaultWebsiteContent';

export function getMergedWebsiteContent(): Promise<WebsiteContentData> {
  return ttlCached('website-content', 30_000, async () => removeUnavailableServices(await loadMergedWebsiteContent()));
}

// Services that are not offered (no physical hospital yet) must never appear on the public site, even if older
// copy saved in the admin CMS still mentions them.
const UNAVAILABLE = /herbal|nurse|triage|laborator|\blab\b|pharmac|home.?care|health wallet|wallet saving|subscription|membership|monthly plan/i;
const LIST_KEYS = ['heroBullets', 'highlights', 'services', 'values', 'trustPillars', 'careJourneySteps', 'faqItems', 'departments'] as const;

function removeUnavailableServices(c: WebsiteContentData): WebsiteContentData {
  const out = { ...c } as unknown as Record<string, unknown>;
  for (const key of LIST_KEYS) {
    const v = out[key];
    if (Array.isArray(v)) out[key] = v.filter((item) => !UNAVAILABLE.test(typeof item === 'string' ? item : JSON.stringify(item)));
  }
  out.subscriptions = [];
  // No herbalists are onboarded for now: keep the wording about them off saved copy too.
  for (const [k, v] of Object.entries(out)) {
    if (typeof v === 'string') {
      out[k] = v
        .replace(/doctors? (and|or) herbalists?/gi, (m) => (/doctors/i.test(m) ? 'doctors' : 'doctor'))
        .replace(/herbalists? (and|or) doctors?/gi, (m) => (/doctors/i.test(m) ? 'doctors' : 'doctor'));
    }
  }
  return out as unknown as WebsiteContentData;
}

async function loadMergedWebsiteContent(): Promise<WebsiteContentData> {
  try {
    await dbConnect();
    const doc = await WebsiteContent.findOne().lean();
    if (!doc) {
      return { ...defaultWebsiteContent };
    }
    const d = JSON.parse(JSON.stringify(doc)) as Record<string, unknown>;
    delete d._id;
    delete d.__v;
    delete d.createdAt;
    delete d.updatedAt;

    const merged: WebsiteContentData = { ...defaultWebsiteContent };
    (Object.keys(defaultWebsiteContent) as (keyof WebsiteContentData)[]).forEach((key) => {
      const v = d[key as string];
      if (v === undefined || v === null) return;
      if (Array.isArray(v)) {
        if (key === 'heroBullets') {
          (merged as unknown as Record<string, unknown>)[key] = (v as unknown[])
            .map((x) => String(x).trim())
            .filter(Boolean);
          return;
        }
        if (v.length > 0) (merged as unknown as Record<string, unknown>)[key] = v;
        return;
      }
      if (typeof v === 'boolean') {
        (merged as unknown as Record<string, unknown>)[key] = v;
        return;
      }
      if (typeof v === 'string' && v.trim() !== '') {
        (merged as unknown as Record<string, unknown>)[key] = v;
      }
    });
    return merged;
  } catch {
    return { ...defaultWebsiteContent };
  }
}
