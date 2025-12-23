// Patrón de renovación de tokens
async function refreshAccessToken() {
  const refreshToken = getRefreshTokenFromCookie();

  const response = await fetch('/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken })
  });

  const { accessToken, newRefreshToken } = await response.json();

  // Actualizar tokens
  setAccessToken(accessToken);
  setRefreshTokenCookie(newRefreshToken);

  return accessToken;
}