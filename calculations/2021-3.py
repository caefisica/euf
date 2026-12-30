"""Recalculates the 2021-3 solutions. em1, em5, em8, mc1, mc2 and mq7 are arguments, not results to compute."""

import sympy as sp
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    a, b, g, k, m, r, x = positive("a b g k m r x")

    q = sp.Function("q")(x)
    lagrangian = a * q.diff(x) ** 2 - b * q**4
    motion = lagrangian.diff(q.diff(x)).diff(x) - lagrangian.diff(q)
    same("mc3", sp.solve(motion, q.diff(x, 2))[0], -2 * b / a * q**3)

    mass, radius = positive("M0 R0")
    escape = sp.sqrt(2 * mass / (2 * radius))
    same("mc4", escape, sp.sqrt(radius * (mass / radius**2)))

    inertia, slope = positive("I s")
    first, second = sp.symbols("T1 T2")
    ropes = sp.solve([first - m * g * slope - m * a, (second - first) * r - inertia * a / r], [first, second])
    same("mc5 T1", ropes[first], m * (a + g * slope))
    same("mc5 T2", ropes[second], (m + inertia / r**2) * a + m * g * slope)

    small = positive("k2")
    potential = -k / r + small / (3 * r**3)
    same("mc6", potential.diff(r) / (m * r), (k * r**2 - small) / (m * r**5))

    force = 2 / r**13 - 1 / r**7
    work = sp.integrate(force, (r, 1, 2))
    same("mc7 integral", work, R(21, 8192))
    near("mc7", work * 0.021, 5.4e-5)

    well = a * (sp.exp(-2 * b * x) - sp.exp(-b * x))
    lowest = sp.log(2) / b
    same("mc8 equilibrium", well.diff(x).subs(x, lowest), 0)
    same("mc8", well.diff(x, 2).subs(x, lowest) / m, b**2 * a / (2 * m))


def electromagnetism():
    a, b, c, r, t, t0 = positive("a b c r t t0")

    same("em2", a * R(4, 3) * sp.pi * c**3 / (4 * sp.pi * r**2), a * c**3 / (3 * r**2))

    flux = b * sp.pi * (r * sp.exp(-t / t0)) ** 2
    same("em3", -flux.diff(t), 2 * b * sp.pi * r**2 / t0 * sp.exp(-2 * t / t0))

    screened = a * sp.exp(-b * r) / r
    same("em4", -screened.diff(r), a * sp.exp(-b * r) * (1 + b * r) / r**2)

    same("em6", (a / r) * r / b, a / b)

    power, gravity, density, distance = positive("P G rho d")
    push = power / (4 * sp.pi * distance**2 * c) * sp.pi * r**2
    pull = gravity * R(4, 3) * sp.pi * r**3 * density / distance**2
    grain = sp.solve(push - pull, r)[0]
    same("em7", grain, 3 * power / (16 * sp.pi * gravity * density * c))
    sun = {power: 3.8e26, gravity: 6.67e-11 * 2.0e30, density: 1e3, c: 3e8}
    near("em7 sun", grain.subs(sun).evalf(), 0.6e-6, tolerance=0.1)


def thermal():
    big, m, c, latent, start, final = positive("M m c L T Tf")
    melted = sp.solve(big * c * (start - final) - m * latent - m * c * final, final)[0]
    same("te1", melted, (big * c * start - m * latent) / ((big + m) * c))

    same("te2", R(1 + 2, 2), R(3, 2))

    absorbed, released = 2, R(1 + 2, 2)
    same("te3", (absorbed - released) / absorbed / (1 - R(1, 2)), R(1, 2))

    same("te4", sum(sp.log(R(2, k)) for k in (1, 2, 3)), sp.log(R(4, 3)))

    x, z = positive("x z")
    energy = lambda level: level * (level + 1) / sp.Integer(2)
    same("fe1", sp.exp(-(energy(1) - energy(0)) / x) / 3, sp.exp(-1 / x) / 3)

    cell = 1 + z + z**2 * x
    same("fe2", z * sp.log(cell).diff(z), z * (1 + 2 * z * x) / cell)

    reach = 100e-6 * 0.1 * sp.sqrt(600 / 0.1)
    near("fe3 distance", reach, 0.8e-3, tolerance=0.05)

    sites, n = positive("N n")
    entropy = 2 * (sites * sp.log(sites) - n * sp.log(n) - (sites - n) * sp.log(sites - n))
    same("fe4", entropy.diff(n), 2 * (sp.log(sites - n) - sp.log(n)))


