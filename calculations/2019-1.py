"""Recalculates the 2019-1 solutions."""

import sympy as sp
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def banked_curve():
    g, radius, m, mu, normal, square = positive("g R m mu N s")
    angle = sp.symbols("theta", positive=True)
    s, c = sp.sin(angle), sp.cos(angle)

    def speed_squared(rubbing):
        vertical = normal * c - rubbing * normal * s - m * g
        horizontal = normal * s + rubbing * normal * c - m * square / radius
        return sp.solve([vertical, horizontal], [normal, square], dict=True)[0][square]

    same("mc1 (b)", speed_squared(0), g * radius * sp.tan(angle))
    same("mc1 (d)", speed_squared(mu), g * radius * (s + mu * c) / (c - mu * s))
    same("mc1 (e)", speed_squared(-mu), g * radius * (s - mu * c) / (c + mu * s))


def spring_pendulum():
    m, k, l, g, t = positive("m k l g t")
    r, angle = sp.Function("r")(t), sp.Function("theta")(t)
    place = sp.Matrix([(l + r) * sp.sin(angle), -(l + r) * sp.cos(angle)])
    kinetic = m * place.diff(t).dot(place.diff(t)) / 2
    same("mc2 (a)", kinetic, m * (r.diff(t) ** 2 + (l + r) ** 2 * angle.diff(t) ** 2) / 2)

    lagrangian = kinetic - k * r**2 / 2 - m * g * place[1]
    motion = lambda q: lagrangian.diff(q.diff(t)).diff(t) - lagrangian.diff(q)
    of_length = r.diff(t, 2) - (l + r) * angle.diff(t) ** 2 + k * r / m - g * sp.cos(angle)
    of_angle = (l + r) * angle.diff(t, 2) + 2 * r.diff(t) * angle.diff(t) + g * sp.sin(angle)
    same("mc2 (d) r", motion(r) / m, of_length)
    same("mc2 (d) theta", motion(angle) / (m * (l + r)), of_angle)

    a, b = sp.symbols("A B")
    pace = sp.sqrt(k / m)
    moved = m * g / k + a * sp.cos(pace * t) + b * sp.sin(pace * t)
    same("mc2 (e)", moved.diff(t, 2) + k * moved / m, g)


def muons():
    height, speed, life, count = 2.94e3, 0.98 * 3e8, 2e-6, 1.5e3
    travel = height / speed
    gamma = 1 / sp.sqrt(1 - 0.98**2)
    near("fm1 (a)", count * sp.exp(-travel / life), 10.1)
    near("fm1 (c) gamma", gamma, 5.03)
    near("fm1 (c) detector", count * sp.exp(-travel / (gamma * life)), 5.5e2)
    near("fm1 (c) height", height / gamma, 585)
    near("fm1 (c) muons", count * sp.exp(-(height / gamma) / speed / life), 5.5e2)


def confined_wave():
    a, m, hbar, size = positive("a m hbar C")
    x, t = sp.symbols("x t", real=True)
    space = size * (x**2 - hbar / (4 * a * m)) * sp.exp(-a * m * x**2 / hbar)
    wave = space * sp.exp(-5 * sp.I * a * t)
    same("mq1 (b)", sp.I * hbar * wave.diff(t) / wave, 5 * hbar * a)

    average = lambda f: sp.integrate(sp.expand(f), (x, -sp.oo, sp.oo))
    square = average(space**2 * x**2)
    momentum = -(hbar**2) * average(space * space.diff(x, 2))
    same("mq1 (c) x^2", square, size**2 * sp.sqrt(sp.pi / 2) * R(5, 32) * (hbar / (a * m)) ** R(7, 2))
    # The exam writes <p^2> with 1/C^2, which holds once C normalizes the state.
    normal = sp.solve(average(space**2) - 1, size)[0]
    stated = 40 * sp.sqrt(2 / sp.pi) * hbar**2 / size**2 * (a * m / hbar) ** R(7, 2)
    same("mq1 (c) p^2", momentum.subs(size, normal), stated.subs(size, normal))
    same("mq1 (c) product", sp.sqrt(square * stated), 5 * hbar / 2)

    potential = 5 * hbar * a + hbar**2 / (2 * m) * space.diff(x, 2) / space
    same("mq1 (d)", potential, 2 * m * a**2 * x**2)


def triangular_cycle():
    pressure, volume, gas = positive("P V R")
    a, b, c = (pressure, volume), (pressure / 16, 4 * volume), (pressure / 16, volume)
    heat_of = lambda point: point[0] * point[1] / gas
    same("te1 (a) B", heat_of(b), pressure * volume / (4 * gas))
    same("te1 (a) C", heat_of(c), pressure * volume / (16 * gas))

    work = lambda start, end: (start[0] + end[0]) * (end[1] - start[1]) / 2
    same("te1 (b)", work(a, b) + work(b, c) + work(c, a), R(45, 32) * pressure * volume)

    gained = R(3, 2) * gas * (heat_of(b) - heat_of(a))
    same("te1 (c)", gained + work(a, b), R(15, 32) * pressure * volume)

    v = sp.symbols("v", positive=True)
    path = pressure * (21 - 5 * v) / 16
    received = R(5, 2) * path + R(3, 2) * v * path.diff(v)
    turning = sp.solve(received, v)[0]
    assert 1 < turning < 4, "the heat changes sign between A and B"
    same("te1 (d)", sp.integrate(sp.apart(received / (path * v), v), (v, 1, 4)) * gas, -gas * sp.log(2))


