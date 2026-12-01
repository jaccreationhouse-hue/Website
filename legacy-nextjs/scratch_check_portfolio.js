const https = require('https');

https.get('https://www.jacmedialand.com/portfolio', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    console.log('Total length:', data.length);
    const matches = data.match(/portfolio-work/gi);
    console.log('portfolio-work matches:', matches ? matches.length : 0);
    const links = data.match(/<a[^>]*href="[^"]*portfolio-work"[^>]*>[\s\S]*?<\/a>/gi);
    console.log('Links to portfolio-work:', links);
  });
}).on('error', err => console.error(err));

