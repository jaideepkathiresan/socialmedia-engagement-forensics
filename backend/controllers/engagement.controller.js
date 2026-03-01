const engagementService = require('../services/engagement.service');

exports.scanEngagement = async (req, res) => {
    try {
        // Pass the payload transparently to the service layer.
        // The payload includes real-time data or arrays, passed exactly as received.
        const analysisResult = await engagementService.analyzeEngagement(req.body);

        // Send the exact results back to the client
        res.json(analysisResult);
    } catch (error) {
        console.error('Error in engagement controller:', error.message);

        // Determine appropriate error response
        if (error.response) {
            // The Python service responded with a status code outside the 2xx range
            res.status(error.response.status).json(error.response.data);
        } else if (error.request) {
            // The request was made but no response was received (e.g. Python service is down)
            res.status(502).json({ error: 'Bad Gateway - Python analysis service is unreachable' });
        } else {
            // Something happened in setting up the request
            res.status(500).json({ error: 'Internal Server Error' });
        }
    }
};
