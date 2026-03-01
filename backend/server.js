const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors()); // Allow cross-origin requests from the React frontend
app.use(express.json({ limit: '10mb' })); // Support JSON payloads
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
const engagementRoutes = require('./routes/engagement.routes');
app.use('/api', engagementRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Node.js API Gateway running on port ${PORT}`);
});
