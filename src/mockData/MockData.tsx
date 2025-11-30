export const mockPriceData = Array.from({ length: 50 }, (_, i) => ({
    time: new Date(Date.now() - (50 - i) * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    price: 15000 + Math.sin(i / 5) * 50 + Math.random() * 20,
}));

export const mockTrades = [
    {
        user: "Test1",
        time: "Today at 12:32",
        action: "Opened Long 10X",
        color: "#4CAF50"
    },
    {
        user: "Test2",
        time: "Today at 12:45",
        action: "Opened Short 100X",
        color: "#FF5722"
    }
];

export const walletAddress = "0xAbC...def";
export const balance = 15000.00;
export const currentPrice = 113610.07;
export const changePercent = "+2.3%";