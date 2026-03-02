
import { College } from '../types';
import { INITIAL_COLLEGES } from '../constants';

export const fetchColleges = async (): Promise<College[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(INITIAL_COLLEGES);
    }, 400);
  });
};

export const searchCollegesAI = async (query: string): Promise<College[]> => {
  // Filters our existing database based on keywords
  const q = query.toLowerCase();
  return INITIAL_COLLEGES.filter(c => 
    c.name.toLowerCase().includes(q) || 
    c.location.toLowerCase().includes(q) ||
    c.category.toLowerCase().includes(q)
  );
};
