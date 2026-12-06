export const SPEC_ORDER = ['layout', 'perfil', 'proyectos', 'laboratorio-ia', 'notas', 'i18n-seo'];

// Utilidades para las páginas /specs: extraen título, propósito y nº de requisitos del Markdown.
export function specMeta(id: string, body = '') {
  const title = (body.match(/^#\s+(.+?)\s*$/m)?.[1] ?? id).replace(/\s+Specification$/i, '');
  const purpose = body.match(/^##\s+Purpose\s*\n+([\s\S]*?)\n\s*\n/m)?.[1]?.trim() ?? '';
  const requirements = (body.match(/^###\s+Requirement:/gm) ?? []).length;
  const scenarios = (body.match(/^####\s+Scenario:/gm) ?? []).length;
  return { id, title, purpose, requirements, scenarios };
}
