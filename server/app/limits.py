"""Token buckets. In memory, so they are per process; behind several workers, put the same idea in Redis."""
import time


class Bucket:
    __slots__ = ("rate", "burst", "level", "at")

    def __init__(self, rate: float, burst: int):
        self.rate, self.burst, self.level, self.at = rate, burst, float(burst), time.monotonic()

    def take(self) -> float:
        """Spend one token. Returns 0 if allowed, otherwise the seconds to wait for the next one."""
        t = time.monotonic()
        self.level = min(self.burst, self.level + (t - self.at) * self.rate)
        self.at = t
        if self.level >= 1:
            self.level -= 1
            return 0.0
        return (1 - self.level) / self.rate


class Limiter:
    def __init__(self, rate: float, burst: int, cap: int = 20_000):
        self.rate, self.burst, self.cap, self.buckets = rate, burst, cap, {}

    def take(self, who: str) -> float:
        b = self.buckets.get(who)
        if b is None:
            if len(self.buckets) >= self.cap:  # forget anyone who has refilled; they start full again anyway
                t = time.monotonic()
                self.buckets = {k: v for k, v in self.buckets.items() if v.level + (t - v.at) * v.rate < v.burst}
            b = self.buckets[who] = Bucket(self.rate, self.burst)
        return b.take()
