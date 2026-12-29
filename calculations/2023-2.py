"""Recalculates the 2023-2 solutions."""

import sympy as sp
from canonical import average, mean_energy
from check import near, same
from states import probability, spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    Q, share, A, B, eps, mu, w, I, a, b, t, tau = positive("Q share A B eps mu w I a b t tau")
    r, E0, J, d = positive("r E0 J d")

    potential = share / (4 * sp.pi * eps * A)
    other = (Q - share) / (4 * sp.pi * eps * B)
    common = potential.subs(share, sp.solve(potential - other, share)[0])
    same("em1a", common, Q / (4 * sp.pi * eps * (A + B)))
    same("em1b", common.subs(A, 2 * B), Q / (4 * sp.pi * eps * 3 * B))

    flux = mu * I / (2 * b) * sp.pi * a**2 * sp.cos(w * t)
    same("em2", -sp.diff(flux, t), mu * w * I * sp.pi * a**2 * sp.sin(w * t) / (2 * b))

    for version, part in (("a", 4), ("b", 3)):
        moment = sp.solve(sp.exp(-2 * t / tau) - R(1, part), t)[0]
        same(f"em3{version}", sp.expand_log(moment, force=True), sp.expand_log(sp.log(part) / 2 * tau))

    for version, moment, left in (
        ("a", sp.log(2) / 4, 0.71),
        ("a", 4, 0.0003),
        ("a", 2, 0.02),
        ("a", R(1, 4), 0.61),
        ("b", sp.log(2) / 3, 0.63),
        ("b", 3, 0.0025),
        ("b", 2, 0.02),
        ("b", R(1, 3), 0.51),
    ):
        near(f"em3{version} energy left at {moment}", sp.exp(-2 * moment), left, tolerance=0.13)

    for version, field, stated in (("a", (t / tau) ** 2, t / tau**2), ("b", t / tau, 1 / (2 * tau))):
        around = mu * eps * sp.pi * r**2 * sp.diff(E0 * field, t) / (2 * sp.pi * r)
        same(f"em4{version}", around, r * mu * eps * E0 * stated)

    near("em7a", 0.60 * 0.20 * 8.0, 0.96)
    near("em7b", 0.70 * 0.10 * 9.0, 0.63)

    # Two full cylinders with opposite currents and axes at x = -d/2 and x = d/2.
    X, Y = sp.symbols("X Y", real=True)
    along = sp.Matrix([0, 0, mu * J / 2])
    total = along.cross(sp.Matrix([X + d / 2, Y, 0])) - along.cross(sp.Matrix([X - d / 2, Y, 0]))
    for found, stated in zip(total, (0, mu * J * d / 2, 0)):
        same("em8", found, stated)