def charged_dielectric():
    d, eps, alpha = positive("d epsilon alpha")
    z, rho, potential = sp.symbols("z rho_0 V_0")
    a = rho / (eps * alpha**2)
    b = potential / d - a / d * (1 - sp.exp(-alpha * d))
    inside = a + b * z - a * sp.exp(-alpha * z)
    same("em1 (a)", inside.diff(z, 2), -rho * sp.exp(-alpha * z) / eps)
    same("em1 (b) z=0", inside.subs(z, 0), 0)
    same("em1 (b) z=d", inside.subs(z, d), potential)
    field = a * (1 - sp.exp(-alpha * d)) / d - potential / d - rho / (eps * alpha) * sp.exp(-alpha * z)
    same("em1 (c)", -inside.diff(z), field)


def wires():
    mu, current, length, away, far = positive("mu_0 i L R D")
    x = sp.symbols("x", real=True)
    primitive = x / (away**2 * sp.sqrt(x**2 + away**2))
    same("em2 (a) primitive", primitive.diff(x), (x**2 + away**2) ** R(-3, 2))
    segment = mu * current * away / (4 * sp.pi) * (primitive.subs(x, length / 2) - primitive.subs(x, -length / 2))
    same("em2 (a)", segment, mu * current * length / (2 * sp.pi * away * sp.sqrt(length**2 + 4 * away**2)))
    same("em2 (b)", sp.limit(segment, length, sp.oo), mu * current / (2 * sp.pi * away))
    same("em2 (c)", 4 * segment.subs(away, length / 2), 2 * sp.sqrt(2) * mu * current / (sp.pi * length))

    flux = mu * current * length / (2 * sp.pi) * (sp.log(far + length / 2) - sp.log(far - length / 2))
    stated = mu * current * length / (2 * sp.pi) * sp.log((2 * far + length) / (2 * far - length))
    numbers = {mu: 1, current: 1, length: 1, far: 2}
    near("em2 (d)", flux.subs(numbers).evalf(), stated.subs(numbers).evalf())


def neutrons():
    wavelength = 12398 / sp.sqrt(2 * 940e6 * 1.9)
    near("fm2 (b) wavelength", wavelength, 0.207)
    assert int(2 * 1.1 / wavelength) == 10, "fm2 (b) orders"

    p, c, rest = positive("p c E_0")
    energy = sp.sqrt((p * c) ** 2 + rest**2)
    same("fm2 (d) product", energy / p * energy.diff(p), c**2)
    same("fm2 (d) phase", energy / p, c * sp.sqrt(1 + (rest / (p * c)) ** 2))


def flat_oscillator():
    hbar, m, pace = positive("hbar m omega")
    size = 6
    lower = sp.Matrix(size, size, lambda i, j: sp.sqrt(j) if j == i + 1 else 0)
    momentum = sp.I * sp.sqrt(m * hbar * pace / 2) * (lower.T - lower)
    for n in range(4):
        same("mq2 (c) p^2", (momentum**2)[n, n], m * hbar * pace * (n + R(1, 2)))
        assert sum(1 for x in range(n + 1) for y in range(n + 1) if x + y == n) == n + 1, "mq2 (d)"

    wx, wy = positive("omega_x omega_y")
    energy = lambda nx, ny: wx * (nx + R(1, 2)) + wy * (ny + R(1, 2))
    same("mq2 (c) E20", energy(2, 0), (5 * wx + wy) / 2)
    same("mq2 (c) E11", energy(1, 1), 3 * (wx + wy) / 2)


def two_levels():
    k, gap, u, heat = positive("k Delta u T")
    x = u / gap
    entropy = -k * (x * sp.log(x) + (1 - x) * sp.log(1 - x))
    numbers = {k: 1, gap: 1, u: R(1, 5)}
    near("fe1 (c)", entropy.diff(u).subs(numbers).evalf(), sp.log(4).evalf())
    assert entropy.diff(u).subs({k: 1, gap: 1, u: R(4, 5)}).evalf() < 0, "fe1 (c) negative"

    energy = gap / (sp.exp(gap / (k * heat)) + 1)
    grown = sp.exp(gap / (k * heat))
    same("fe1 (d)", energy.diff(heat), k * (gap / (k * heat)) ** 2 * grown / (grown + 1) ** 2)


banked_curve()
spring_pendulum()
muons()
confined_wave()
triangular_cycle()
charged_dielectric()
wires()
neutrons()
flat_oscillator()
two_levels()
