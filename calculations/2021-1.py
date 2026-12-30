"""Recalculates the 2021-1 solutions. em5, em6, fm5, mq8 and te1 are arguments, not results to compute."""

import sympy as sp
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def mechanics():
    a, b, c, g, m, big, r, t, mu, spin = positive("a b c g m M R t mu omega0")

    for name, shape, stated in (("mc1a", R(2, 5), R(2, 7)), ("mc1b", R(2, 3), R(2, 5))):
        turning = spin - mu * m * g * r / (shape * m * r**2) * t
        rolling = sp.solve(mu * g * t - turning * r, t)[0]
        same(name, rolling, stated * spin * r / (mu * g))

    slope, first, second = positive("s m1 m2")
    held = second * g + first * g * slope
    same("mc3a", held.subs({first: m, second: m}), (1 + slope) * m * g)
    same("mc3b", held.subs({first: m, second: 2 * m}), (2 + slope) * m * g)

    tension, fast = sp.symbols("T am")
    pulleys = sp.solve([2 * tension - big * fast / 2, m * g - tension - m * fast], [tension, fast])
    same("mc4a", pulleys[fast], m * g / (m + big / 4))
    same("mc4b", pulleys[fast] / 2, m * g / (2 * m + big / 2))

    x, y = positive("x y")
    diagonal = lambda along, up: sp.integrate((along + up).subs(y, x), (x, 0, c))
    same("mc5a", diagonal(a * x**2 + b * y**2, a * x * y), (2 * a + b) * c**3 / 3)
    same("mc5b", diagonal(a * x**2 + 2 * b * y**2, b * x * y), (a / 3 + b) * c**3)

    angle, free = sp.symbols("phi beta")
    curl = lambda radial, turning: sp.simplify((r * turning).diff(r) - radial.diff(angle))
    first_curl = curl(a * r**2 * sp.cos(angle), free * r**2 * sp.sin(angle))
    second_curl = curl(free * r**2 * sp.sin(angle), 2 * a * r**2 * sp.cos(angle))
    same("mc6a", sp.solve(first_curl, free)[0], -a / 3)
    same("mc6b", sp.solve(second_curl, free)[0], 6 * a)

    decay, amplitude = positive("gamma A")
    path = lambda start, speed: start + sp.integrate(
        speed + sp.integrate(amplitude * sp.exp(-decay * x), (x, 0, y)), (y, 0, t)
    )
    scale = amplitude / decay**2
    same("mc7a", path(0, 2 * amplitude / decay), scale * (3 * decay * t - 1 + sp.exp(-decay * t)))
    same("mc7b", path(2 * scale, 0), scale * (1 + decay * t + sp.exp(-decay * t)))

    turn = sp.Function("phi")(t)
    helix = {"mc8a": (sp.cos, -b * r * sp.sin(turn)), "mc8b": (sp.sin, b * r * sp.cos(turn))}
    for name, (coordinate, force) in helix.items():
        place = [r * sp.cos(turn), r * sp.sin(turn), a * turn]
        kinetic = m / 2 * sum(part.diff(t) ** 2 for part in place)
        lagrangian = sp.simplify(kinetic) - b * r * coordinate(turn)
        motion = lagrangian.diff(turn.diff(t)).diff(t) - lagrangian.diff(turn)
        same(name, motion, m * (r**2 + a**2) * turn.diff(t, 2) + force)


