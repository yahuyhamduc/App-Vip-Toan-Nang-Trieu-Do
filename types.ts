
export type ModuleId = 'branding' | 'tryon' | 'product';
export type GenderId = 'male' | 'female';

export interface Module {
  id: ModuleId;
  label: string;
}

export interface Gender {
  id: GenderId;
  label: string;
  categories: string[];
}

export interface Concept {
  id: number;
  title: string;
  desc: string;
}

export interface OutputSize {
  id: string;
  label: string;
  w: number;
  h: number;
}
   