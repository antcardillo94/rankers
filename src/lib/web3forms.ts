/** Resolves only when Web3Forms confirms it accepted the message. */
export async function send(action: string, data: Record<string, string>) {
  const response = await fetch(action, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
    signal: AbortSignal.timeout(20000),
  });
  const result = await response.json();
  if (!response.ok || result.success !== true) throw new Error('Not confirmed');
}
