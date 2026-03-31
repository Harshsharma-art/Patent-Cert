import { FAQ } from '@/types';

export const faqs: FAQ[] = [
  // General
  {
    id: 'g1',
    category: 'General',
    question: 'What is a Patent Agent in India?',
    answer: 'A Patent Agent is a person registered with the Indian Patent Office (CGPDTM) who is authorised to act on behalf of inventors and applicants in patent matters. They can file patent applications, prosecute patents, and provide patent-related legal advice.',
  },
  {
    id: 'g2',
    category: 'General',
    question: 'Who is eligible to become a Patent Agent?',
    answer: 'To become a Patent Agent in India, you must: (1) Be a citizen of India, (2) Have a degree in science, engineering, or technology from a recognised university, OR be an advocate enrolled under the Advocates Act, (3) Pass the Patent Agent Examination conducted by CGPDTM.',
  },
  {
    id: 'g3',
    category: 'General',
    question: 'What is CGPDTM?',
    answer: 'CGPDTM stands for the Controller General of Patents, Designs and Trade Marks. It is the government body under the Department for Promotion of Industry and Internal Trade (DPIIT) that administers the patent system in India.',
  },
  {
    id: 'g4',
    category: 'General',
    question: 'How often is the Patent Agent Examination conducted?',
    answer: 'The Patent Agent Examination is typically conducted once a year by CGPDTM. The exact schedule is announced on the official IP India website. Our courses are updated to reflect the latest exam pattern and syllabus.',
  },
  {
    id: 'g5',
    category: 'General',
    question: 'What is the career scope for Patent Agents in India?',
    answer: 'Patent Agents have excellent career prospects in IP law firms, multinational corporations, research institutions, government bodies, and independent practice. With India\'s growing innovation ecosystem, demand for qualified Patent Agents is increasing significantly.',
  },
  // Courses
  {
    id: 'c1',
    category: 'Courses',
    question: 'Are the courses available in Hindi?',
    answer: 'Yes, most of our courses are available in both English and Hindi. The course language is clearly mentioned on each course page. We believe in making quality patent education accessible to all.',
  },
  {
    id: 'c2',
    category: 'Courses',
    question: 'Do I get lifetime access to course materials?',
    answer: 'Yes, once you enrol in a course, you get lifetime access to all course materials including videos, notes, and practice tests. You can revisit the content anytime at your own pace.',
  },
  {
    id: 'c3',
    category: 'Courses',
    question: 'Are there live sessions included in the courses?',
    answer: 'Yes, our courses include both live and recorded sessions. Live sessions are conducted by expert instructors and allow you to ask questions in real-time. Recordings are available for all live sessions.',
  },
  {
    id: 'c4',
    category: 'Courses',
    question: 'What is the refund policy?',
    answer: 'We offer a 30-day money-back guarantee on all courses. If you are not satisfied with the course content, you can request a full refund within 30 days of purchase, no questions asked.',
  },
  {
    id: 'c5',
    category: 'Courses',
    question: 'Can I access courses on mobile devices?',
    answer: 'Yes, our platform is fully mobile-responsive. You can access all course content on smartphones and tablets. We also recommend downloading materials for offline study.',
  },
  // Certification
  {
    id: 'cert1',
    category: 'Certification',
    question: 'Are your certifications recognised by the government?',
    answer: 'Our certifications are industry-recognised professional credentials that demonstrate your expertise in patent law and practice. They are aligned with DPIIT guidelines. Note that the official Patent Agent registration requires passing the CGPDTM examination.',
  },
  {
    id: 'cert2',
    category: 'Certification',
    question: 'How do I earn a certification?',
    answer: 'To earn a certification, you need to: (1) Enrol in the relevant course, (2) Complete all modules and assignments, (3) Pass the final assessment with a minimum score of 70%, (4) Download your certificate from your dashboard.',
  },
  {
    id: 'cert3',
    category: 'Certification',
    question: 'What is the validity of the certifications?',
    answer: 'Our professional certifications are valid for 3 years from the date of issue. After 3 years, you can renew by completing a refresher assessment to ensure your knowledge is up to date with the latest developments.',
  },
  {
    id: 'cert4',
    category: 'Certification',
    question: 'Can I share my certificate on LinkedIn?',
    answer: 'Yes, all our certificates come with a unique verification link and can be easily shared on LinkedIn and other professional platforms. Employers can verify the authenticity of your certificate online.',
  },
  {
    id: 'cert5',
    category: 'Certification',
    question: 'Is there a difference between course completion certificate and professional certification?',
    answer: 'Yes. A course completion certificate is awarded upon finishing a course. A professional certification (like CPAP or PDP) requires passing a comprehensive assessment and demonstrates a higher level of competency.',
  },
  // Payment
  {
    id: 'p1',
    category: 'Payment',
    question: 'What payment methods are accepted?',
    answer: 'We accept all major payment methods including credit/debit cards, UPI (GPay, PhonePe, Paytm), net banking, and EMI options. All transactions are secured with SSL encryption.',
  },
  {
    id: 'p2',
    category: 'Payment',
    question: 'Are there any EMI options available?',
    answer: 'Yes, we offer no-cost EMI options on select courses through major banks and payment providers. EMI options are displayed at checkout based on your payment method.',
  },
  {
    id: 'p3',
    category: 'Payment',
    question: 'Do you offer group or corporate discounts?',
    answer: 'Yes, we offer special pricing for groups of 5 or more students and corporate training packages. Please contact us at business@patentcert.in for customised pricing.',
  },
  {
    id: 'p4',
    category: 'Payment',
    question: 'Will I receive a GST invoice?',
    answer: 'Yes, a GST invoice is automatically generated and sent to your registered email after successful payment. You can also download invoices from your dashboard under the Payments section.',
  },
  {
    id: 'p5',
    category: 'Payment',
    question: 'How do I apply a coupon code?',
    answer: 'You can apply a coupon code at the checkout page. Enter the code in the "Apply Coupon" field and click Apply. The discount will be reflected in your order total before payment.',
  },
  // Technical
  {
    id: 't1',
    category: 'Technical',
    question: 'What are the system requirements for accessing courses?',
    answer: 'You need a device with a modern web browser (Chrome, Firefox, Safari, or Edge), a stable internet connection of at least 5 Mbps for video streaming, and speakers or headphones for audio.',
  },
  {
    id: 't2',
    category: 'Technical',
    question: 'I forgot my password. How do I reset it?',
    answer: 'Click on "Forgot Password" on the login page and enter your registered email address. You will receive a password reset link within a few minutes. Check your spam folder if you don\'t see it.',
  },
  {
    id: 't3',
    category: 'Technical',
    question: 'Videos are not loading. What should I do?',
    answer: 'Try refreshing the page, clearing your browser cache, or switching to a different browser. Ensure your internet connection is stable. If the issue persists, contact our technical support team.',
  },
  {
    id: 't4',
    category: 'Technical',
    question: 'Can I download course videos for offline viewing?',
    answer: 'Currently, video downloads are not supported to protect content rights. However, you can download PDF notes, practice questions, and other study materials from the course dashboard.',
  },
  {
    id: 't5',
    category: 'Technical',
    question: 'How do I contact technical support?',
    answer: 'You can reach our technical support team via email at support@patentcert.in or through the live chat on our website. Support is available Monday to Saturday, 9 AM to 6 PM IST.',
  },
];
