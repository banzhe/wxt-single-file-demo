import { useState } from 'react';

import type { SaveCurrentPageRequest, SaveCurrentPageResponse } from '@/lib/messages';

import './App.css';

type SaveStatus = 'idle' | 'saving' | 'success' | 'error';

const SAVE_CURRENT_PAGE_REQUEST: SaveCurrentPageRequest = {
  type: 'save-current-page',
};

const statusLabelMap: Record<SaveStatus, string> = {
  idle: '待命',
  saving: '处理中',
  success: '已完成',
  error: '失败',
};

function App() {
  const [status, setStatus] = useState<SaveStatus>('idle');
  const [detail, setDetail] = useState('SingleFile 会把当前活动标签页保存为单个 HTML 文件。');

  async function handleSaveCurrentPage() {
    setStatus('saving');
    setDetail('正在抓取页面资源并生成单文件快照...');

    try {
      const response = (await browser.runtime.sendMessage(
        SAVE_CURRENT_PAGE_REQUEST,
      )) as SaveCurrentPageResponse;

      if (!response?.ok) {
        setStatus('error');
        setDetail(response?.error || '保存失败，未收到可用结果。');
        return;
      }

      setStatus('success');
      setDetail(`已触发下载：${response.filename}`);
    } catch (error) {
      setStatus('error');
      setDetail(
        error instanceof Error ? error.message : '保存失败，popup 无法与后台通信。',
      );
    }
  }

  return (
    <main className="shell">
      <section className="panel">
        <p className="eyebrow">SingleFile Capture</p>
        <h1>保存当前页面</h1>
        <p className="summary">
          点击下面的按钮后，扩展会调用 SingleFile 抓取当前网页并直接开始下载。
        </p>

        <button
          className="primary-action"
          disabled={status === 'saving'}
          onClick={handleSaveCurrentPage}
        >
          {status === 'saving' ? '正在保存...' : '保存当前页面'}
        </button>

        <div className={`status-card status-${status}`}>
          <span className="status-label">{statusLabelMap[status]}</span>
          <p>{detail}</p>
        </div>
      </section>
    </main>
  );
}

export default App;