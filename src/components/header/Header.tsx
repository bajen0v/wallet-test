import React from 'react';
import { ConnectWallet, IConnectWalletProps } from '../connect-wallet';

interface IHeaderProps extends IConnectWalletProps {
    currentPrice: number;
    changePercent: string;
}

export const Header: React.FC<IHeaderProps> = ({ currentPrice, changePercent, walletAddress, balance }) => {
    return (
        <header className="app-header">
            <div className="pair-selector">
                <span>₿ BTCDEGEN/USDC 100x</span>
            </div>
            <ConnectWallet walletAddress={walletAddress} balance={balance} />
            <div className="price-info">
                <h1>{currentPrice.toLocaleString()}</h1>
                <span className="change">{changePercent}</span>
            </div>
        </header>
    );
};
