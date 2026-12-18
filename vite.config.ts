import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

// The build is one self-contained index.html: it can be hosted anywhere
// or opened directly from disk, with no requests to other servers.
/** The source index.html explains itself when opened from disk. The running app does not need that text. */
const removeSourceOnly = {
  name: 'remove-source-only',
  transformIndexHtml: { order: 'pre' as const, handler: (html: string) => html.replace(/<!-- source-only -->[\s\S]*?<!-- \/source-only -->/g, '') },
};

export default defineConfig({
  base: './',
  plugins: [removeSourceOnly, react(), viteSingleFile()],
});
