"""
Validators — utility functions for input validation.
Starter file for prompt engineering demos.
"""
import re
from typing import Optional


def validate_email(email: Optional[str]) -> bool:
    """Validate an email address. Returns True if valid, False otherwise."""
    if not email:
        return False
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))


# TODO: validate_phone — demo target for few-shot prompting
# TODO: validate_order — demo target for TDD workflow
