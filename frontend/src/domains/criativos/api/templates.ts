import type { CreativeTemplate } from '../types';

export const TEMPLATES: CreativeTemplate[] = [
  {
    id: 'antes-depois-post',
    name: 'Antes & Depois — Clássico',
    description:
      'Comparação lado a lado para destacar a transformação que o seu produto traz.',
    format: 'post',
    badges: ['Transformação', 'Post 1:1'],
    embedUrl: '/templates/antes-depois.html?embed=1',
    photoSlots: [
      { id: 'antes', label: 'Foto · Antes' },
      { id: 'depois', label: 'Foto · Depois' },
    ],
  },
  {
    id: 'ampulheta-post',
    name: 'Ampulheta — Crie em segundos',
    description:
      'Cinco fotos em um leque dentro do bulbo da ampulheta da Vitrine Labs.',
    format: 'post',
    badges: ['Vitrine Labs', 'Post 1:1'],
    embedUrl: '/templates/ampulheta.html?embed=1',
    photoSlots: [
      { id: '4', label: 'Foto 4 (extrema esquerda)' },
      { id: '1', label: 'Foto 1 (esquerda)' },
      { id: '2', label: 'Foto principal (centro)' },
      { id: '3', label: 'Foto 3 (direita)' },
      { id: '5', label: 'Foto 5 (extrema direita)' },
    ],
  },
];

export function findTemplate(id: string): CreativeTemplate | undefined {
  return TEMPLATES.find((t) => t.id === id);
}
