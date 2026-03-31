export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  modules: number;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  studentsEnrolled: number;
  instructor: Instructor;
  image: string;
  language: string;
  lastUpdated: string;
  whatYouLearn: string[];
  requirements: string[];
  curriculum: Module[];
  tags: string[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'reading';
}

export interface Instructor {
  id: string;
  name: string;
  designation: string;
  bio: string;
  avatar: string;
  experience: string;
  linkedin?: string;
  patentsFiled?: number;
}

export interface Certification {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  issuedBy: string;
  validity: string;
  skillsCovered: string[];
  description: string;
  image: string;
  price: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorAvatar: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  designation: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon: string;
  process: string[];
  price?: string;
}