def electromagnetism():
    a, b, c, d, e, g, k, m, q, r, t, v, x, z = positive("a b c d e g k m q r t v x z")
    charge, density, epsilon, mu, length, field = positive("Q lambda epsilon0 mu0 L B")

    part = sp.symbols("part")
    same("em1", sp.solve((part * (charge - part)).diff(part), part)[0], charge / 2)

    ring = charge * z / (4 * sp.pi * epsilon * (z**2 + r**2) ** R(3, 2))
    stiffness = e * ring.diff(z).subs(z, 0)
    same("em2b", stiffness / m, e * charge / (4 * sp.pi * epsilon * m * r**3))
    same("em2a", (stiffness / m).subs(charge, 2 * sp.pi * r * density), density * e / (2 * epsilon * m * r**2))

    radial = charge / (2 * sp.pi * epsilon * length * x)
    stored = sp.integrate(epsilon / 2 * radial**2 * 2 * sp.pi * x * length, x)
    energy = lambda outer: stored.subs(x, outer) - stored.subs(x, a)
    same("em3b", sp.expand_log(energy(b)), charge**2 / (4 * sp.pi * epsilon * length) * (sp.log(b) - sp.log(a)))
    same("em3a", sp.expand_log(energy(sp.sqrt(a * b)) / energy(b)), R(1, 2))

    wire = mu / (2 * sp.pi) * (1 / x + 1 / (d - x))
    flux = sp.integrate(wire.subs({d: 20, mu: 1}), (x, 1, 19))
    near("em4b", abs(sp.N(flux)), sp.log(19) / sp.pi, tolerance=1e-9)
    outside = sp.log(x) - sp.log(d - x)
    same("em4a slope", outside.diff(x), 1 / x + 1 / (d - x))
    same("em4a", outside.subs(x, d - a) - outside.subs(x, a), 2 * (sp.log(d - a) - sp.log(a)))

    tilt = positive("theta")
    current = field * d * v * sp.cos(tilt) / r
    along = current * d * field * sp.cos(tilt)
    same("em7a", along, field**2 * d**2 * v * sp.cos(tilt) ** 2 / r)
    terminal = sp.solve(m * g * sp.sin(tilt) - along, v)[0]
    same("em7b", terminal, m * g * r * sp.sin(tilt) / (field * d * sp.cos(tilt)) ** 2)

    wave = field * sp.cos(k * (x - c * t))
    magnetic = sp.Matrix([0, 0, wave])
    electric = sp.Matrix([0, c * wave, 0])
    same("em8 Faraday", electric[1].diff(x), -magnetic[2].diff(t))
    poynting = electric.cross(magnetic) / mu
    same("em8a", poynting[0], c / mu * wave**2)
    period = 2 * sp.pi / (k * c)
    same("em8b", sp.integrate(poynting[0].subs(x, 0), (t, 0, period)) / period, c * field**2 / (2 * mu))


