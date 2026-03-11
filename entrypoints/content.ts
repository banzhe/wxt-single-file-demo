import '@/vendor/singlefile/single-file-bootstrap.js';
import '@/vendor/singlefile/single-file.js';
import '@/vendor/singlefile/single-file-extension-core.js';

import type { CapturePageResponse } from '@/lib/messages';
import { isCapturePageRequest } from '@/lib/messages';

type SingleFileContent = string | ArrayBuffer | ArrayBufferView | number[];

type SingleFilePageData = {
  content: SingleFileContent;
  filename: string;
  mimeType: string;
};

type SingleFileApi = {
  getPageData: (options?: Record<string, unknown>) => Promise<SingleFilePageData>;
};

const CAPTURE_OPTIONS = {
  blockScripts: true,
  insertCanonicalLink: true,
  loadDeferredImages: true,
  loadDeferredImagesMaxIdleTime: 1500,
  removeHiddenElements: false,
  removeUnusedFonts: true,
  removeUnusedStyles: false,
};

export default defineContentScript({
  matches: ['<all_urls>'],
  runAt: 'document_start',
  main() {
    browser.runtime.onMessage.addListener((message: unknown) => {
      if (!isCapturePageRequest(message)) {
        return;
      }

      return captureAndDownloadPage();
    });
  },
});

async function captureAndDownloadPage(): Promise<CapturePageResponse> {
  await waitForPageReady();

  const singlefileApi = (
    globalThis as typeof globalThis & { singlefile?: SingleFileApi }
  ).singlefile;

  if (!singlefileApi?.getPageData) {
    throw new Error('SingleFile 运行时未初始化。');
  }

  const pageData = await singlefileApi.getPageData(CAPTURE_OPTIONS);
  const fileContent = normalizeContent(pageData.content);
  const blob = new Blob([fileContent], {
    type: pageData.mimeType || 'text/html',
  });
  const objectUrl = URL.createObjectURL(blob);

  try {
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = pageData.filename || 'page.html';
    anchor.style.display = 'none';
    document.documentElement.append(anchor);
    anchor.click();
    anchor.remove();
  } finally {
    setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }

  return {
    filename: pageData.filename || 'page.html',
    mimeType: pageData.mimeType || 'text/html',
  };
}

async function waitForPageReady(): Promise<void> {
  if (document.readyState === 'complete') {
    return;
  }

  await new Promise<void>((resolve) => {
    const onLoad = () => {
      globalThis.removeEventListener('load', onLoad);
      resolve();
    };

    globalThis.addEventListener('load', onLoad, { once: true });
  });
}

function normalizeContent(content: SingleFileContent): string | ArrayBuffer {
  if (typeof content === 'string') {
    return content;
  }

  if (Array.isArray(content)) {
    return new Uint8Array(content).buffer;
  }

  if (ArrayBuffer.isView(content)) {
    const view = new Uint8Array(content.buffer, content.byteOffset, content.byteLength);
    return new Uint8Array(view).buffer;
  }

  return content.slice(0);
}