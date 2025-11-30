import React, { useState } from 'react';

export interface IConnectWalletProps {
    walletAddress: string;
    balance: number;
}

export const ConnectWallet: React.FC<IConnectWalletProps> = ({ walletAddress, balance }) => {
    const [isConnected, setIsConnected] = useState(false)

    const handleClickWallet = async () => {
        if (isConnected) {
            await new Promise(resolve => {
                alert('Действительно хотите выйти?');
                return resolve(true);
            })

        }
        setIsConnected(!isConnected);
    }
    if (!isConnected) {
        return (
            <button onClick={handleClickWallet} className="connect-wallet-btn">Connect Wallet</button>
        );
    }

    return (
        <div className="wallet-connected" onClick={handleClickWallet}>
            <span className="balance">${balance.toFixed(2)}</span>
            <span className="address">{walletAddress}</span>
        </div>
    );
};
