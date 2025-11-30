import React from 'react';
import './styles/global.css';
import { Header, Navigation, PositionDetails, TimeSelector, TradeButtons, Chart } from './components';
import { balance, changePercent, currentPrice, mockTrades, walletAddress } from './mockData';

const App: React.FC = () => {
    return (
        <div className="app">
            <Header currentPrice={currentPrice} changePercent={changePercent} walletAddress={walletAddress} balance={balance} />
            <main className="main-content">
                <Chart data={mockTrades.map((_, i) => ({ time: `T${i}`, price: 15000 + i * 10 }))} />

                <div className="trades-list">
                    {mockTrades.map((trade, idx) => (
                        <div key={idx} className="trade-item">
                            <span style={{ color: trade.color }}>{trade.user}</span>
                            <span>{trade.time}</span>
                            <span>{trade.action}</span>
                        </div>
                    ))}
                </div>

                <TimeSelector />
                <PositionDetails />
                <TradeButtons />
            </main>
            <Navigation />
        </div>
    );
};

export default App;