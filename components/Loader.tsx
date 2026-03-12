
import React from 'react';

export const Loader: React.FC = () => (
  <div className="flex flex-col items-center justify-center space-y-4">
    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-brand-primary"></div>
    <p className="text-lg text-white font-semibold animate-pulse">AIが分析中...</p>
    <p className="text-sm text-brand-text-muted">結果が出るまで数秒お待ちください</p>
  </div>
);
