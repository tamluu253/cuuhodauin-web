#!/usr/bin/env node
/**
 * Google Indexing API Automator for www.cuuhodauin.com
 * Reads GA_CLIENT_EMAIL & GA_PRIVATE_KEY from .env.local (or sibling workspace .env.local)
 * and sends URL_UPDATED notifications for priority Pillar Pages & Flagship Articles.
 */

const fs = require('fs');
const path = require('path');
const { google } = require('googleapis');

const DOMAIN = 'https://www.cuuhodauin.com';

const urlsToIndex = [
  `${DOMAIN}/`,
  `${DOMAIN}/dich-vu`,
  `${DOMAIN}/bang-gia`,
  `${DOMAIN}/dich-vu/cuu-ho-dau-in-ricoh-gen5-gen6`,
  `${DOMAIN}/dich-vu/cuu-ho-dau-in-kyocera-kj4a-kj4b`,
  `${DOMAIN}/dich-vu/cuu-ho-dau-in-konica-1024i`,
  `${DOMAIN}/dich-vu/cuu-ho-dau-in-epson-i3200-dx5`,
  `${DOMAIN}/dich-vu/thong-bec-phun-cij-tij`,
  `${DOMAIN}/kien-thuc`,
  `${DOMAIN}/kien-thuc/quy-trinh-cuu-ho-dau-in-ricoh-gen5`,
  `${DOMAIN}/kien-thuc/phuc-hoi-dau-in-ricoh-gen6-kho-muc-uv`,
  `${DOMAIN}/kien-thuc/case-study-cuu-ho-dau-in-kyocera-kj4a`,
  `${DOMAIN}/kien-thuc/case-study-cuu-ho-konica-1024i-thanh-cong`,
  `${DOMAIN}/kien-thuc/khac-phuc-loi-epson-i3200-lech-tia-thong-kenh`,
  `${DOMAIN}/kien-thuc/bao-gia-phuc-hoi-dau-in-cong-nghiep`,
];

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const content = fs.readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    let val = trimmed.slice(eqIndex + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

async function pingGoogle() {
  loadEnvFile(path.join(process.cwd(), '.env.local'));
  loadEnvFile(path.join(process.cwd(), '..', 'vnpis-web', '.env.local'));
  loadEnvFile(path.join(process.cwd(), '..', 'inanvnpis-web', '.env.local'));

  const clientEmail = process.env.GA_CLIENT_EMAIL?.trim();
  const privateKey = process.env.GA_PRIVATE_KEY?.trim()?.replace(/\\n/g, '\n');

  if (!clientEmail || !privateKey) {
    console.error('❌ Thiếu GA_CLIENT_EMAIL hoặc GA_PRIVATE_KEY trong .env.local');
    process.exit(1);
  }

  const auth = new google.auth.GoogleAuth({
    credentials: { client_email: clientEmail, private_key: privateKey },
    scopes: ['https://www.googleapis.com/auth/indexing'],
  });

  const indexing = google.indexing({ version: 'v3', auth });
  let ok = 0;

  for (const url of urlsToIndex) {
    try {
      await indexing.urlNotifications.publish({
        requestBody: { url, type: 'URL_UPDATED' },
      });
      console.log(`✅ Đã ping Indexing API: ${url}`);
      ok++;
    } catch (error) {
      console.warn(`⚠️ Không thể ping ${url}: ${error.message}`);
      if (error.message?.includes('API has not been used') || error.message?.includes('Permission denied')) {
        break;
      }
    }
    await new Promise((r) => setTimeout(r, 300));
  }

  console.log(`🎯 Hoàn tất ping ${ok}/${urlsToIndex.length} URL.`);
}

pingGoogle();
