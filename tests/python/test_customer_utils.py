import sys
from pathlib import Path

sys.path.insert(
    0,
    str(Path(__file__).resolve().parents[2] / "ai-service")
)

from customer_utils import validate_phone


# Test 1: Valid phone number
def test_valid_phone():
    assert validate_phone("9876543210") is True


# Test 2: Short phone number
def test_short_phone():
    assert validate_phone("98765") is False


# Test 3: Phone number containing letters
def test_invalid_phone():
    assert validate_phone("98765abc10") is False


# Test 4: Empty phone number
def test_empty_phone():
    assert validate_phone("") is False