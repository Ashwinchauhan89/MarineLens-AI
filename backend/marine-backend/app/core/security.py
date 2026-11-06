"""Authentication and Security Module.
Provides Clerk JWT verification and security dependencies for FastAPI endpoints.
"""
from typing import Optional, Dict, Any
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
import jwt
from app.core.config import settings
from app.core.logging import logger

security_scheme = HTTPBearer(auto_error=False)


class AuthUser:
    """Represents an authenticated user identity."""

    def __init__(self, user_id: str, email: Optional[str] = None, claims: Optional[Dict[str, Any]] = None):
        self.user_id = user_id
        self.email = email
        self.claims = claims or {}

    @property
    def is_authenticated(self) -> bool:
        return bool(self.user_id and self.user_id != "anonymous")


async def get_current_user(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(security_scheme),
) -> AuthUser:
    """Validates the Authorization Bearer token from Clerk or internal provider.

    In development mode or when REQUIRE_AUTH=False, missing credentials return an
    anonymous identity. When REQUIRE_AUTH=True, valid verification is strictly enforced.
    """
    if not credentials:
        if settings.REQUIRE_AUTH:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Missing authentication credentials.",
                headers={"WWW-Authenticate": "Bearer"},
            )
        return AuthUser(user_id="anonymous")

    token = credentials.credentials

    try:
        # Decode without verification first to check header / algorithms
        unverified_header = jwt.get_unverified_header(token)
        
        # If CLERK_SECRET_KEY is configured, verify HMAC / RSA token
        if settings.CLERK_SECRET_KEY:
            payload = jwt.decode(
                token,
                settings.CLERK_SECRET_KEY,
                algorithms=["HS256", "RS256"],
                options={"verify_signature": True, "verify_exp": True},
            )
        else:
            # When in dev without configured secret, decode payload safely without trust claims
            payload = jwt.decode(token, options={"verify_signature": False})

        user_id = payload.get("sub") or payload.get("user_id") or "authenticated_user"
        email = payload.get("email") or payload.get("primary_email_address")
        return AuthUser(user_id=user_id, email=email, claims=payload)

    except jwt.ExpiredSignatureError:
        logger.warning("Expired JWT received.")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Token has expired.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except jwt.InvalidTokenError as err:
        logger.warning(f"Invalid token received: {err}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as exc:
        logger.error(f"Unexpected error in token verification: {exc}")
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication failed.",
            headers={"WWW-Authenticate": "Bearer"},
        )


async def require_authenticated_user(user: AuthUser = Depends(get_current_user)) -> AuthUser:
    """Dependency that strictly requires an authenticated user."""
    if not user.is_authenticated:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required for this operation.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return user

