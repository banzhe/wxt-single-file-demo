import '@/vendor/singlefile/single-file-background.js';

import type { CapturePageRequest, SaveCurrentPageResponse } from '@/lib/messages';
import { isSaveCurrentPageRequest } from '@/lib/messages';

const UNSUPPORTED_URL_PREFIXES = [
  'about:',
  'chrome:',
  'chrome-extension:',
  'devtools:',
  'edge:',
  'moz-extension:',
  'view-source:',
];

const CAPTURE_PAGE_REQUEST: CapturePageRequest = {
  type: 'singlefile.capturePage',
};

export default defineBackground(() => {
  browser.runtime.onMessage.addListener((message: unknown) => {
    if (!isSaveCurrentPageRequest(message)) {
      return;
    }

    return saveCurrentPage();
  });
});

async function saveCurrentPage(): Promise<SaveCurrentPageResponse> {
  const [tab] = await browser.tabs.query({
    active: true,
    currentWindow: true,
  });

  if (!tab?.id || !tab.url) {
    return {
      ok: false,
      error: '未找到当前活动标签页。',
    };
  }

  if (isUnsupportedUrl(tab.url)) {
    return {
      ok: false,
      error: '当前页面不支持保存，请切换到普通网页后重试。',
    };
  }

  try {
    const response = await browser.tabs.sendMessage(tab.id, CAPTURE_PAGE_REQUEST);
    const filename =
      typeof response?.filename === 'string' && response.filename.trim()
        ? response.filename
        : 'page.html';

    return {
      ok: true,
      filename,
    };
  } catch (error) {
    return {
      ok: false,
      error: toErrorMessage(error),
    };
  }
}

function isUnsupportedUrl(url: string): boolean {
  if (!url || url === 'about:blank') {
    return true;
  }

  return UNSUPPORTED_URL_PREFIXES.some((prefix) => url.startsWith(prefix));
}

function toErrorMessage(error: unknown): string {
  const message =
    error instanceof Error ? error.message : typeof error === 'string' ? error : '';

  if (message.includes('Receiving end does not exist')) {
    return '页面捕获脚本尚未就绪，请刷新页面后重试。';
  }

  return message || '保存失败，SingleFile 捕获链路未返回结果。';
}