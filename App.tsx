
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { InputPanel } from './components/InputPanel';
import { PredictionDisplay } from './components/PredictionDisplay';
import { Loader } from './components/Loader';
import { WelcomeMessage } from './components/WelcomeMessage';
import type { TeamStats, PredictionResult } from './types';
import { fetchPrediction } from './services/geminiService';

const App: React.FC = () => {
  const initialHomeStats: TeamStats = {
    name: 'マンチェスター・シティ',
    shots: 15,
    shotsOnTarget: 7,
    fouls: 9,
    yellowCards: 1,
    redCards: 0,
    players: [
      'エデルソン',
      'カイル・ウォーカー',
      'ルベン・ディアス',
      'ヨシュコ・グヴァルディオル',
      'ロドリ',
      'ケヴィン・デ・ブライネ',
      'フィル・フォーデン',
      'ベルナルド・シウバ',
      'ジャック・グリーリッシュ',
      'フリアン・アルバレス',
      'アーリング・ハーランド'
    ],
  };

  const initialAwayStats: TeamStats = {
    name: 'アーセナル',
    shots: 10,
    shotsOnTarget: 4,
    fouls: 12,
    yellowCards: 2,
    redCards: 0,
    players: [
      'ダビド・ラヤ',
      'ベン・ホワイト',
      'ウィリアム・サリバ',
      'ガブリエウ・マガリャンイス',
      'オレクサンドル・ジンチェンコ',
      'デクラン・ライス',
      'マルティン・ウーデゴール',
      'カイ・ハフェルツ',
      'ブカヨ・サカ',
      'ガブリエウ・マルティネッリ',
      'ガブリエウ・ジェズス'
    ],
  };

  const [homeTeamStats, setHomeTeamStats] = useState<TeamStats>(initialHomeStats);
  const [awayTeamStats, setAwayTeamStats] = useState<TeamStats>(initialAwayStats);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePrediction = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      if (!process.env.API_KEY) {
        throw new Error("APIキーが設定されていません。");
      }
      const result = await fetchPrediction(homeTeamStats, awayTeamStats);
      setPrediction(result);
    } catch (e: unknown) {
      if (e instanceof Error) {
        setError(`予測の生成中にエラーが発生しました: ${e.message}`);
      } else {
        setError("予測の生成中に不明なエラーが発生しました。");
      }
    } finally {
      setIsLoading(false);
    }
  }, [homeTeamStats, awayTeamStats]);

  return (
    <div className="min-h-screen bg-brand-bg-dark font-sans">
      <Header />
      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <InputPanel
              homeTeamStats={homeTeamStats}
              setHomeTeamStats={setHomeTeamStats}
              awayTeamStats={awayTeamStats}
              setAwayTeamStats={setAwayTeamStats}
              onPredict={handlePrediction}
              isLoading={isLoading}
            />
          </div>
          <div className="lg:col-span-8">
            <div className="bg-brand-bg-light rounded-2xl p-6 shadow-2xl min-h-[600px] flex flex-col justify-center items-center transition-all duration-500">
              {isLoading && <Loader />}
              {error && <div className="text-red-400 text-center">{error}</div>}
              {!isLoading && !error && !prediction && <WelcomeMessage />}
              {!isLoading && !error && prediction && (
                <PredictionDisplay
                  prediction={prediction}
                  homeTeam={homeTeamStats}
                  awayTeam={awayTeamStats}
                />
              )}
            </div>
          </div>
        </div>
        <footer className="text-center text-brand-text-muted mt-12 text-sm">
          <p>AI予測 for プレミアリーグ - データサッカー分析・可視化統合プラットフォーム</p>
          <p className="mt-1">&copy; 2024. All Rights Reserved. For educational purposes only.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
