import uxCertificatePdf from './image/ux-certificate.pdf';

export const EDUCATION = [
  {
    id: 'ssc',
    level: 'SSC',                                              // Degree / exam name
    year: '2017',                                              // Year completed
    institution: 'Collectorate Public School and College, Thakurgaon',
  },
  {
    id: 'hsc',
    level: 'HSC',
    year: '2017–2019',
    institution: 'Cantonment Public School and College, Rangpur',
  },
  {
    id: 'university',
    level: 'University',
    year: '2021 – 2026',
    institution: 'United International University, Dhaka',
  },
];

// -----------------------------------------------------------------------------
// CERTIFICATES — Add your certificates below (template examples included)
// -----------------------------------------------------------------------------
export const CERTIFICATES = [
  
  {
    id: 'cert-1',
    title: 'UX Research Strategy with AI',
    issuer: 'Grameenphone Academy',
    year: '2026',
    pdfFile: uxCertificatePdf,
    credentialLink: '',
  },
  // --- Add more certificates: copy the block above and paste here ---
  // import anotherPdf from './image/your-certificate.pdf';
  // {
  //   id: 'cert-2',
  //   title: 'Your Certificate Name',
  //   issuer: 'Issuing Organization',
  //   year: '2025',
  //   pdfFile: anotherPdf,
  //   credentialLink: '',
  // },
];
