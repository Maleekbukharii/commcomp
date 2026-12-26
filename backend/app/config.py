"""Settings for the local backend."""

import os
from pathlib import Path

BACKEND_DIR = Path(__file__).resolve().parent.parent
REPORTS_DIR = BACKEND_DIR / "reports"

# Browser addresses allowed to call this API. Override with a comma-separated
# FRONTEND_ORIGINS environment variable if the frontend runs somewhere else.
FRONTEND_ORIGINS = [
    origin.strip()
    for origin in os.getenv(
        "FRONTEND_ORIGINS", "http://localhost:3000,http://127.0.0.1:3000"
    ).split(",")
    if origin.strip()
]
