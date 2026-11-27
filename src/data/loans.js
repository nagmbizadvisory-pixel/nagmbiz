export const LOAN_CATEGORIES = [
  'All',
  'Government-Supported Business Loans',
  'MSME Credit Support',
  'Startup Credit Guarantee Schemes',
  'Agriculture & Food-Processing Finance',
];

export const LOANS_DATA = [
  {
    id: 'pmmy-mudra',
    name: 'Pradhan Mantri Mudra Yojana (PMMY)',
    category: 'Government-Supported Business Loans',
    supportType: 'Collateral-Free Micro & Small Business Loan (Shishu, Kishor, Tarun & Tarun Plus)',
    maxLimit: 'Up to ₹20 Lakhs (varies by Mudra category & borrower track record)',
    eligibility:
      'Non-corporate, non-farm micro and small enterprises in manufacturing, trading, services, and allied agriculture activities applying through banks, NBFCs, or MFIs.',
    officialSource: 'https://www.mudra.org.in/',
    sourceLabel: 'mudra.org.in',
  },
  {
    id: 'cgtmse',
    name: 'CGTMSE Credit Guarantee Scheme for MSEs',
    category: 'MSME Credit Support',
    supportType: 'Collateral-Free Credit Guarantee Coverage (Term Loan & Working Capital)',
    maxLimit: 'Guarantee coverage on eligible credit facilities up to ₹5 Crore (per CGTMSE norms)',
    eligibility:
      'New and existing Micro and Small Enterprises with valid Udyam Registration seeking collateral-free credit through Member Lending Institutions (MLIs).',
    officialSource: 'https://www.cgtmse.in/',
    sourceLabel: 'cgtmse.in',
  },
  {
    id: 'stand-up-india',
    name: 'Stand-Up India Scheme',
    category: 'Government-Supported Business Loans',
    supportType: 'Greenfield Enterprise Composite Loan (Term Loan + Working Capital)',
    maxLimit: '₹10 Lakhs to ₹1 Crore',
    eligibility:
      'SC/ST and/or Women entrepreneurs aged 18+ establishing a greenfield enterprise in manufacturing, services, agri-allied, or trading sectors.',
    officialSource: 'https://www.standupmitra.in/',
    sourceLabel: 'standupmitra.in',
  },
  {
    id: 'cgss-startup',
    name: 'Credit Guarantee Scheme for Startups (CGSS)',
    category: 'Startup Credit Guarantee Schemes',
    supportType: 'Collateral-Free Credit Guarantee Coverage for Startups',
    maxLimit: 'Guarantee coverage up to ₹10 Crore per eligible borrower (under NCGTC guidelines)',
    eligibility:
      'DPIIT-recognized startups fulfilling operational, revenue/growth, and Member Institution credit appraisal standards.',
    officialSource: 'https://www.startupindia.gov.in/',
    sourceLabel: 'startupindia.gov.in',
  },
  {
    id: 'sidbi-msme',
    name: 'SIDBI MSME Term Loan & Working Capital Schemes',
    category: 'MSME Credit Support',
    supportType: 'Direct MSME Machinery, Expansion & Working Capital Financing',
    maxLimit: 'Subject to scheme variant, financials, and SIDBI credit appraisal',
    eligibility:
      'Udyam-registered MSMEs with sound financial statements, GST compliance, and viable project or expansion plans.',
    officialSource: 'https://www.sidbi.in/',
    sourceLabel: 'sidbi.in',
  },
  {
    id: 'pm-vishwakarma',
    name: 'PM Vishwakarma Enterprise Development Credit',
    category: 'Government-Supported Business Loans',
    supportType: 'Collateral-Free Concessional Enterprise Loan',
    maxLimit: 'Up to ₹3 Lakhs (₹1 Lakh in 1st tranche + ₹2 Lakhs in 2nd tranche)',
    eligibility:
      'Traditional artisans and craftspeople across eligible trades verified and registered via the official PM Vishwakarma portal.',
    officialSource: 'https://pmvishwakarma.gov.in/',
    sourceLabel: 'pmvishwakarma.gov.in',
  },
  {
    id: 'aif-loan',
    name: 'Agriculture Infrastructure Fund (AIF) Loan Facility',
    category: 'Agriculture & Food-Processing Finance',
    supportType: 'Post-Harvest & Agri-Infra Term Loan with Interest Subvention',
    maxLimit: '3% interest subvention on loans up to ₹2 Crore (higher project finance subject to bank sanction)',
    eligibility:
      'Agri-entrepreneurs, FPOs, PACS, startups, and agribusinesses developing warehouses, cold storage, sorting/grading, or primary processing infrastructure.',
    officialSource: 'https://agriinfra.dac.gov.in/',
    sourceLabel: 'agriinfra.dac.gov.in',
  },
  {
    id: 'nabard-food-processing',
    name: 'NABARD Agri & Food-Processing Refinance / Project Support',
    category: 'Agriculture & Food-Processing Finance',
    supportType: 'Bank-Channeled Agri & Food-Processing Credit Support',
    maxLimit: 'Determined by bankable DPR viability and lending bank norms',
    eligibility:
      'Food-processing units, cold chains, FPOs, and rural agri-enterprises submitting commercially viable Detailed Project Reports to participating banks.',
    officialSource: 'https://www.nabard.org/',
    sourceLabel: 'nabard.org',
  },
];
