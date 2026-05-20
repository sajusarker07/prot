import aiAutomationImg from './image/ai automation.png';
import sentimentPdf from './image/Sentiment analysis.pdf';
import signaturePdf from './image/Signature Verification AI.pdf';

/**
 * PROJECTS DATA — Edit projects, descriptions, tools, and links here
 *
 * workFile   → image/PDF popup on "See My Work"
 * driveLink  → optional external link (GitHub, Drive, demo)
 * tools      → technologies used (shown on card)
 * description → short project summary
 */

export const PROJECTS = [
  {
    id: 'whatsapp-order',
    headerBg: 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)',
    headerImage: aiAutomationImg,
    headerTitle: 'WHATSAPP ORDER MANAGEMENT',
    badgeText: 'AI AUTOMATION',
    badgeBg: '#128c7e',
    badgeColor: '#ffffff',
    title: 'Built a WhatsApp-based Restaurant Order Management System',
    description:
      'Automated restaurant order flow through WhatsApp with AI-assisted handling to reduce manual work and speed up customer orders.',
    domain: 'AI Automation',
    tools: ['WhatsApp API', 'AI Automation', 'Workflow Design'],
    tech: 'python',
    workFile: aiAutomationImg,
    workType: 'image',
    driveLink: '',
  },
  {
    id: 'sentiment-analysis',
    headerBg: 'linear-gradient(135deg, #7c4dff 0%, #448aff 100%)',
    headerImage: '',
    headerTitle: 'SENTIMENT ANALYSIS',
    badgeText: 'AI + NLP + ML',
    badgeBg: '#5e35b1',
    badgeColor: '#ffffff',
    title: 'Sentiment Analysis on Social Media Using Machine Learning',
    description:
      'Classifies social media text as positive, negative, or neutral using NLP pipelines and machine learning models.',
    domain: 'AI + NLP + Machine Learning',
    tools: ['Python', 'NLP', 'Scikit-learn', 'Pandas', 'Social Media Data'],
    tech: 'python',
    workFile: sentimentPdf,
    workType: 'pdf',
    driveLink: '',
  },
  {
    id: 'signature-verification',
    headerBg: 'linear-gradient(135deg, #ff6f61 0%, #d84315 100%)',
    headerImage: '',
    headerTitle: 'SIGNATURE VERIFICATION',
    badgeText: 'AI + DEEP LEARNING',
    badgeBg: '#bf360c',
    badgeColor: '#ffffff',
    title:
      'Enhancing Signature Verification Systems through GAN-Based Forged Signature Synthesis',
    description:
      'Research project using GANs to generate forged signatures and strengthen verification systems with deep learning and computer vision.',
    domain: 'AI + Deep Learning + Computer Vision',
    tools: ['Python', 'GANs', 'Deep Learning', 'OpenCV', 'TensorFlow/PyTorch'],
    tech: 'python',
    workFile: signaturePdf,
    workType: 'pdf',
    driveLink: '',
  },
];
