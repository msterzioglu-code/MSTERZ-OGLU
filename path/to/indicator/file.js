// New divergence detection logic
unction checkDivergence(data) {
    let divergences = [];

    for (let i = 1; i < data.length; i++) {
        // Check for MACD histogram direction change
        if (data[i].MACDHistogram > 0 && data[i-1].MACDHistogram <= 0) {
            // Check for bullish divergence
            if (data[i].price < data[i-1].price) {
                divergences.push({type: 'bullish', bar: i});
            }
        } else if (data[i].MACDHistogram < 0 && data[i-1].MACDHistogram >= 0) {
            // Check for bearish divergence
            if (data[i].price > data[i-1].price) {
                divergences.push({type: 'bearish', bar: i});
            }
        }
    }
    return divergences;
}