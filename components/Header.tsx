
import React from 'react';
import { FootballIcon } from './IconComponents';

export const Header: React.FC = () => {
  return (
    <header className="bg-brand-bg-light shadow-lg">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center">
        <FootballIcon className="w-8 h-8 text-brand-primary" />
        <h1 className="ml-3 text-2xl font-bold text-white tracking-wider">
          AI予測 for <span className="text-brand-primary">プレミアリーグ</span>
        </h1>
      </div>
    </header>
  );
};
