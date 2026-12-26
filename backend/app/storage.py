"""Saves and loads analyses as JSON files, one file per analysis."""

import logging
import os
from uuid import UUID

from . import config
from .models import Analysis

logger = logging.getLogger(__name__)


class StorageError(Exception):
    """A report file could not be read or written."""


def save_analysis(analysis: Analysis) -> None:
    path = config.REPORTS_DIR / f"{analysis.id}.json"
    # Write to a temporary file first, so a crash can't leave half a report.
    temporary = path.with_suffix(".tmp")
    try:
        config.REPORTS_DIR.mkdir(parents=True, exist_ok=True)
        temporary.write_text(
            analysis.model_dump_json(by_alias=True, indent=2), encoding="utf-8"
        )
        os.replace(temporary, path)
    except OSError as error:
        raise StorageError("The analysis could not be saved.") from error


def load_analysis(analysis_id: UUID) -> Analysis | None:
    """Return the analysis, or None if there is no such file."""
    # A UUID can't contain slashes or dots, so this can't leave the folder.
    path = config.REPORTS_DIR / f"{analysis_id}.json"
    try:
        return Analysis.model_validate_json(path.read_text(encoding="utf-8"))
    except FileNotFoundError:
        return None
    except (OSError, ValueError) as error:
        raise StorageError("This saved analysis could not be read.") from error


def list_analyses() -> list[Analysis]:
    """Return every readable analysis, newest first."""
    analyses = []
    for path in config.REPORTS_DIR.glob("*.json"):
        try:
            analyses.append(
                Analysis.model_validate_json(path.read_text(encoding="utf-8"))
            )
        except (OSError, ValueError):
            # One damaged file shouldn't hide all the others.
            logger.warning("Skipped unreadable report file: %s", path.name)
    return sorted(analyses, key=lambda a: a.created_at, reverse=True)
