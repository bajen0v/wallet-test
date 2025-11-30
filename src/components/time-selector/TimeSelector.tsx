import React, { useState } from 'react';

export const TimeSelector: React.FC = () => {
    const [active, setActive] = useState('1M');

    const options = ['15S', '1M', '1H', '1D'];

    return (
        <div className="timeframe-selector">
            {options.map(option => (
                <button
                    key={option}
                    className={`time-btn ${active === option ? 'active' : ''}`}
                    onClick={() => setActive(option)}
                >
                    {option}
                </button>
            ))}
        </div>
    );
};
