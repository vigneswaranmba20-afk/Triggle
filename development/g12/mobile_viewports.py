"""GOLD mobile profiles, shared by reader and curriculum tests."""
MOBILE_VIEWPORTS = ((360, 802), (390, 844), (412, 915))


def viewport_height(width, desktop_height):
    if width >= 768:
        return desktop_height
    return dict(MOBILE_VIEWPORTS)[width]
