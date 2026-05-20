/**
 * Experience — university projects & academy work (no job history)
 * Edit titles, descriptions, and tags here.
 */

export const EXPERIENCE_INTRO =
  'I do not have formal job experience yet. My hands-on experience comes from university projects and professional training through Grameenphone Academy.';

export const EXPERIENCE_SECTIONS = [
  {
    id: 'university',
    title: 'University Projects',
    items: [
      {
        id: 'whatsapp-order',
        title: 'WhatsApp Restaurant Order Management System',
        role: 'AI Automation Project',
        period: 'Academic Project',
        description:
          'Designed and built a WhatsApp-based order management system using AI automation to streamline restaurant orders and improve workflow efficiency.',
        tags: ['Python', 'AI Automation', 'WhatsApp'],
      },
      {
        id: 'sentiment-analysis',
        title: 'Sentiment Analysis on Social Media',
        role: 'Machine Learning Project',
        period: 'Academic Project',
        description:
          'Developed a sentiment analysis system on social media data using NLP and machine learning to classify opinions and trends from text.',
        tags: ['Python', 'NLP', 'Machine Learning'],
      },
      {
        id: 'signature-verification',
        title: 'GAN-Based Signature Verification Research',
        role: 'Deep Learning Project',
        period: 'Academic Project',
        description:
          'Worked on enhancing signature verification through GAN-based forged signature synthesis, combining deep learning and computer vision techniques.',
        tags: ['Python', 'Deep Learning', 'Computer Vision', 'GAN'],
      },
    ],
  },
  {
    id: 'academy',
    title: 'Academy & Training',
    subtitle: 'Professional learning programs',
    items: [
      {
        id: 'grameenphone-ux',
        title: 'UX Research Strategy with AI',
        role: 'Certified Training',
        period: '2026',
        organization: 'Grameenphone Academy',
        description:
          'Completed training on UX research strategy integrated with AI, focusing on user-centered design, research methods, and practical AI applications.',
        tags: ['UX Research', 'UI/UX', 'AI'],
      },
    ],
  },
];
