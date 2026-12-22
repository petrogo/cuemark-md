export interface CueMarkMeta {
  theme: string | null;
  scale: string | null;
  font: string | null;
  titleFont: string | null;
  lang: string;
  layout: string | null;
  spacing: string | null;
  dir: "ltr" | "rtl";
}

export interface CueMarkWarning {
  code: "unresolved-variable";
  variable: string;
  key: string;
}

export interface CueMarkNode {
  type: string;
  children?: CueMarkNode[];
  [key: string]: unknown;
}

export interface CueMarkDocument {
  type: "document";
  meta: CueMarkMeta;
  children: CueMarkNode[];
  warnings: CueMarkWarning[];
}

export interface CompileOptions {
  vars?: Record<string, string | number>;
  theme?: string;
  scale?: string | number;
  font?: string;
  titleFont?: string;
  lang?: string;
  altText?: string;
  customTheme?: { primary?: string; accent?: string; soft?: string; text?: string };
}

export interface CompileResult {
  doc: CueMarkDocument;
  meta: CueMarkMeta;
  warnings: CueMarkWarning[];
  html: string;
  lineFlex: Record<string, unknown>;
  lineMessage: { type: "flex"; altText: string; contents: Record<string, unknown> };
  plain: string;
}

export function parse(source: string, options?: CompileOptions): CueMarkDocument;
export function renderHtml(doc: CueMarkDocument, options?: CompileOptions): string;
export function renderLineFlex(doc: CueMarkDocument, options?: CompileOptions): Record<string, unknown>;
export function renderLineMessage(doc: CueMarkDocument, options?: CompileOptions): CompileResult["lineMessage"];
export function renderPlain(doc: CueMarkDocument): string;
export function compile(source: string, options?: CompileOptions): CompileResult;

export const THEMES: Record<string, { primary: string; accent: string; soft: string; text: string; names: string[] }>;
export const SCALES: Record<string, { ratio: number; base: number; names: string[] }>;
export const PRESETS: Record<string, { theme: string; scale: string }>;
export function resolveTheme(themeName?: string, scaleName?: string | number, custom?: CompileOptions["customTheme"]): Record<string, unknown>;

export const DIRECTIVES: Record<string, string[]>;
export const BLOCKS: Record<string, string[]>;
export const KV: Record<string, { emoji: string; aliases: string[] }>;
export const COLORS: Record<string, string[]>;
export const FONTS: Record<string, string[]>;
export const RTL_LANGS: Set<string>;

declare const _default: {
  parse: typeof parse;
  renderHtml: typeof renderHtml;
  renderLineFlex: typeof renderLineFlex;
  renderLineMessage: typeof renderLineMessage;
  renderPlain: typeof renderPlain;
  compile: typeof compile;
};
export default _default;
