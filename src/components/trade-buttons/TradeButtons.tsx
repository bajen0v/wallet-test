import React from 'react';

export const TradeButtons: React.FC = () => {
    const handleClickButton = (e: React.BaseSyntheticEvent) => {
        const nameButton = e?.target?.name
        alert(`вы нажали кнокпу ${nameButton}`)
    }
    return (
        <div className="trade-buttons">
            <button name='Long' className="long-btn" onClick={handleClickButton}>Long</button>
            <button name='Short' className="short-btn" onClick={handleClickButton}>Short</button>
        </div>
    );
};
