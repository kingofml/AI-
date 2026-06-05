import type { TemplateModule, TemplateMeta } from './types';
import { modern } from './modern/metadata';
import { classic } from './classic/metadata';
import { minimal } from './minimal/metadata';

const registry: Record<string, TemplateModule> = {
  modern,
  classic,
  minimal,
};

export function getTemplate(id: string): TemplateModule | undefined {
  return registry[id];
}

export function getAllTemplates(): TemplateMeta[] {
  return Object.values(registry).map((t) => t.meta);
}

export function getTemplateIds(): string[] {
  return Object.keys(registry);
}

export function registerTemplate(module: TemplateModule): void {
  registry[module.meta.id] = module;
}