def thermal():
    beta, gap, mass, w, h, moment, field, D = positive("beta gap mass w h moment field D")
    volts, ohms, m, c, rise, time = positive("volts ohms m c rise time")
    eta, power, alpha, inside, outside = positive("eta power alpha inside outside")

    source = sp.sqrt(ohms * m * c * rise / time)
    same("te1a", source**2 / ohms * time, m * c * rise)
    same("te1b", sp.solve(volts**2 / ohms * time - m * c * rise, c)[0], volts**2 * time / (m * ohms * rise))
    same("te2a", sp.solve(eta * power - alpha * (inside - outside), inside)[0], outside + eta * power / alpha)
    same("te2b", sp.solve(eta * power - alpha * (inside - outside), eta)[0], alpha * (inside - outside) / power)

    # The exam rounds ln(373/273) to 3/10 and 100/373 to 1/4.
    near("te3 logarithm", sp.log(R(373, 273)), 0.3, tolerance=0.05)
    near("te3 quotient", R(100, 373), 0.25, tolerance=0.08)
    for version, heat, water, bath, total in (("a", 4000, 1200, -1000, 200), ("b", 8000, 2400, -2000, 400)):
        same(f"te3{version} water", heat * R(3, 10), water)
        same(f"te3{version} reservoir", -heat * R(1, 4), bath)
        same(f"te3{version}", sp.Integer(water + bath), total)

    V, V0, V1, T0 = positive("V V0 V1 T0")
    for version, degrees, x in (("a", 3, -R(2, 3)), ("b", 5, -R(2, 5))):
        temperature = T0 * (V / V0) ** x
        work = sp.integrate(temperature / V, (V, V0, V1))
        growth = (V1 / V0) ** x - 1
        same(f"te4{version} work", work, T0 / x * growth)
        same(f"te4{version} heat", work + R(degrees, 2) * T0 * growth, 0)

    # The heat is proportional to degrees/2 + 1/x, and these options leave it different from zero.
    for version, degrees, x, stated in (
        ("a", 3, -1, R(1, 2)),
        ("a", 3, -R(1, 3), -R(3, 2)),
        ("b", 5, -1, R(3, 2)),
        ("b", 5, -R(2, 9), -2),
    ):
        work = sp.integrate((V / V0) ** x / V, (V, V0, V1))
        growth = (V1 / V0) ** x - 1
        same(f"te4{version} heat with x = {x}", work + R(degrees, 2) * growth, stated * growth)

    D_pair = positive("D_pair")
    pair = [D_pair, gap, gap, 2 * gap + D_pair]
    total = sp.exp(-beta * D_pair) + 2 * sp.exp(-beta * gap) + sp.exp(-beta * (2 * gap + D_pair))
    same("fe1a", average([(level, int(place == 3)) for place, level in enumerate(pair)], beta), sp.exp(-beta * pair[3]) / total)
    same("fe1b", average([(level, int(place == 0)) for place, level in enumerate(pair)], beta), sp.exp(-beta * pair[0]) / total)

    ladder = 1 / (1 - sp.exp(-2 * beta * gap))
    grown = sp.exp(2 * beta * gap)
    same("fe2a", mean_energy(sp.exp(-beta * gap) * ladder, beta), gap * (grown + 1) / (grown - 1))
    same("fe2b", mean_energy(ladder, beta), 2 * gap / (grown - 1))
    every = 1 / (1 - sp.exp(-beta * gap))
    same("fe2b every integer", mean_energy(every, beta), gap / (sp.exp(beta * gap) - 1))

    p, q = sp.symbols("p q", real=True)
    kinetic = sp.integrate(sp.exp(-beta * p**2 / (2 * mass)), (p, -sp.oo, sp.oo))
    half = sp.integrate(sp.exp(-beta * mass * w**2 * q**2 / 2), (q, 0, sp.oo))
    step = sp.exp(-beta * gap)
    same("fe3a", kinetic * half * (1 + step) / h, sp.pi / (beta * h * w) * (1 + step))
    symmetric = sp.exp(beta * gap / 2) + sp.exp(-beta * gap / 2)
    same("fe3b", kinetic * half * symmetric / h, sp.pi / (beta * h * w) * symmetric)

    y = beta * moment * field
    spins = [3, 1, -1, -3]
    energy = {spin: D * spin**2 - moment * field * spin for spin in spins}
    outer, inner = sp.exp(-9 * beta * D), sp.exp(-beta * D)
    bottom = outer * sp.cosh(3 * y) + inner * sp.cosh(y)
    quadrupole = (9 * outer * sp.cosh(3 * y) + inner * sp.cosh(y)) / bottom
    magnet = moment * (3 * outer * sp.sinh(3 * y) + inner * sp.sinh(y)) / bottom
    same("fe4a", average([(energy[s], s**2) for s in spins], beta), quadrupole.rewrite(sp.exp))
    same("fe4b", average([(energy[s], moment * s) for s in spins], beta), magnet.rewrite(sp.exp))

    small = [(D * s**2 - moment * field * s, s**2) for s in (-1, 0, 1)]
    spin_one = 2 * sp.cosh(y) / (sp.exp(beta * D) + 2 * sp.cosh(y))
    same("fe4a spin 1", average(small, beta), spin_one.rewrite(sp.exp))


