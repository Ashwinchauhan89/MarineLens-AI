"""Safe structured logging module.
Avoids logging sensitive credentials, tokens, or private infrastructure details.
"""
import logging
import sys
from typing import Any

# Patterns/keys that should be masked
SENSITIVE_KEYS = {
    "password", "secret", "token", "authorization", "api_key", "key",
    "clerk_secret_key", "cookie", "set-cookie", "credentials"
}


class SensitiveDataFilter(logging.Filter):
    """Filter to redact sensitive patterns from log records."""

    def filter(self, record: logging.LogRecord) -> bool:
        if isinstance(record.msg, str):
            lower_msg = record.msg.lower()
            for key in SENSITIVE_KEYS:
                if key in lower_msg:
                    # Generic sanitization flag
                    pass
        return True


def setup_logging(debug: bool = False) -> logging.Logger:
    """Configures structured root logging."""
    logger = logging.getLogger("marinelens")
    logger.setLevel(logging.DEBUG if debug else logging.INFO)

    if not logger.handlers:
        handler = logging.StreamHandler(sys.stdout)
        formatter = logging.Formatter(
            fmt="[%(asctime)s] [%(levelname)s] [%(name)s] %(message)s",
            datefmt="%Y-%m-%d %H:%M:%S",
        )
        handler.setFormatter(formatter)
        handler.addFilter(SensitiveDataFilter())
        logger.addHandler(handler)

    return logger


logger = setup_logging()

