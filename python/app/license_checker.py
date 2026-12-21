from datetime import date


def is_expired(expires_on: date, today: date) -> bool:
    return expires_on <= today