def mechanics():
    a, c, C, D, G, k, L, m, M, r, t, w, x = positive("a c C D G k L m M r t w x")

    speed = sp.sqrt(G * M / r)
    same("mc1 momentum", m * speed * r, sp.sqrt(G * M * m**2 * r))
    same("mc1a", m * speed**2 / 2 - G * M * m / r, -G * M * m / (2 * r))
    same("mc1b", m * speed**2 / 2, G * M * m / (2 * r))

    ionic = a * (C / (7 * r**7) - 1 / r)
    same("mc3a equilibrium", sp.diff(ionic, r).subs(r, C ** R(1, 6)), 0)
    same("mc3a", sp.diff(ionic, r, 2).subs(r, C ** R(1, 6)), 6 * a / sp.sqrt(C))
    noble = D / 12 * (a**12 / r**12 - 2 * a**6 / r**6)
    same("mc3b equilibrium", sp.diff(noble, r).subs(r, a), 0)
    same("mc3b", sp.diff(noble, r, 2).subs(r, a), 6 * D / a**2)

    for version, added, stated in (("a", R(1, 2), R(2, 3)), ("b", 2, R(1, 3))):
        same(f"mc4{version}", 1 / (1 + added), stated)
        same(f"mc4{version} energy", (1 + added) * stated**2, stated)

    path = x**2 / c
    slope = sp.diff(path, x)
    same("mc5a", sp.integrate(4 * x * path + 3 * path**2 * slope, (x, 0, c)), 2 * c**3)
    same("mc5b", sp.integrate(5 * path**2 + 4 * x**2 * slope, (x, 0, c)), 3 * c**3)

    # Two sides of the square: along x first and then up, or up first and then along y = c.
    for version, across, up, x_first, y_first in (
        ("a", lambda x, y: 4 * x * y, lambda x, y: 3 * y**2, None, 3),
        ("b", lambda x, y: 5 * y**2, lambda x, y: 4 * x**2, 4, 5),
    ):
        if x_first:
            along = sp.integrate(across(x, 0), (x, 0, c)) + sp.integrate(up(c, r), (r, 0, c))
            same(f"mc5{version} x first", along, x_first * c**3)
        upward = sp.integrate(up(0, r), (r, 0, c)) + sp.integrate(across(x, c), (x, 0, c))
        same(f"mc5{version} y first", upward, y_first * c**3)

    for version, speed, stated in (
        ("a", sp.sqrt(3) * k / x, -3 * m * k**2 / x**3),
        ("a", k / (sp.sqrt(3) * x), -m * k**2 / (3 * x**3)),
        ("b", k / (2 * x**2), -m * k**2 / (2 * x**5)),
        ("b", k / (2 * sp.sqrt(2) * x**2), -m * k**2 / (4 * x**5)),
    ):
        same(f"mc6{version} with {speed}", m * speed * sp.diff(speed, x), stated)

    for version, power, stated in (("a", 1, -m * k**2 / x**3), ("b", 2, -2 * m * k**2 / x**5)):
        velocity = k / x**power
        same(f"mc6{version}", m * velocity * sp.diff(velocity, x), stated)

    radius = sp.Function("radius")(t)
    place = [radius * sp.cos(w * t), radius * sp.sin(w * t)]
    kinetic = m / 2 * sum(sp.diff(coordinate, t) ** 2 for coordinate in place)
    same("mc7", kinetic, m / 2 * (sp.diff(radius, t) ** 2 + radius**2 * w**2))

    effective = L**2 / (2 * m * r**2) + k * r**3 / 3
    circular = sp.sqrt(m * k * a**5)
    same("mc8a", sp.diff(effective, r).subs({r: a, L: circular}), 0)
    same("mc8a stable", sp.diff(effective, r, 2).subs({r: a, L: circular}), 5 * k * a)


def modern():
    for version, wavenumber, stated in (("a", 300, 37), ("b", 200, 25)):
        near(f"fm1{version} in meV", 1240 * wavenumber * 1e-7 * 1000, stated)

    for version, wavenumber, as_wavelength, inverted in (("a", 300, 4.1, 240), ("b", 200, 6.2, 161)):
        near(f"fm1{version} as a wavelength", 1240 / wavenumber, as_wavelength, tolerance=0.02)
        near(f"fm1{version} multiplied", wavenumber * 8065 * 1e-4, inverted)

    M, d, h, neutron, deuteron, heat = positive("M d h neutron deuteron heat")
    same(
        "fm2a",
        (h / sp.sqrt(3 * neutron * heat)) / (h / sp.sqrt(3 * deuteron * heat)),
        sp.sqrt(deuteron / neutron),
    )

    for version, first, second, stated in (("a", 3, 4, R(7, 24)), ("b", 2, 3, R(5, 12))):
        arm = d * R(second, first + second)
        inertia = first * M * arm**2 + second * M * (d - arm) ** 2
        same(f"fm3{version}", h / (2 * sp.pi * inertia), stated * h / (sp.pi * M * d**2))

    for name, needed, option in (("fm3", R(1, 2), 1), ("fm3a", R(3, 7), R(7, 6)), ("fm3b", R(3, 10), R(5, 3))):
        same(f"{name} inertia for {option}", h / (2 * sp.pi * needed * M * d**2), option * h / (sp.pi * M * d**2))

    for version, beta, kilometres, minutes in (
        ("a", 0.8, 8.5e8, 60),
        ("a", 0.8, 1.0e9, 69),
        ("a", 0.8, 9.2e8, 64),
        ("b", 0.6, 8.4e8, 80),
        ("b", 1.0, 1.8e9, 100),
        ("b", 0.6, 9.7e8, 90),
    ):
        near(f"fm5{version} trip of {kilometres} km", kilometres / (beta * 300_000 * 60), minutes, tolerance=0.03)

    for version, beta, minutes, stated in (("a", R(4, 5), 60, 1.44e9), ("b", R(3, 5), 80, 1.08e9)):
        near(f"fm5{version} in km", beta * 300_000 * minutes * 60 / sp.sqrt(1 - beta**2), stated)

    for version, moving, kinetic, target, stated in (("a", 1, 2, 2, 17), ("b", 2, 1, 1, 11)):
        momentum_squared = (moving + kinetic) ** 2 - moving**2
        same(f"fm6{version}", (moving + kinetic + target) ** 2 - momentum_squared, stated)

    near("fm6a slow motion left", 2 * R(1, 3), 0.67)
    for version, energy, mass, momentum in (("a", 5, 4.67, 1.8), ("b", 4, 3.86, 1.0)):
        near(f"fm6{version} momentum for {mass}", sp.sqrt(energy**2 - mass**2), momentum, tolerance=0.06)

    for decay, stated in ((sp.log(2), 4.4), (sp.exp(-3), 0.3), (sp.exp(-2), 0.9)):
        near(f"fm7a with {decay}", 1e20 / 3.15e7 * 10 * 6.63e-34 * 3.0e8 / 1e-12 * decay, stated, tolerance=0.06)
    for picometres, watts in ((0.56, 2.5), (0.23, 6), (1.1, 1.3), (1.5, 0.9)):
        near(f"fm7b with {picometres} pm", 2.0 * 0.70 / picometres, watts, tolerance=0.05)

    for observed_peak, kelvin in ((700, 4.1e3), (400, 7.2e3), (970, 3.0e3), (600, 4.8e3), (470, 6.2e3)):
        near(f"fm8 peak at {observed_peak} nm", 2.9e-3 / (observed_peak * 1e-9), kelvin, tolerance=0.02)

    planck_light, year = 6.63e-34 * 3.0e8, 3.15e7
    near("fm7a in W", 1e20 / year * sp.exp(-1) * 10 * planck_light / 1e-12, 2.3, tolerance=0.02)
    near("fm7b in pm", 6 * 2e20 / (2 * year) * sp.exp(-1) * planck_light / 2.0 * 1e12, 0.70)

    for version, observed, stretch, stated in (("a", 700e-9, 2, 8.3e3), ("b", 600e-9, 1.5, 7.2e3)):
        near(f"fm8{version}", 2.9e-3 * stretch / observed, stated)