def modern():
    same("fm1", sp.sqrt(1 - 1 / R(5, 4) ** 2), R(3, 5))
    same("fm2", sp.sqrt(1 - R(4, 5) ** 2), R(3, 5))

    photon = 13.6 * 4 * (1 - 1 / 4)
    near("fm3 photon", photon, 40.8)
    near("fm3", photon - 13.6, 27.2)

    before = 1240 / 496e3
    after = before + 0.5e-3
    near("fm4", 496 - 1.240 / after, 83)
    near("fm4 angle", 1 - 0.5 / 2.43, 0.79)

    radius = 4 * 0.5e-10
    speed = 2 * 1.055e-34 / (9.11e-31 * radius)
    period = 2 * sp.pi * radius / speed
    near("fm5 speed", speed, 1.2e6, tolerance=0.05)
    near("fm5", 1e-8 / period, 9e6, tolerance=0.05)

    near("fm6", 197**2 / (2 * 940), 21, tolerance=0.02)
    near("fm7", 500 / 16 ** (1 / 4), 250)

    c, e, h, m = positive("c E h m")
    same("fm8", (h * c / e) / (h / sp.sqrt(2 * m * e)), sp.sqrt(2 * m * c**2 / e))
    near("fm8 photon", 1240 / 100, 12.4)
    near("fm8 electron", 1240 / sp.sqrt(2 * 511e3 * 100), 0.12, tolerance=0.03)


def lowering(level, m):
    return sp.sqrt(level * (level + 1) - m * (m - 1))


def ladder(size):
    """The lowering operator of the oscillator, cut to the first levels."""
    return sp.Matrix(size, size, lambda row, column: sp.sqrt(column) if column == row + 1 else 0)


def quantum():
    a, norm, x = positive("a A x")
    wave = sp.sqrt(norm) * (a * x - x**2)
    kinetic = sp.integrate(wave * (-wave.diff(x, 2) / 2), (x, 0, a))
    same("mq1", kinetic, norm * a**3 / 6)
    same("mq1 norm", sp.integrate(wave**2, (x, 0, a)).subs(norm, 30 / a**5), 1)

    same("mq2", min(sp.Matrix([[1, 2 * sp.I], [-2 * sp.I, 1]]).eigenvals()), -1)

    same("mq3 III", 2 * (2 + 1), 6)

    down = ladder(6)
    up = down.T
    square = up**2 + 2 * up * down + down**2 + sp.eye(6)
    same("mq4", square[2, 2], 5)

    same("mq5 l=0", lowering(0, 0), 0)
    same("mq5 l=1", lowering(1, -1), 0)
    same("mq5 l=2", lowering(2, 0) / sp.sqrt(6), 1)

    first = sp.Matrix([[0, 1, 0], [1, 0, 0], [0, 0, -1]])
    second = sp.Matrix([[1, 3, 2 * sp.I], [3, 0, 5], [2 * sp.I, 5, 6]])
    same("mq6 I", first.eigenvals()[-1], 2)
    same("mq6 II", int(second.is_hermitian), 0)

    low, _, high = sorted([R(3, 2), R(-3, 2), R(9, 2)])
    same("mq8", sp.pi / (high - low), sp.pi / 6)


def wrong_options():
    """The mistakes behind the wrong options, where they give a number or a formula."""
    same("mc4 option 2", sp.sqrt(2 * 1 * 2), 2)
    near("mc7 option 2", 21 / 8192 * 0.021, 5.4e-5)
    near("mc7 option 4", 0.54 / 5.4e-5, 1e4)

    near("fm1 option 2", 1 / sp.sqrt(1 - 0.67**2) - 1, 0.35)
    near("fm1 option 3", sp.sqrt(0.5), 0.71)
    same("fm1 option 4", 1 / sp.sqrt(1 - R(4, 5) ** 2) - 1, R(2, 3))
    for speed, slowed in ((0.5, 0.87), (0.7, 0.71), (0.9, 0.44)):
        near(f"fm2 at {speed}c", sp.sqrt(1 - speed**2), slowed)

    near("fm3 option 2", 13.6 * (1 - 1 / 16), 12.75)
    near("fm3 option 4", 13.6 * 2 * (1 - 1 / 4) - 13.6, 6.8)
    near("fm4 option 2", 496 * 0.5 / 2.5, 99)
    near("fm4 option 3", 496 * 0.5 / 2.0, 124)
    near("fm5 option 2", 2 * sp.pi * 2e-10 / 1e-17, 1.3e8, tolerance=0.05)
    near("fm6 option 2", sp.sqrt(2 * 940 * 1.0), 43)
    near("fm6 option 3", sp.sqrt(2 * 940 * 0.05), 10, tolerance=0.05)

    a, x = positive("a x")
    same("mq1 option 1", sp.integrate(a * x, (x, 0, a)), a**3 / 2)
    same("mq1 option 3", (a * x - x**2).subs(x, a / 2) * a, a**3 / 4)
    for level, spread in ((0, 1), (1, 3), (3, 7), (4, 9)):
        down = ladder(7)
        same(f"mq4 level {level}", ((down + down.T) ** 2)[level, level], spread)
    same("mq8 option 1", sp.pi / R(9, 2), 2 * sp.pi / 9)
    same("mq8 option 4", sp.pi / (R(9, 2) - R(3, 2)), sp.pi / 3)

    near("fe3 straight line", 100e-6 * 600, 0.06)
    near("fe3 steps", sp.sqrt(6000), 77)


mechanics()
electromagnetism()
thermal()
modern()
quantum()
wrong_options()
