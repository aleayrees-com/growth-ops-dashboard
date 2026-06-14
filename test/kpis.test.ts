import { describe, expect, it } from 'vitest';
import { summarizeGrowthOps, type CampaignMetric } from '../src/kpis.js';

const campaigns: readonly CampaignMetric[] = [
  {
    id: 'cmp_meta_search_001',
    channel: 'Meta Ads',
    campaignName: 'Lead Magnet - Pesquisa',
    spend: 740.5,
    impressions: 39200,
    clicks: 1084,
    leads: 86,
    qualifiedLeads: 31,
    opportunities: 12,
    sales: 4,
    revenue: 6800,
  },
  {
    id: 'cmp_google_intent_002',
    channel: 'Google Ads',
    campaignName: 'Alta Intencao - Servico',
    spend: 920,
    impressions: 11800,
    clicks: 612,
    leads: 44,
    qualifiedLeads: 24,
    opportunities: 11,
    sales: 5,
    revenue: 10200,
  },
  {
    id: 'cmp_whatsapp_retarget_003',
    channel: 'WhatsApp',
    campaignName: 'Reativacao - Base',
    spend: 180,
    impressions: 9200,
    clicks: 310,
    leads: 52,
    qualifiedLeads: 18,
    opportunities: 8,
    sales: 3,
    revenue: 4200,
  },
];

describe('summarizeGrowthOps', () => {
  it('aggregates core funnel metrics', () => {
    const summary = summarizeGrowthOps(campaigns);

    expect(summary.overall.spend).toBe(1840.5);
    expect(summary.overall.leads).toBe(182);
    expect(summary.overall.sales).toBe(12);
    expect(summary.overall.roas).toBe(11.52);
    expect(summary.byChannel['Google Ads'].cac).toBe(184);
  });
});
