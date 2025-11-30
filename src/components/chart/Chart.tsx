import { mockPriceData } from 'mockData';
import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface IChartProps {
    data: { time: string; price: number }[];
}

export const Chart: React.FC<IChartProps> = () => {
    const [chartData, setChartData] = useState(mockPriceData);

    useEffect(() => {
        const interval = setInterval(() => {
            setChartData(prev => {
                const newData = [...prev];
                newData.shift();
                const lastPrice = newData[newData.length - 1]?.price || 15000;
                const newPrice = lastPrice + (Math.random() - 0.5) * 5;
                newData.push({
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    price: newPrice
                });
                return newData;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="time" tick={{ fill: '#fff', fontSize: 12 }} />
                    <YAxis tick={{ fill: '#fff', fontSize: 12 }} domain={['auto', 'auto']} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1e1e1e', border: 'none', borderRadius: '8px' }}
                        labelStyle={{ color: '#fff' }}
                        formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
                    />
                    <Line
                        type="monotone"
                        dataKey="price"
                        stroke="#FFA726"
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 6, fill: '#FFA726' }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
