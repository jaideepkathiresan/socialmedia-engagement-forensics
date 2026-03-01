const axios = require('axios');

exports.analyzeEngagement = async (payload) => {
    // Forward the payload exactly as received to the Python service
    // This perfectly supports arbitrary data structures, including new time-series arrays
    const response = await axios.post('http://localhost:8000/analyze', payload, {
        headers: {
            'Content-Type': 'application/json'
        }
    });

    return response.data;
};
