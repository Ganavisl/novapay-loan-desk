
def validate_phone(phone):

    if phone is None:
        return False

    if not phone.isdigit():
        return False

    if len(phone) != 10:
        return False

    return True
