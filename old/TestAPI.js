const https = require('https');

const options = {
  hostname: 'api.github.com',
  path: '/users/nodejs',
  headers: { 'User-Agent': 'Node.js' } // GitHub richiede questo header
};

https.get(options, (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const user = JSON.parse(data);
    console.log(user.name);
  });
}).on('error', err => console.error('Errore:', err.message));

