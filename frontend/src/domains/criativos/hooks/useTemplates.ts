import { TEMPLATES, findTemplate } from '../api/templates';
import type { CreativeTemplate } from '../types';

export function useTemplates(): CreativeTemplate[] {
  return TEMPLATES;
}

export function useTemplate(id: string | undefined): CreativeTemplate | undefined {
  return id ? findTemplate(id) : undefined;
}
