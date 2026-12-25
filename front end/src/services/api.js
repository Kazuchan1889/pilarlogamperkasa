// Backend-ready API service layer.
// Currently serves structured local data and simulates RFQ submission.
// When the `back end` service is built, configure VITE_API_BASE_URL in `.env`
// and switch USE_REMOTE_API to true without modifying UI components.

import {
  companyInfo,
  operationalStrengths,
  workshopFacilities,
  clientSectors,
  featuredClients,
} from '../data/companyData';
import {
  finishedProducts,
  engineeringServices,
  productCategories,
  serviceCategories,
  txlFurnaceModels,
  furnaceComparison,
  thermocoupleAlloys,
} from '../data/catalogData';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const USE_REMOTE_API = Boolean(API_BASE_URL);

export async function getCompanyProfile() {
  if (USE_REMOTE_API) {
    const res = await fetch(`${API_BASE_URL}/api/company`);
    if (res.ok) return res.json();
  }
  return {
    companyInfo,
    operationalStrengths,
    workshopFacilities,
    clientSectors,
    featuredClients,
  };
}

export async function getCatalog() {
  if (USE_REMOTE_API) {
    const res = await fetch(`${API_BASE_URL}/api/catalog`);
    if (res.ok) return res.json();
  }
  return {
    finishedProducts,
    engineeringServices,
    productCategories,
    serviceCategories,
    txlFurnaceModels,
    furnaceComparison,
    thermocoupleAlloys,
  };
}

export async function submitInquiry(payload) {
  if (USE_REMOTE_API) {
    const res = await fetch(`${API_BASE_URL}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      throw new Error('Failed to submit inquiry');
    }
    return res.json();
  }

  // Simulated async response until backend is wired
  await new Promise((resolve) => setTimeout(resolve, 450));
  return {
    ok: true,
    referenceId: `PLP-${Date.now().toString().slice(-6)}`,
    submittedAt: new Date().toISOString(),
    data: payload,
  };
}
