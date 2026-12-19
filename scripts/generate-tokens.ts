#!/usr/bin/env tsx
/**
 * Generate tokens.css from design-tokens.md
 * Extracts all CSS custom properties from markdown code blocks
 */

import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';

const DESIGN_TOKENS_PATH = resolve('design-tokens.md');
const OUTPUT_PATH = resolve('src/styles/tokens.css');

function extractCSSFromMarkdown(markdown: string): string[] {
  const cssBlocks: string[] = [];
  const regex = /```css\n([\s\S]*?)\n```/g;
  let match;
  while ((match = regex.exec(markdown)) !== null) {
    cssBlocks.push(match[1]);
  }
  return cssBlocks;
}

function extractCustomProperties(cssBlocks: string[]): Map<string, string> {
  const properties = new Map<string, string>();

  for (const block of cssBlocks) {
    const lines = block.split('\n');

    for (const line of lines) {
      const trimmed = line.trim();

      // Skip comments
      if (trimmed.startsWith('/*') || trimmed.startsWith('*/')) continue;

      // Parse property: value; (strip inline comments and trailing semicolons)
      if (trimmed.startsWith('--')) {
        const withoutComment = trimmed.split('/*')[0].trim();
        const colonIndex = withoutComment.indexOf(':');
        if (colonIndex > 0) {
          const prop = withoutComment.substring(0, colonIndex).trim();
          const value = withoutComment.substring(colonIndex + 1).replace(/;+$/, '').trim();
          if (prop && value) {
            properties.set(prop, value);
          }
        }
      }
    }
  }

  return properties;
}

function generateTokensCSS(properties: Map<string, string>): string {
  const sortedProps = Array.from(properties.entries()).sort(([a], [b]) => a.localeCompare(b));

  let output = '/**\n';
  output += ' * Design Tokens - Auto-generated from design-tokens.md\n';
  output += ' * Do not edit directly. Run `npm run tokens:generate` to regenerate.\n';
  output += ' */\n\n';
  output += ':root {\n';

  for (const [prop, value] of sortedProps) {
    output += `  ${prop}: ${value};\n`;
  }

  output += '}\n';

  return output;
}

function main() {
  console.log('Reading design-tokens.md...');
  const markdown = readFileSync(DESIGN_TOKENS_PATH, 'utf-8');

  console.log('Extracting CSS blocks...');
  const cssBlocks = extractCSSFromMarkdown(markdown);
  console.log(`Found ${cssBlocks.length} CSS blocks`);

  console.log('Extracting custom properties...');
  const properties = extractCustomProperties(cssBlocks);
  console.log(`Found ${properties.size} unique custom properties`);

  console.log('Generating tokens.css...');
  const tokensCSS = generateTokensCSS(properties);

  writeFileSync(OUTPUT_PATH, tokensCSS);
  console.log(`Generated ${OUTPUT_PATH}`);
}

main();