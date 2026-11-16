// src/site.config.ts
// Re-exports defaultAuthorConfig for backwards compatibility.

export { defaultAuthorConfig as defaultConfig } from '@/config/defaults';
export { defaultAuthorConfig } from '@/config/defaults';
export type { AuthorConfig as UserConfig } from '@/types/config';
