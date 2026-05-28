const { env } = require('process');

// Use HTTP to avoid SSL cert issues in Vite proxy
const target = env.ASPNETCORE_HTTP_PORT
  ? `http://localhost:${env.ASPNETCORE_HTTP_PORT}`
  : 'http://localhost:5049';

module.exports = {
  '/weatherforecast': { target, secure: false },
  '/api': { target, secure: false },
};
