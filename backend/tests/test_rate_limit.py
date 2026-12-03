from app.rate_limit import SlidingWindowLimiter


def test_ventana_deslizante_libera_tras_expirar():
    now = [0.0]
    lim = SlidingWindowLimiter(2, 10, clock=lambda: now[0])
    assert lim.hit("ip")[0] and lim.hit("ip")[0]
    allowed, retry = lim.hit("ip")
    assert not allowed and retry == 10
    now[0] = 10.0
    assert lim.hit("ip")[0]


def test_claves_independientes():
    lim = SlidingWindowLimiter(1, 60)
    assert lim.hit("a")[0]
    assert lim.hit("b")[0]
    assert not lim.hit("a")[0]
