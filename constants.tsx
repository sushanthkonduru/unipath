
import { College } from './types';

export const INITIAL_COLLEGES: College[] = [
  {
    id: '1',
    name: 'Indian Institute of Technology (IIT) Madras',
    location: 'Chennai, Tamil Nadu',
    nirfRanking: 1,
    overallRating: 4.9,
    image: 'https://images.unsplash.com/photo-1590012314607-cda9d0b697ad?q=80&w=1200',
    description: 'Consistently ranked #1 in India, IIT Madras is a leader in technical education and research.',
    courses: [
      { name: 'B.Tech Computer Science', duration: '4 Years', feesPerYear: '₹2,20,000', eligibility: 'JEE Advanced' },
      { name: 'B.Tech Electrical Engineering', duration: '4 Years', feesPerYear: '₹2,20,000', eligibility: 'JEE Advanced' }
    ],
    infrastructure: {
      description: 'A 600-acre lush green campus with a dedicated Research Park, high-speed computing labs, and an open-air theater.',
      images: ['https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=600']
    },
    facilities: ['24/7 Central Library', 'High-Speed Computing', 'Olympic Pool'],
    hostelFees: '₹45,000 per year',
    admissionProcess: 'Admission is through JEE Main followed by JEE Advanced for B.Tech programs.',
    website: 'https://www.iitm.ac.in'
  },
  {
    id: '2',
    name: 'Indian Institute of Science (IISc)',
    location: 'Bengaluru, Karnataka',
    nirfRanking: 2,
    overallRating: 4.9,
    image: 'https://images.unsplash.com/photo-1523050853063-bd8012fbb72a?q=80&w=1200',
    description: 'India\'s premier institute for advanced scientific research and engineering education.',
    courses: [
      { name: 'Bachelor of Science (Research)', duration: '4 Years', feesPerYear: '₹35,000', eligibility: 'JEE/NEET/KVPY' }
    ],
    infrastructure: {
      description: 'A heritage campus with state-of-the-art labs for nanotechnology and quantum computing.',
      images: ['https://images.unsplash.com/photo-1592280771190-3e2e4d571952?q=80&w=600']
    },
    facilities: ['Nano-Fab Lab', 'Gymkhana', 'Advanced Library'],
    hostelFees: '₹20,000 per year',
    admissionProcess: 'Based on high scores in JEE Main, Advanced, or NEET-UG.',
    website: 'https://www.iisc.ac.in'
  },
  {
    id: '3',
    name: 'Indian Institute of Technology (IIT) Bombay',
    location: 'Mumbai, Maharashtra',
    nirfRanking: 3,
    overallRating: 4.8,
    image: 'https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=1200',
    description: 'Located in Powai, IIT Bombay is a dream destination for top JEE Advanced rankers.',
    courses: [
      { name: 'B.Tech CS & Engineering', duration: '4 Years', feesPerYear: '₹2,30,000', eligibility: 'JEE Advanced' }
    ],
    infrastructure: {
      description: 'Stunning lakeside campus with modern hostels and specialized innovation centers.',
      images: ['https://images.unsplash.com/photo-1565034946487-077786996e27?q=80&w=600']
    },
    facilities: ['Entrepreneurship Cell', 'Sports Complex', 'Lakeside Trails'],
    hostelFees: '₹50,000 per year',
    admissionProcess: 'Merit list of JEE Advanced through JoSAA counseling.',
    website: 'https://www.iitb.ac.in'
  },
  {
    id: '4',
    name: 'Indian Institute of Technology (IIT) Delhi',
    location: 'New Delhi',
    nirfRanking: 4,
    overallRating: 4.8,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200',
    description: 'Strategic center for research and technology in the heart of India\'s capital.',
    courses: [
      { name: 'B.Tech AI & Data Science', duration: '4 Years', feesPerYear: '₹2,15,000', eligibility: 'JEE Advanced' }
    ],
    infrastructure: {
      description: 'Compact urban campus with a high concentration of research labs and incubation centers.',
      images: ['https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=600']
    },
    facilities: ['Research Park', 'Digital Classrooms', 'Incubation Lab'],
    hostelFees: '₹48,000 per year',
    admissionProcess: 'JoSAA counseling based on JEE Advanced Rank.',
    website: 'https://home.iitd.ac.in'
  },
  {
    id: '5',
    name: 'Indian Institute of Technology (IIT) Kanpur',
    location: 'Kanpur, Uttar Pradesh',
    nirfRanking: 5,
    overallRating: 4.7,
    image: 'https://images.unsplash.com/photo-1590012314607-cda9d0b697ad?q=80&w=1200',
    description: 'Famous for its airstrip and the first computer science program in India.',
    courses: [
      { name: 'B.Tech Aerospace Engineering', duration: '4 Years', feesPerYear: '₹2,10,000', eligibility: 'JEE Advanced' }
    ],
    infrastructure: {
      description: 'A 1000-acre residential campus with its own airstrip for aerospace testing.',
      images: ['https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=600']
    },
    facilities: ['Private Airstrip', 'Computer Center', 'Olympic Sports Complex'],
    hostelFees: '₹40,000 per year',
    admissionProcess: 'Admission based on JEE Advanced Rank.',
    website: 'https://www.iitk.ac.in'
  },
  {
    id: '6',
    name: 'Indian Institute of Technology (IIT) Kharagpur',
    location: 'Kharagpur, West Bengal',
    nirfRanking: 6,
    overallRating: 4.7,
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200',
    description: 'The oldest IIT in India, known for its diverse academic programs and vast campus.',
    courses: [
      { name: 'B.Tech Architecture', duration: '5 Years', feesPerYear: '₹2,20,000', eligibility: 'JEE Advanced' }
    ],
    infrastructure: {
      description: 'Massive 2100-acre campus with historical significance and modern tech labs.',
      images: ['https://images.unsplash.com/photo-1498243639359-f7c892827bd1?q=80&w=600']
    },
    facilities: ['Heritage Building', '22 Hostels', 'Tech Hub'],
    hostelFees: '₹35,000 per year',
    admissionProcess: 'JEE Advanced Merit List.',
    website: 'https://www.iitkgp.ac.in'
  },
  {
    id: '9',
    name: 'NIT Trichy',
    location: 'Tiruchirappalli, Tamil Nadu',
    nirfRanking: 9,
    overallRating: 4.6,
    image: 'https://images.unsplash.com/photo-1565034946487-077786996e27?q=80&w=1200',
    description: 'The #1 NIT in India, offering top-tier engineering placements and campus life.',
    courses: [
      { name: 'B.Tech Mechanical Eng', duration: '4 Years', feesPerYear: '₹1,50,000', eligibility: 'JEE Main' }
    ],
    infrastructure: {
      description: 'Well-planned residential campus with independent blocks for every department and extensive workshops.',
      images: ['https://images.unsplash.com/photo-1527672829631-046a191c934d?q=80&w=600']
    },
    facilities: ['Octagon Computer Center', 'Sports Ground', 'Health Center'],
    hostelFees: '₹55,000 per year',
    admissionProcess: 'Through JoSAA/CSAB based on JEE Main Rank.',
    website: 'https://www.nitt.edu'
  },
  {
    id: '10',
    name: 'VIT Vellore',
    location: 'Vellore, Tamil Nadu',
    nirfRanking: 11,
    overallRating: 4.5,
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200',
    description: 'Top private university known for its flexible credit system and massive campus.',
    courses: [
      { name: 'B.Tech CS & Design', duration: '4 Years', feesPerYear: '₹1,98,000', eligibility: 'VITEEE' }
    ],
    infrastructure: {
      description: 'Modern, high-tech campus with digital classrooms, multiple food courts, and lake views.',
      images: ['https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=600']
    },
    facilities: ['Smart Classrooms', 'Food Courts', 'Gyms'],
    hostelFees: '₹1,50,000 per year (Full Board)',
    admissionProcess: 'Admission via VITEEE rankings and counseling.',
    website: 'https://vit.ac.in'
  },
  {
    id: '11',
    name: 'Anna University',
    location: 'Chennai, Tamil Nadu',
    nirfRanking: 13,
    overallRating: 4.4,
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=1200',
    description: 'Premier state university in Tamil Nadu, hub for engineering and architecture.',
    courses: [
      { name: 'B.E. Printing Technology', duration: '4 Years', feesPerYear: '₹60,000', eligibility: 'TNEA' }
    ],
    infrastructure: {
      description: 'Iconic heritage buildings in Guindy campus with advanced automotive and mechanical labs.',
      images: ['https://images.unsplash.com/photo-1527672829631-046a191c934d?q=80&w=600']
    },
    facilities: ['Automotive Lab', 'Heritage Campus', 'Auditorium'],
    hostelFees: '₹30,000 per year',
    admissionProcess: 'TNEA Single Window Counseling based on 12th Marks.',
    website: 'https://www.annauniv.edu'
  },
  {
    id: '25',
    name: 'BITS Pilani',
    location: 'Pilani, Rajasthan',
    nirfRanking: 25,
    overallRating: 4.8,
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?q=80&w=1200',
    description: 'Privately funded elite institute with campuses in Pilani, Goa, and Hyderabad.',
    courses: [
      { name: 'B.E. CS & Finance', duration: '4 Years', feesPerYear: '₹5,60,000', eligibility: 'BITSAT' }
    ],
    infrastructure: {
      description: 'Iconic clock tower and zero-reservation campus with extreme academic freedom.',
      images: ['https://images.unsplash.com/photo-1590012314607-cda9d0b697ad?q=80&w=600']
    },
    facilities: ['No-Attendance Policy', 'Innovation Hub', 'Student Center'],
    hostelFees: '₹90,000 per year',
    admissionProcess: 'Only through BITSAT scores.',
    website: 'https://bits-pilani.ac.in'
  }
];
