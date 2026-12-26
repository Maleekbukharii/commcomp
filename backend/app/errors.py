"""Turns errors into one consistent JSON shape (see ErrorResponse)."""

import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from .models import ErrorResponse, FieldError
from .storage import StorageError

logger = logging.getLogger(__name__)


def _respond(status_code: int, body: ErrorResponse) -> JSONResponse:
    return JSONResponse(body.model_dump(by_alias=True), status_code=status_code)


async def handle_invalid_request(
    _: Request, error: RequestValidationError
) -> JSONResponse:
    errors = [
        FieldError(
            # Drop the leading "body" or "path": ("body", "sellingPrice") -> "sellingPrice"
            field=".".join(str(part) for part in item["loc"][1:]) or "body",
            message=item["msg"].removeprefix("Value error, "),
        )
        for item in error.errors()
    ]
    return _respond(
        422, ErrorResponse(detail="Some fields are missing or invalid.", errors=errors)
    )


async def handle_storage_error(_: Request, error: StorageError) -> JSONResponse:
    logger.error("%s Cause: %r", error, error.__cause__)
    return _respond(500, ErrorResponse(detail=str(error)))


def add_error_handlers(app: FastAPI) -> None:
    app.add_exception_handler(RequestValidationError, handle_invalid_request)
    app.add_exception_handler(StorageError, handle_storage_error)
