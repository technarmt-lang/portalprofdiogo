
export type Doubt = {
  id: string;
  code: string;
  studentName: string;
  subject: string;
  question: string;
  status: 'enviada' | 'respondida';
  answer?: string;
  createdAt: string;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  status: 'nova' | 'lida';
  createdAt: string;
};

export type Subject = {
  id: string;
  name: string;
};

export type Topic = {
  id: string;
  code: string;
  name: string;
  subjectId: string;
  subjectName: string;
  description: string;
  studyMaterialUrl?: string;
  createdAt: string;
};
