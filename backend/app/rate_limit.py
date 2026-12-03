import threading
import time
from collections import defaultdict, deque


class SlidingWindowLimiter:
    """Rate limit simple en memoria: `limit` eventos por `window` segundos por clave.

    Suficiente para una sola instancia (Render/Railway free). Con varias réplicas,
    mover el contador a Redis o a una tabla de Supabase.
    """

    def __init__(self, limit: int, window: float, clock=time.monotonic):
        self.limit = limit
        self.window = window
        self.clock = clock
        self._hits: dict[str, deque[float]] = defaultdict(deque)
        self._lock = threading.Lock()

    def hit(self, key: str) -> tuple[bool, int]:
        """Registra un intento. Devuelve (permitido, segundos_para_reintentar)."""
        now = self.clock()
        with self._lock:
            q = self._hits[key]
            while q and now - q[0] >= self.window:
                q.popleft()
            if len(q) >= self.limit:
                return False, max(1, int(self.window - (now - q[0])))
            q.append(now)
            return True, 0

    def reset(self) -> None:
        with self._lock:
            self._hits.clear()
