const fs = require('fs');
const https = require('https');

const url = 'https://images.trae.ai/2025-02-28/a9d949ec-135e-49b0-bbd4-5390eb6ff998.png';
const dest = 'C:\\Users\\13368\\Desktop\\个网\\第一次\\website2\\public\\avatar.png';

https.get(url, (response) => {
  const file = fs.createWriteStream(dest);
  response.pipe(file);
  file.on('finish', () => {
    file.close();
    console.log('Download Completed');
  });
}).on('error', (err) => {
  console.error('Error downloading:', err.message);
});
