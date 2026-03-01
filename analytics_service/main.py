from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import router as analyze_router

app = FastAPI(
    title="Real-Time Fake Engagement Detection API",
    description="Detects anomalous bot-like behavior from real-time scraped interaction metrics on YouTube.",
    version="1.1.0"
)

# Added CORS for UI connectivity
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
