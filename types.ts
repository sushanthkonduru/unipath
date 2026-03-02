
export interface College {
  id: string;
  name: string;
  location: string;
  nirfRanking: number;
  overallRating: number;
  image: string;
  description: string;
  courses: Course[];
  facilities: string[];
  infrastructure: {
    description: string;
    images: string[];
  };
  hostelFees: string;
  admissionProcess: string;
  website: string;
  examsAccepted: string[];
  typicalCutoffRank?: number;
  category: 'IIT' | 'NIT' | 'Medical' | 'Management' | 'Private' | 'University';
}

export interface Course {
  name: string;
  duration: string;
  feesPerYear: string;
  eligibility: string;
}

export interface User {
  name: string;
  email: string;
  signupDate?: string;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface AIResponse {
  text: string;
  sources: GroundingSource[];
}
