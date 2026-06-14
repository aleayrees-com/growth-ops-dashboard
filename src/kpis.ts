export interface CampaignMetric {
  readonly id: string;
  readonly channel: string;
  readonly campaignName: string;
  readonly spend: number;
  readonly impressions: number;
  readonly clicks: number;
  readonly leads: number;
  readonly qualifiedLeads: number;
  readonly opportunities: number;
  readonly sales: number;
  readonly revenue: number;
}

export interface FunnelSummary {
  readonly spend: number;
  readonly impressions: number;
  readonly clicks: number;
  readonly leads: number;
  readonly qualifiedLeads: number;
  readonly opportunities: number;
  readonly sales: number;
  readonly revenue: number;
  readonly ctr: number;
  readonly cpc: number;
  readonly cpl: number;
  readonly cpql: number;
  readonly cac: number;
  readonly roas: number;
  readonly leadToQualifiedRate: number;
  readonly qualifiedToOpportunityRate: number;
  readonly opportunityToSaleRate: number;
}

export interface GrowthOpsSummary {
  readonly overall: FunnelSummary;
  readonly byChannel: Readonly<Record<string, FunnelSummary>>;
}

const round = (value: number): number => Math.round(value * 100) / 100;

const divide = (numerator: number, denominator: number): number => {
  if (denominator === 0) {
    return 0;
  }
  return round(numerator / denominator);
};

const summarize = (campaigns: readonly CampaignMetric[]): FunnelSummary => {
  const total = campaigns.reduce(
    (acc, campaign) => ({
      spend: acc.spend + campaign.spend,
      impressions: acc.impressions + campaign.impressions,
      clicks: acc.clicks + campaign.clicks,
      leads: acc.leads + campaign.leads,
      qualifiedLeads: acc.qualifiedLeads + campaign.qualifiedLeads,
      opportunities: acc.opportunities + campaign.opportunities,
      sales: acc.sales + campaign.sales,
      revenue: acc.revenue + campaign.revenue,
    }),
    {
      spend: 0,
      impressions: 0,
      clicks: 0,
      leads: 0,
      qualifiedLeads: 0,
      opportunities: 0,
      sales: 0,
      revenue: 0,
    },
  );

  return {
    ...total,
    spend: round(total.spend),
    revenue: round(total.revenue),
    ctr: divide(total.clicks, total.impressions),
    cpc: divide(total.spend, total.clicks),
    cpl: divide(total.spend, total.leads),
    cpql: divide(total.spend, total.qualifiedLeads),
    cac: divide(total.spend, total.sales),
    roas: divide(total.revenue, total.spend),
    leadToQualifiedRate: divide(total.qualifiedLeads, total.leads),
    qualifiedToOpportunityRate: divide(total.opportunities, total.qualifiedLeads),
    opportunityToSaleRate: divide(total.sales, total.opportunities),
  };
};

export const summarizeGrowthOps = (campaigns: readonly CampaignMetric[]): GrowthOpsSummary => {
  const channels = campaigns.reduce<Record<string, CampaignMetric[]>>((acc, campaign) => {
    acc[campaign.channel] = [...(acc[campaign.channel] ?? []), campaign];
    return acc;
  }, {});

  return {
    overall: summarize(campaigns),
    byChannel: Object.fromEntries(
      Object.entries(channels).map(([channel, channelCampaigns]) => [channel, summarize(channelCampaigns)]),
    ),
  };
};

