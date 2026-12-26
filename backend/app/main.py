"""Creates the FastAPI application. Start it with: uvicorn app.main:app --reload"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .config import FRONTEND_ORIGINS
from .errors import add_error_handlers
from .routes import router

app = FastAPI(title="MarketPilot AI", version="0.2.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=FRONTEND_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

add_error_handlers(app)
app.include_router(router)
