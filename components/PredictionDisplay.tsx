import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';
import type { PredictionResult, TeamStats } from '../types';

interface PredictionDisplayProps {
  prediction: PredictionResult;
  homeTeam: TeamStats;
  awayTeam: TeamStats;
}

const COLORS = ['#22c55e', '#6b7280', '#ef4444']; // Green for win, Gray for draw, Red for loss

const PlayerList: React.FC<{ title: string; players: string[] }> = ({ title, players }) => (
    <div className="bg-brand-bg-dark p-4 rounded-lg h-full">
        <h3 className="text-lg font-semibold text-brand-primary mb-3 text-center">{title}</h3>
        <ul className="space-y-1 text-center text-brand-text-muted text-sm max-h-48 overflow-y-auto">
            {players.map((player, index) => (
                <li key={index}>{player}</li>
            ))}
        </ul>
    </div>
);


export const PredictionDisplay: React.FC<PredictionDisplayProps> = ({ prediction, homeTeam, awayTeam }) => {
  const { probabilities, tacticalSummary, keyFactor } = prediction;

  const pieData = [
    { name: `${homeTeam.name} 勝利`, value: probabilities.homeWin },
    { name: '引き分け', value: probabilities.draw },
    { name: `${awayTeam.name} 勝利`, value: probabilities.awayWin },
  ];

  const statsComparisonData = [
    { name: 'シュート', [homeTeam.name]: homeTeam.shots, [awayTeam.name]: awayTeam.shots },
    { name: '枠内シュート', [homeTeam.name]: homeTeam.shotsOnTarget, [awayTeam.name]: awayTeam.shotsOnTarget },
    { name: 'ファウル', [homeTeam.name]: homeTeam.fouls, [awayTeam.name]: awayTeam.fouls },
    { name: 'カード', [homeTeam.name]: homeTeam.yellowCards + homeTeam.redCards, [awayTeam.name]: awayTeam.yellowCards + awayTeam.redCards },
  ];
  
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }: any) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div className="w-full h-full animate-fade-in">
      <h2 className="text-2xl font-bold text-center mb-4 text-white">AI予測結果</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-brand-bg-dark p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-brand-primary mb-2 text-center">勝敗確率</h3>
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={renderCustomizedLabel}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                >
                    {pieData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#2c2e33', border: '1px solid #4b5563' }}/>
                <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
        <div className="bg-brand-bg-dark p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-brand-primary mb-2 text-center">AI戦術分析</h3>
            <div className="text-brand-text-muted space-y-3 text-sm">
                <p><strong className="text-white">キーファクター:</strong> {keyFactor}</p>
                <p><strong className="text-white">戦術サマリー:</strong> {tacticalSummary}</p>
            </div>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        <PlayerList title={`${homeTeam.name} の主な選手`} players={homeTeam.players} />
        <PlayerList title={`${awayTeam.name} の主な選手`} players={awayTeam.players} />
      </div>

      <div className="bg-brand-bg-dark p-4 rounded-lg mt-6">
        <h3 className="text-lg font-semibold text-brand-primary mb-4 text-center">スタッツ比較</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={statsComparisonData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#4a4a4a"/>
            <XAxis dataKey="name" stroke="#a0a0a0" />
            <YAxis stroke="#a0a0a0" />
            <Tooltip contentStyle={{ backgroundColor: '#2c2e33', border: '1px solid #4b5563' }}/>
            <Legend />
            <Bar dataKey={homeTeam.name} fill="#00ff87" />
            <Bar dataKey={awayTeam.name} fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};