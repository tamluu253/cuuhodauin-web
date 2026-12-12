export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { NextResponse } from 'next/server';
import { BetaAnalyticsDataClient } from '@google-analytics/data';
import { getGscData } from '@/app/dbg/gsc';

// GA4 Property ID thực tế của Measurement ID G-Y2MV182611 (dùng chung multi-domain VNPIS, lọc riêng hostName cuuhodauin.com)
const propertyId = '549663166';

const cuuhodauinHostFilter = {
  filter: {
    fieldName: 'hostName',
    stringFilter: {
      matchType: 'CONTAINS' as const,
      value: 'cuuhodauin.com',
    },
  },
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const period = searchParams.get('period') || 'week';

  // Calculate date ranges
  const endDate = 'today';
  let startDate = '7daysAgo';

  if (period === 'day') {
    startDate = 'today';
  } else if (period === 'week') {
    startDate = '7daysAgo';
  } else if (period === 'month') {
    startDate = '30daysAgo';
  } else if (period === 'quarter') {
    startDate = '90daysAgo';
  } else if (period === 'year') {
    startDate = '365daysAgo';
  }

  // Check if GA credentials exist
  let clientEmail = process.env.GA_CLIENT_EMAIL?.trim();
  let privateKey = process.env.GA_PRIVATE_KEY?.trim();

  if (clientEmail?.startsWith('"') && clientEmail.endsWith('"')) {
    clientEmail = clientEmail.slice(1, -1);
  }
  if (privateKey?.startsWith('"') && privateKey.endsWith('"')) {
    privateKey = privateKey.slice(1, -1);
  }
  if (privateKey) {
    privateKey = privateKey.replace(/\\n/g, '\n');
  }

  if (!clientEmail || !privateKey) {
    return NextResponse.json({
      sessions: 0,
      newUsers: 0,
      eventCount: 0,
      pageViews: 0,
      topPages: [],
      topKeywords: [],
      gscPages: [],
      gscTotals: {
        totalClicks: 0,
        totalImpressions: 0,
        avgCtr: '0.0%',
        avgPosition: '-',
      },
      error: 'Vui lòng bổ sung GA_CLIENT_EMAIL và GA_PRIVATE_KEY trong Vercel Environment Variables để xem dữ liệu tự động.',
    });
  }

  try {
    const analyticsDataClient = new BetaAnalyticsDataClient({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
    });

    const periodDaysMap: Record<string, number> = {
      day: 1,
      week: 7,
      month: 30,
      quarter: 90,
      year: 365,
    };
    const periodDays = periodDaysMap[period] || 7;

    const [[overviewResponse], [pagesResponse], gscData] = await Promise.all([
      analyticsDataClient.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate, endDate }],
        dimensionFilter: cuuhodauinHostFilter,
        metrics: [
          { name: 'sessions' },
          { name: 'newUsers' },
          { name: 'eventCount' },
          { name: 'screenPageViews' },
        ],
      }),
      analyticsDataClient.runReport({
        property: `properties/${propertyId}`,
        dateRanges: [{ startDate, endDate }],
        dimensionFilter: cuuhodauinHostFilter,
        dimensions: [{ name: 'pageTitle' }, { name: 'pagePath' }],
        metrics: [{ name: 'screenPageViews' }],
        orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
        limit: 15,
      }),
      getGscData(periodDays),
    ]);

    const sessions = parseInt(overviewResponse.rows?.[0]?.metricValues?.[0]?.value || '0', 10);
    const newUsers = parseInt(overviewResponse.rows?.[0]?.metricValues?.[1]?.value || '0', 10);
    const eventCount = parseInt(overviewResponse.rows?.[0]?.metricValues?.[2]?.value || '0', 10);
    const pageViews = parseInt(overviewResponse.rows?.[0]?.metricValues?.[3]?.value || '0', 10);

    const topPages = (pagesResponse.rows || [])
      .map((row) => ({
        title: row.dimensionValues?.[0]?.value || 'Trang chưa đặt tên',
        path: row.dimensionValues?.[1]?.value || '/',
        views: parseInt(row.metricValues?.[0]?.value || '0', 10),
      }))
      .filter(
        (page) =>
          !page.path.startsWith('/dbg') &&
          !page.title.includes('INANVNPIS') &&
          !page.title.includes('VNPIS Solutions')
      )
      .slice(0, 10);

    const ctr = sessions > 0 ? ((eventCount / sessions) * 100).toFixed(1) + '%' : '0.0%';

    return NextResponse.json({
      sessions,
      newUsers,
      eventCount,
      pageViews,
      ctr,
      topPages,
      topKeywords: gscData.topKeywords,
      gscPages: gscData.topPages,
      gscTotals: {
        totalClicks: gscData.totalClicks,
        totalImpressions: gscData.totalImpressions,
        avgCtr: gscData.avgCtr,
        avgPosition: gscData.avgPosition,
      },
    });
  } catch (err: any) {
    console.error('Analytics API Error:', err);
    return NextResponse.json({
      sessions: 0,
      newUsers: 0,
      eventCount: 0,
      pageViews: 0,
      topPages: [],
      topKeywords: [],
      gscPages: [],
      gscTotals: {
        totalClicks: 0,
        totalImpressions: 0,
        avgCtr: '0.0%',
        avgPosition: '-',
      },
      error: err.message,
    });
  }
}
