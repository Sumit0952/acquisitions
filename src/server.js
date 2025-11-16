//  this file is all about setting up the express server ,logging ,cors and other middlewares

import app from './src/app.js';

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {  
    console.log(`Server is running on http://localhost:${PORT}`);  
}); 