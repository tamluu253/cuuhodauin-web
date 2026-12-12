import { google } from 'googleapis';

const siteUrlsToTry = [
  'https://www.cuuhodauin.com/',
  'sc-domain:cuuhodauin.com',
  'https://cuuhodauin.com/',
  'http://cuuhodauin.com/',
];

export interface GscKeyword {
  rank: number;
  query: string;
  clicks: number;
  impressions: number;
  ctr: string;
  position: string;
}

export interface GscPage {
  rank: number;
  page: string;
  clicks: number;
  impressions: number;
  ctr: string;
  position: string;
}

export interface GscData {
  siteUrl: string | null;
  totalClicks: number;
  totalImpressions: number;
  avgCtr: string;
  avgPosition: string;
  topKeywords: GscKeyword[];
  topPages: GscPage[];
}

function getCredentials() {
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

  return { clientEmail, privateKey };
}

export async function getGscData(periodDays: number = 30): Promise<GscData> {
  const empty: GscData = {
    siteUrl: null,
    totalClicks: 0,
    totalImpressions: 0,
    avgCtr: '0.0%',
    avgPosition: '-',
    topKeywords: [],
    topPages: [],
  };

  const { clientEmail, privateKey } = getCredentials();
  if (!clientEmail || !privateKey) {
    return empty;
  }

  // GSC API automatically returns up to the latest available date when endDate is today
  const endDateObj = new Date();
  const startDateObj = new Date(Date.now() - Math.max(periodDays, 1) * 24 * 60 * 60 * 1000);

  const endDate = endDateObj.toISOString().split('T')[0];
  const startDate = startDateObj.toISOString().split('T')[0];

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
    });

    const searchconsole = google.searchconsole({ version: 'v1', auth });

    for (const siteUrl of siteUrlsToTry) {
      try {
        const [totalsRes, queriesRes, pagesRes] = await Promise.all([
          searchconsole.searchanalytics.query({
            siteUrl,
            requestBody: {
              startDate,
              endDate,
            },
          }),
          searchconsole.searchanalytics.query({
            siteUrl,
            requestBody: {
              startDate,
              endDate,
              dimensions: ['query'],
              rowLimit: 50,
            },
          }),
          searchconsole.searchanalytics.query({
            siteUrl,
            requestBody: {
              startDate,
              endDate,
              dimensions: ['page'],
              rowLimit: 20,
            },
          }),
        ]);

        const totalRow = totalsRes.data.rows?.[0];
        const topKeywords: GscKeyword[] = (queriesRes.data.rows || []).map((row, i) => ({
          rank: i + 1,
          query: row.keys?.[0] || 'Unknown',
          clicks: row.clicks || 0,
          impressions: row.impressions || 0,
          ctr: ((row.ctr || 0) * 100).toFixed(1) + '%',
          position: row.position ? row.position.toFixed(1) : '-',
        }));

        const topPages: GscPage[] = (pagesRes.data.rows || []).map((row, i) => ({
          rank: i + 1,
          page: row.keys?.[0] || '',
          clicks: row.clicks || 0,
          impressions: row.impressions || 0,
          ctr: ((row.ctr || 0) * 100).toFixed(1) + '%',
          position: row.position ? row.position.toFixed(1) : '-',
        }));

        return {
          siteUrl,
          totalClicks: totalRow?.clicks || 0,
          totalImpressions: totalRow?.impressions || 0,
          avgCtr: ((totalRow?.ctr || 0) * 100).toFixed(1) + '%',
          avgPosition: totalRow?.position ? totalRow.position.toFixed(1) : '-',
          topKeywords,
          topPages,
        };
      } catch {
        continue;
      }
    }

    return empty;
  } catch {
    return empty;
  }
}

export async function getTopKeywords(periodDays: number = 30) {
  const data = await getGscData(periodDays);
  return data.topKeywords;
}
