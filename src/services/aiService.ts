export async function analyzeDependencies(transactions: any[]) {
  const response = await fetch('/api/ai/analyze-dependencies', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transactions })
  });
  
  if (!response.ok) throw new Error('Analysis failed');
  return response.json();
}

export async function forecastLiquidity(transactions: any[], balance: number) {
  const response = await fetch('/api/ai/forecast-liquidity', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ transactions, balance })
  });

  if (!response.ok) throw new Error('Forecast failed');
  return response.json();
}
