
import React from 'react';
import { ChartIcon } from './IconComponents';

export const WelcomeMessage: React.FC = () => (
  <div className="text-center p-8">
    <ChartIcon className="w-24 h-24 mx-auto text-brand-primary opacity-50" />
    <h2 className="mt-6 text-2xl font-bold text-white">プレミアリーグ AI予測へようこそ</h2>
    <p className="mt-4 text-brand-text-muted">
      左側のパネルに両チームの試合データを入力し、<br />「AI予測を実行」ボタンをクリックして、詳細な試合分析と勝敗確率を確認してください。
    </p>
    <p className="mt-4 text-sm text-gray-500">
      デフォルト値としてサンプルデータが入力されています。
    </p>
  </div>
);
