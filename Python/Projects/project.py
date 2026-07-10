class ResourceNotFoundError(Exception):
    """Raised when a requested resource is missing."""
    pass

class DataStore:
    def __init__(self):
        self._store = {}
        
    def fetch(self, key: str) -> str:
        if key not in self._store:
            raise ResourceNotFoundError(f"{key} not found")
        return self._store[key]