def quantum():
    peak, end, width = positive("peak end L")
    position = sp.symbols("x", real=True)

    rising, falling = position / peak, (end - position) / (end - peak)
    area = sp.integrate(rising, (position, 0, peak)) + sp.integrate(falling, (position, peak, end))
    moment = sp.integrate(position * rising, (position, 0, peak)) + sp.integrate(
        position * falling, (position, peak, end)
    )
    same("mq1", moment / area, (peak + end) / 3)

    for version, waves, stated, product in (
        ("a", 1, R(1, 12) - 1 / (2 * sp.pi**2), 0.57),
        ("b", 3, R(1, 12) - 1 / (18 * sp.pi**2), 2.6),
    ):
        wave = sp.sqrt(2 / width) * sp.cos(waves * sp.pi * position / width)
        inside = (position, -width / 2, width / 2)
        square = sp.integrate(position**2 * wave**2, inside)
        momentum = -sp.integrate(wave * sp.diff(wave, position, 2), inside)
        same(f"mq2{version} position", square, stated * width**2)
        same(f"mq2{version} momentum", momentum, (waves * sp.pi / width) ** 2)
        near(f"mq2{version} product", sp.sqrt(sp.simplify(square * momentum)), product, tolerance=0.02)

    for version, weights, stated in (("a", (5, 3, 2), R(12, 10)), ("b", (3, 2, 5), R(17, 10))):
        same(f"mq4{version}", sum(R(weight, 10) * (n + R(1, 2)) for n, weight in enumerate(weights)), stated)

    for version, weights, stated in (
        ("a", (0.5, 0.3, 0.2**2), 0.80),
        ("a", (0.5, 0.3, 0.04**2), 0.70),
        ("b", (0.3, 0.2, 0.5**2), 1.1),
        ("b", (0.3, 0.2, 0.25**2), 0.61),
    ):
        wrong_energy = sum(weight * (n + 0.5) for n, weight in enumerate(weights))
        near(f"mq4{version} with {weights[2]}", wrong_energy, stated, tolerance=0.03)

    coupling = sum((sp.kronecker_product(part, part) for part in spin(R(1, 2))), sp.zeros(4))
    same("mq7 lowest", min(coupling.eigenvals()), -R(3, 4))
    same("mq7 highest", max(coupling.eigenvals()), R(1, 4))

    root = sp.sqrt(2)
    observable = sp.diag(1, 0, -1)
    for version, state, stated in (
        ("a", sp.Matrix([R(1, 2), R(1, 2), 1 / root]), R(1, 3)),
        ("b", sp.Matrix([1 / root, R(1, 2), R(1, 2)]), R(2, 3)),
    ):
        after = observable**2 * state
        same(f"mq8{version}", probability(observable, 1, after), stated)
        same(f"mq8{version} zero", probability(observable, 0, after), 0)


for area in (mechanics, electromagnetism, thermal, modern, quantum):
    area()
