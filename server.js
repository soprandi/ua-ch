const express = require('express');
const app = express();
const PORT = 3000;

// Serve static files
app.use(express.static('.'));

// API endpoint to capture User-Agent Client Hints
app.get('/api/ua-ch', (req, res) => {
  const uaData = {
    // Standard User-Agent
    userAgent: req.headers['user-agent'],
    
    // User-Agent Client Hints (UA-CH)
    'sec-ch-ua': req.headers['sec-ch-ua'],
    'sec-ch-ua-mobile': req.headers['sec-ch-ua-mobile'],
    'sec-ch-ua-platform': req.headers['sec-ch-ua-platform'],
    
    // High entropy hints (require explicit request)
    'sec-ch-ua-arch': req.headers['sec-ch-ua-arch'],
    'sec-ch-ua-bitness': req.headers['sec-ch-ua-bitness'],
    'sec-ch-ua-full-version': req.headers['sec-ch-ua-full-version'],
    'sec-ch-ua-full-version-list': req.headers['sec-ch-ua-full-version-list'],
    'sec-ch-ua-model': req.headers['sec-ch-ua-model'],
    'sec-ch-ua-platform-version': req.headers['sec-ch-ua-platform-version'],
    'sec-ch-ua-wow64': req.headers['sec-ch-ua-wow64'],
    
    // All headers for debugging
    allHeaders: req.headers
  };
  
  res.json(uaData);
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Open http://localhost:${PORT}/index.html to test UA-CH`);
});