def thermal():
    volume = 1.38e-23 * 300 / 1.0e5
    near("te2 volume in um3", volume * 1e18, 4.1e-8, tolerance=0.02)
    near("te2 distance in nm", volume ** (1 / 3) * 1e9, 3.5, tolerance=0.02)

    for name, growth, work, energy in (("te3a", 4, 3, 6), ("te3b", 8, 7, 12)):
        same(f"{name} work", growth - 1, work)
        same(f"{name} energy", R(3, 2) * (2 * growth - growth), energy)
    same("te3 entropy", R(3, 2) * sp.log(2), 3 * sp.log(2) / 2)

    outdoor, power, loss = positive("T0 P alpha")
    inside = sp.symbols("T")
    root = sp.sqrt(1 + 4 * loss * outdoor / power)
    heated = outdoor + power / (2 * loss) * (1 + root)
    cooled = outdoor + power / (2 * loss) * (1 - root)
    pump = loss * (inside - outdoor) ** 2 - power * inside
    same("te4a", sp.expand(pump.subs(inside, heated)), 0)
    same("te4b", sp.expand(pump.subs(inside, cooled)), 0)

    first, second, beta = positive("e1 e2 beta")
    for name, weight in (("te5a", 1), ("te5b", 3)):
        low, high = 2 * sp.exp(-beta * first), weight * sp.exp(-beta * second)
        total = 1 + low + high
        same(name, -sp.log(total).diff(beta), (first * low + second * high) / total)

    same("te6a", R(10**5, 400), 250)
    same("te6b", R(9 * 10**4, 300), 300)

    x = sp.symbols("x", real=True)
    stiffness, weight = positive("a w")
    gauss = sp.exp(-beta * stiffness * x**2 / 2)
    mean = lambda value: sp.integrate(value * gauss, (x, -sp.oo, sp.oo)) / sp.integrate(gauss, (x, -sp.oo, sp.oo))
    place = x + weight / stiffness
    same("te7 mean", mean(place), weight / stiffness)
    same("te7a", mean(x**2), 1 / (stiffness * beta))
    same("te7b", mean(sp.expand(place**2)), (stiffness + beta * weight**2) / (beta * stiffness**2))

    for atoms in (2, 4, 10):
        half = sp.factorial(atoms // 2)
        apart = (R(1, 2) ** (atoms // 2) / half) ** 2
        together = 1 / sp.factorial(atoms)
        ratio = sp.factorial(atoms) / (2**atoms * half**2)
        same(f"te8a N={atoms}", apart / together, ratio)
        same(f"te8b N={atoms}", -sp.log(together / apart), -sp.log(1 / ratio))


def modern():
    charge, mass, speed, radius, hbar = positive("q m v r hbar")
    moment = charge * speed / (2 * sp.pi * radius) * sp.pi * radius**2
    orbit = lambda level: moment.subs(speed, level * hbar / (mass * radius))
    same("fm1a", orbit(3), 3 * charge * hbar / (2 * mass))
    same("fm1b", orbit(2), charge * hbar / mass)

    kinetic = lambda rest, wavelength: 1240**2 / (2 * rest * wavelength**2)
    diffracted = 0.40 * (1 + 0.5)
    near("fm2a", kinetic(940e6, diffracted), 2.3e-3, tolerance=0.02)
    near("fm2b", kinetic(500e3, diffracted), 4.3, tolerance=0.02)
    near("fm2a, wavelength d", kinetic(940e6, 0.40), 5.1e-3, tolerance=0.02)
    near("fm2a, d sin", kinetic(940e6, 0.40 * 0.866), 6.8e-3, tolerance=0.02)
    near("fm2b, wavelength d", kinetic(500e3, 0.40), 9.6, tolerance=0.02)
    near("fm2b, d sin", kinetic(500e3, 0.40 * 0.866), 12.8, tolerance=0.02)

    near("fm3a", 12.4 - 6.2, 6.2)
    near("fm3a second point", 24.8 - 18.6, 6.2)
    near("fm3b", 12.4 - 8.9, 3.5)
    near("fm3b axis cut", 3.5 / 12.4, 0.28, tolerance=0.02)

    second = 1.24 / 0.120
    near("fm4 second photon", second, 10.3)
    near("fm4a", 1.24 / (41.3 - second), 0.040)
    near("fm4b", (41.3 - second) / second, 3)

    for name, ratio, stated in (("fm6a", R(4, 3), R(4, 5)), ("fm6b", R(7, 24), R(7, 25))):
        beta = positive("beta")
        same(name, sp.solve(beta**2 - ratio**2 * (1 - beta**2), beta)[0], stated)

    for name, kelvin, stated in (("fm7a", 309, 2.1e-20), ("fm7b", 3, 2.1e-22)):
        near(name, 6.63e-34 * 3.0e8 / (2.9e-3 / kelvin), stated, tolerance=0.03)

    moving = lambda speed: 9.1e-31 * speed**2 / 2 / 1.6e-19
    near("fm8a energy", moving(1.4e6), 5.6)
    near("fm8a", 1240 / (4.5 + moving(1.4e6)), 123)
    near("fm8b energy", moving(1.4e5), 0.056)
    near("fm8b", (4.5 + moving(1.4e5)) / 4.14e-15, 1.1e15, tolerance=0.02)


def quantum():
    x = sp.symbols("x", real=True)
    k, hbar, m, a, length = positive("k hbar m a L")

    packet = sp.exp(-(x**2) / 2) / sp.pi ** R(1, 4)
    shifted = sp.exp(sp.I * k * x) * packet
    momentum = lambda wave: sp.integrate(
        sp.simplify(sp.conjugate(wave) * -sp.I * hbar * wave.diff(x)), (x, -sp.oo, sp.oo)
    )
    same("mq1", momentum(shifted) - momentum(packet), hbar * k)

    bound = 1 / sp.cosh(a * x)
    well = -(hbar**2) * a**2 / m / sp.cosh(a * x) ** 2
    energy = (-(hbar**2) / (2 * m) * bound.diff(x, 2) + well * bound) / bound
    same("mq2 ground level", sp.simplify(energy.rewrite(sp.exp)), -(hbar**2) * a**2 / (2 * m))

    shift, coupling, t = positive("Delta lambda t")
    hamiltonian = sp.Matrix([[shift, -coupling], [-coupling, shift]])
    lowest = sp.Matrix([1, 1]) / sp.sqrt(2)
    highest = sp.Matrix([1, -1]) / sp.sqrt(2)
    same("mq4 lower level", (hamiltonian * lowest)[0] / lowest[0], shift - coupling)
    same("mq4 upper level", (hamiltonian * highest)[0] / highest[0], shift + coupling)
    same("mq4a", lowest[0] ** 2, R(1, 2))
    same("mq4b", highest[1] ** 2, R(1, 2))

    chances = {(1, 0): R(1, 11), (2, 1): R(9, 11), (3, 2): R(1, 11)}
    same("mq5a", sum(chance / n**2 for (n, _), chance in chances.items()), R(11, 36))
    same("mq5b", sum(chance * l * (l + 1) for (_, l), chance in chances.items()), R(24, 11))

    second, fourth = (sp.sin(n * sp.pi * x / length) for n in (2, 4))
    same("mq6a", sp.integrate(second * fourth.diff(x), (x, 0, length)), 0)
    for wave, stated in ((second, 2), (fourth, 4)):
        same(f"mq6b p={stated}", sp.sqrt(sp.simplify(-wave.diff(x, 2) / wave)), stated * sp.pi / length)

    repeated = sp.Matrix([[0, 2, 0], [2, 0, 0], [0, 0, 2]]).eigenvals()
    same("mq7a", repeated[sp.Integer(2)], 2)
    distinct = sp.Matrix([[1, 0, 0], [0, 0, -2 * sp.I], [0, 2 * sp.I, 0]]).eigenvals()
    same("mq7b", len(distinct), 3)


def wrong_options():
    """The mistakes behind the wrong options, where they give a number or a formula."""
    for name, shape, left in (("mc1a", R(2, 5), R(1, 2)), ("mc1b", R(2, 3), R(7, 10))):
        same(f"{name} spin at 1/5", 1 - R(1, 5) / shape, left)

    t = positive("t")
    fall = sp.exp(-t)
    starts = {
        "2": (R(2, 5) * (4 * t + 1 - fall), -R(2, 5)),
        "3": (R(2, 3) * (t + 2 - 2 * fall), -R(4, 3)),
        "4": (R(2, 3) * (5 * t - 2 + 2 * fall), R(4, 3)),
        "5": (R(1, 2) * (t + 3 - 3 * fall), -R(3, 2)),
    }
    for option, (path, push) in starts.items():
        same(f"mc7a option {option} speed", path.diff(t).subs(t, 0), 2)
        same(f"mc7a option {option} acceleration", path.diff(t, 2).subs(t, 0), push)

    product = lambda part: part * (1 - part)
    same("em1 a quarter", product(R(1, 4)), R(3, 16))
    near("em1 ln 2", product(sp.log(2)), 0.21, tolerance=0.02)
    near("em1 half ln 2", product(sp.log(2) / 2), 0.23, tolerance=0.02)

    molecule = 1.38e-23 * 300 / 1.0e5 * 1e27
    near("te2 volume in nm3", molecule, 42, tolerance=0.02)
    for name, stated, kelvin in (("te6a", 50, 2000), ("te6a", 100, 1000)):
        same(f"{name} option {stated}", R(10**5, stated), kelvin)
    for stated, kelvin in ((200, 450), (900, 100), (10, 9000)):
        same(f"te6b option {stated}", R(9 * 10**4, stated), kelvin)

    outdoor, power, loss = positive("T0 P alpha")
    doubled = sp.sqrt(1 + 2 * loss * outdoor / power)
    same("te4b option 2 with much power", sp.limit(outdoor + power / loss * (1 - doubled), power, sp.oo), 0)

    near("fm2b option 4", 1240**2 / (2 * 500e3 * (2 * 0.40 * 0.866) ** 2), 3.2, tolerance=0.02)
    near("fm3a option 2", 1.24 / 0.024, 51.7)
    near("fm4a option 4", 1.24 / 0.300, 4.1, tolerance=0.02)
    near("fm4a halves", 1.24 / 0.060, 20.7)
    for name, speeds in (
        ("fm6a", {0.5: 6.9, 0.6: 5.3, 0.7: 4.1, 0.9: 1.9}),
        ("fm6b", {0.4: 16, 0.5: 12, 0.6: 9.3, 0.7: 7.1}),
    ):
        distance = 4 if name == "fm6a" else 7
        for speed, years in speeds.items():
            near(f"{name} at {speed}c", distance * sp.sqrt(1 - speed**2) / speed, years, tolerance=0.02)
    near("fm8a at 1 nm", 1240 / 1, 1240)
    near("fm8a at 10 um", 1240 / 1e4, 0.12, tolerance=0.04)
    near("fm8b at 1e17 Hz", 4.14e-15 * 1e17, 414)

    signed = {(1, 0): 1, (2, 1): -9, (3, 2): 1}
    same("mq5a option 2", R(sum(signed.values()), 11), -R(7, 11))
    same("mq5a option 4", sum(R(sign, 11 * n**2) for (n, _), sign in signed.items()), -R(41, 396))
    same("mq5b option 2", sum(R(sign * l * (l + 1), 11) for (_, l), sign in signed.items()), -R(12, 11))


mechanics()
electromagnetism()
thermal()
modern()
quantum()
wrong_options()
