export const COMPANY_INFO = {
  name: 'NAGMBIZ ADVISORY',
  shortName: 'NAGMBIZ',
  tagline: 'Your Business. Our Expertise.',
  description:
    'NAGMBIZ Advisory is a business consultancy and technology services company supporting entrepreneurs, startups, MSMEs and established businesses.',
  extendedDescription:
    'We assist clients with business documentation, funding-related application support, technology solutions, branding, marketing and business development.',
  phoneDisplay: '+91 9104031506',
  phoneRaw: '919104031506',
  whatsappNumber: '919104031506',
  email: 'nagmbizadvisory@gmail.com',
  addressLines: [
    '103, Hilltown Plaza,',
    'Near Amar Javan Circle,',
    'S.P. Ring Road, Nikol,',
    'Ahmedabad, Gujarat 380049',
  ],
  fullAddress:
    '103, Hilltown Plaza, Near Amar Javan Circle, S.P. Ring Road, Nikol, Ahmedabad, Gujarat 380049',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Hilltown+Plaza+Near+Amar+Javan+Circle+SP+Ring+Road+Nikol+Ahmedabad+Gujarat+380049',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Hilltown+Plaza,+Nikol,+Ahmedabad,+Gujarat+380049&output=embed',
  businessHoursPlaceholder: 'Monday – Saturday: 10:00 AM – 7:00 PM IST (By Appointment / Prior Confirmation)',
  logoPath: '/assets/nagmbiz-logo.png',
};

export const POPUP_SERVICE_OPTIONS = [
  'Grant & Subsidy Assistance',
  'Business Loan Support',
  'DPR & Project Report',
  'Registration Assistance',
  'Website & Software Development',
  'Digital Marketing',
  'Business Consultancy',
  'Visa Documentation',
  'Other',
];

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function openWhatsAppWithMessage(message) {
  const url = buildWhatsAppUrl(message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
