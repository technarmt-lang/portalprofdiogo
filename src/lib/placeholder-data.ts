
import type { Doubt, ContactMessage, Subject, Topic } from './types';

export const placeholderDoubts: Doubt[] = [
  {
    id: '1',
    code: 'DUV001',
    studentName: 'Ana Silva',
    subject: 'Matemática',
    question: 'Como resolver uma equação de segundo grau pela fórmula de Bhaskara?',
    status: 'respondida',
    answer: 'Para resolver uma equação de segundo grau (ax² + bx + c = 0), você utiliza a fórmula de Bhaskara: x = [-b ± sqrt(b² - 4ac)] / 2a. Primeiro, calcule o discriminante (delta = b² - 4ac). Se delta for positivo, há duas raízes reais; se for zero, há uma; se for negativo, não há raízes reais.',
    createdAt: '2024-05-20T10:00:00Z',
  },
  {
    id: '2',
    code: 'DUV002',
    studentName: 'Bruno Costa',
    subject: 'História',
    question: 'Quais foram as principais causas da Revolução Francesa?',
    status: 'enviada',
    createdAt: '2024-05-21T14:30:00Z',
  },
  {
    id: '3',
    code: 'DUV003',
    studentName: 'Carla Dias',
    subject: 'Biologia',
    question: 'O que é mitocôndria e qual a sua função na célula?',
    status: 'enviada',
    createdAt: '2024-05-22T09:15:00Z',
  },
];

export const placeholderContacts: ContactMessage[] = [
    {
        id: 'c1',
        name: 'Mariana Oliveira',
        email: 'mariana.o@example.com',
        message: 'Gostaria de saber mais sobre os planos de tutoria para o ensino médio. Vocês oferecem pacotes de aulas?',
        status: 'nova',
        createdAt: '2024-05-21T11:00:00Z',
    },
    {
        id: 'c2',
        name: 'Pedro Almeida',
        email: 'pedro.a@example.com',
        message: 'Estou com dificuldades para acessar a área de materiais de estudo de química. A página parece estar em branco.',
        status: 'lida',
        createdAt: '2024-05-20T16:45:00Z',
    }
];


export const placeholderSubjects: Subject[] = [
    { id: 'sub1', name: 'Matemática' },
    { id: 'sub2', name: 'Português' },
    { id: 'sub3', name: 'História' },
    { id: 'sub4', name: 'Biologia' },
];

export const placeholderTopics: Topic[] = [
    {
        id: 'top1',
        code: 'MAT001',
        name: 'Equações de 2º Grau',
        subjectId: 'sub1',
        subjectName: 'Matemática',
        description: 'Aprenda a identificar e resolver equações quadráticas.',
        studyMaterialUrl: 'https://www.youtube.com/watch?v=kibuL-G-W-I',
        createdAt: '2024-05-18T10:00:00Z',
    },
    {
        id: 'top2',
        code: 'HIS001',
        name: 'Revolução Francesa',
        subjectId: 'sub3',
        subjectName: 'História',
        description: 'Entenda as causas, o desenvolvimento e as consequências da Revolução Francesa.',
        createdAt: '2024-05-19T11:00:00Z',
    },
    {
        id: 'top3',
        code: 'POR001',
        name: 'Figuras de Linguagem',
        subjectId: 'sub2',
        subjectName: 'Português',
        description: 'Explore metáforas, metonímias e outras figuras de linguagem.',
        studyMaterialUrl: 'https://brasilescola.uol.com.br/portugues/figuras-de-linguagem.htm',
        createdAt: '2024-05-20T12:00:00Z',
    }
];
