
import React from 'react';
import type { TeamStats } from '../types';

interface InputPanelProps {
  homeTeamStats: TeamStats;
  setHomeTeamStats: React.Dispatch<React.SetStateAction<TeamStats>>;
  awayTeamStats: TeamStats;
  setAwayTeamStats: React.Dispatch<React.SetStateAction<TeamStats>>;
  onPredict: () => void;
  isLoading: boolean;
}

const StatInput: React.FC<{
  label: string;
  value: string | number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name: string;
  type?: string;
  min?: number;
}> = ({ label, value, onChange, name, type = 'number', min = 0 }) => (
  <div className="mb-3">
    <label className="block text-sm font-medium text-brand-text-muted mb-1">{label}</label>
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      min={min}
      className="w-full bg-brand-bg-dark border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
    />
  </div>
);

export const InputPanel: React.FC<InputPanelProps> = ({
  homeTeamStats,
  setHomeTeamStats,
  awayTeamStats,
  setAwayTeamStats,
  onPredict,
  isLoading,
}) => {
  const handleHomeChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (name === 'players') {
      setHomeTeamStats(prev => ({ ...prev, players: value.split('\n') }));
    } else {
      setHomeTeamStats(prev => ({
        ...prev,
        [name]: type === 'number' ? parseInt(value, 10) || 0 : value,
      }));
    }
  };

  const handleAwayChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
     if (name === 'players') {
      setAwayTeamStats(prev => ({ ...prev, players: value.split('\n') }));
    } else {
      setAwayTeamStats(prev => ({
        ...prev,
        [name]: type === 'number' ? parseInt(value, 10) || 0 : value,
      }));
    }
  };

  return (
    <div className="bg-brand-bg-light rounded-2xl p-6 shadow-2xl">
      <h2 className="text-xl font-bold text-white mb-6 border-b-2 border-brand-primary pb-2">試合データ入力</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4">
        <div>
          <h3 className="text-lg font-semibold text-brand-primary mb-3">ホームチーム</h3>
          <StatInput name="name" label="チーム名" value={homeTeamStats.name} onChange={handleHomeChange} type="text" />
          {Object.entries(homeTeamStats).map(([key, value]) => {
            if (key === 'name' || key === 'players') return null;
            const labels: { [key: string]: string } = {
              shots: "シュート数",
              shotsOnTarget: "枠内シュート数",
              fouls: "ファウル数",
              yellowCards: "イエローカード",
              redCards: "レッドカード",
            };
            return <div key={key}>
              <label className="block text-sm font-medium text-brand-text-muted mb-1">{labels[key]}</label>
              <input name={key} type="number" value={value} onChange={handleHomeChange} min={0} className="w-full bg-brand-bg-dark border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition mb-3"/>
            </div>
          })}
           <div className="mb-3">
            <label className="block text-sm font-medium text-brand-text-muted mb-1">主な選手 (1行に1人)</label>
            <textarea
              name="players"
              value={homeTeamStats.players.join('\n')}
              onChange={handleHomeChange}
              rows={6}
              className="w-full bg-brand-bg-dark border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-brand-primary mb-3">アウェイチーム</h3>
          <StatInput name="name" label="チーム名" value={awayTeamStats.name} onChange={handleAwayChange} type="text" />
          {Object.entries(awayTeamStats).map(([key, value]) => {
            if (key === 'name' || key === 'players') return null;
            const labels: { [key: string]: string } = {
              shots: "シュート数",
              shotsOnTarget: "枠内シュート数",
              fouls: "ファウル数",
              yellowCards: "イエローカード",
              redCards: "レッドカード",
            };
            return <div key={key}>
              <label className="block text-sm font-medium text-brand-text-muted mb-1">{labels[key]}</label>
              <input name={key} type="number" value={value} onChange={handleAwayChange} min={0} className="w-full bg-brand-bg-dark border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition mb-3"/>
            </div>
          })}
           <div className="mb-3">
            <label className="block text-sm font-medium text-brand-text-muted mb-1">主な選手 (1行に1人)</label>
            <textarea
              name="players"
              value={awayTeamStats.players.join('\n')}
              onChange={handleAwayChange}
              rows={6}
              className="w-full bg-brand-bg-dark border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
            />
          </div>
        </div>
      </div>

      <button
        onClick={onPredict}
        disabled={isLoading}
        className="w-full mt-6 bg-brand-primary text-brand-secondary font-bold py-3 rounded-lg hover:bg-opacity-80 transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? '予測中...' : 'AI予測を実行'}
      </button>
    </div>
  );
};
