"""Recalculates the 2022-2 solutions."""

import sympy as sp
from canonical import average, mean_energy
from check import near, same, same_matrix
from states import lowering, mean, probability, spin

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


def electromagnetism():
    q, tau, t, eps, mu, I, line, a, thick, r, x, ohms = positive("q tau t eps mu I line a thick r x ohms")

    same("em1a", q / eps / 2, q / (2 * eps))
    same("em1b", q / eps / 8, q / (8 * eps))

    for version, rate in (("a", 2), ("b", 1)):
        charge = q * (1 - sp.exp(-rate * t / tau))
        same(f"em2{version}", sp.diff(charge, t), rate * q / tau * sp.exp(-rate * t / tau))

    speed = positive("speed")
    push = line / (2 * sp.pi * eps * r) - speed * mu * I / (2 * sp.pi * r)
    same("em3a", sp.solve(push, speed)[0], line / (eps * mu * I))
    same("em3b", sp.solve(push, I)[0], line / (eps * mu * speed))

    b = a + thick
    density = I / (sp.pi * (b**2 - a**2))
    inside = mu * sp.integrate(density * 2 * sp.pi * x, (x, a, r)) / (2 * sp.pi * r)
    same("em4a", inside, mu * I / (2 * sp.pi * r) * (r**2 - a**2) / (b**2 - a**2))
    middle = mu * I / (4 * sp.pi) * ((a + b) ** 2 - 4 * a**2) / ((a + b) ** 2 * (b - a))
    same("em4b", inside.subs(r, (a + b) / 2), middle)

    decay = 4 * sp.pi * eps * ohms * a
    charge = q * sp.exp(-t / decay)
    same("em5 equation", ohms * sp.diff(charge, t), -charge / (4 * sp.pi * eps * a))
    same("em5a", -sp.diff(charge, t), q / decay * sp.exp(-t / decay))

    # Voltages of the second component read on the graph, in mV.
    resistor = R(500, 6) * 3
    for read, total in ((50, 300), (250, 500), (425, 675)):
        same("em6a", resistor + read, total)

    alpha, theta = sp.symbols("alpha theta", real=True)
    passed = sp.cos(alpha) ** 2 * sp.cos(theta - alpha) ** 2 / 2
    same("em7", passed, (sp.cos(theta) + sp.cos(2 * alpha - theta)) ** 2 / 8)
    same("em7 at half", sp.diff(passed, alpha).subs(alpha, theta / 2), 0)


def thermal():
    n, gas, V, T, beta, J, k, h, moment = positive("n gas V T beta J k h moment")
    energy = positive("energy")

    same("te1a", R(40, 20), 2)
    same("te1b", R(20, 4), 5)

    for version, growth, stated in (("a", 2, sp.log(2)), ("b", 4, 2 * sp.log(2))):
        volume = positive("volume")
        entropy = sp.integrate(n * gas / volume, (volume, V, growth * V))
        same(f"te2{version}", sp.expand_log(entropy), n * gas * stated)

    near("te3a", 50 * 1 / (10e-4 * (500 - 300)), 250)
    near("te3b", 50 * 2 / (20e-4 * (700 - 300)), 125)

    for version, hot, engine, fridge in (("a", 600, R(1, 2), 1), ("b", 500, R(2, 5), R(3, 2))):
        same(f"te4{version} engine", 1 - R(300, hot), engine)
        same(f"te4{version} refrigerator", R(300, hot - 300), fridge)

    for version, degeneracy in (("a", 2), ("b", 3)):
        same(f"fe1{version}", sp.limit(degeneracy * sp.exp(-energy / (k * T)), T, sp.oo), degeneracy)

    # x = beta J is large at low temperature: the full rotational sum must approach the stated law.
    x = sp.symbols("x", positive=True)
    rotor = sum((2 * level + 1) * sp.exp(-x * level * (level + 1)) for level in range(8))
    heat = x**2 * sp.diff(sp.log(rotor), x, 2)
    entropy = mean_energy(rotor, x) * x + sp.log(rotor)
    cold = 400
    near("fe2a", (heat / (12 * x**2 * sp.exp(-2 * x))).subs(x, cold).evalf(900), 1)
    near("fe2b", (entropy / (6 * x * sp.exp(-2 * x))).subs(x, cold).evalf(900), 1)

    ion = [(-moment * h * spin, moment * spin) for spin in (1, 0, -1)]
    y = beta * moment * h
    stated = 2 * moment * sp.sinh(y) / (1 + 2 * sp.cosh(y))
    same("fe3a", average(ion, beta), stated.rewrite(sp.exp))
    same("fe3b", sp.exp(2 * sp.log(sp.sqrt(2))), 2)

    a, b = positive("a b")
    p, q = sp.symbols("p q", real=True)
    momentum = sp.integrate(sp.exp(-beta * a * p**2), (p, -sp.oo, sp.oo))
    place = sp.integrate(sp.exp(-beta * b * q**2), (q, -sp.oo, sp.oo))
    same("fe4a", mean_energy(momentum * place, beta), 1 / beta)
    same("fe4b", sp.diff(mean_energy(momentum * place, beta).subs(beta, 1 / (k * T)), T), k)


def mechanics():
    a, g, k1, k2, m, v0, mu, w, x, t = positive("a g k1 k2 m v0 mu w x t")

    fall = sp.integrate(sp.sqrt(x / (1 - x)), (x, 0, 1)) / sp.sqrt(2)
    same("mc2a", fall / (2 * sp.pi), 1 / (4 * sp.sqrt(2)))
    same("mc2b", 2 * sp.pi / fall, 4 * sp.sqrt(2))

    for version, inertia, stated in (("a", R(2, 5), R(2, 7)), ("b", R(2, 3), R(2, 5))):
        rolling = sp.solve(v0 - mu * g * t - mu * g * t / inertia, t)[0]
        same(f"mc3{version}", rolling, stated * v0 / (mu * g))

    for version, power, stated in (("a", 2, R(2, 3)), ("b", 3, R(3, 4))):
        end = (k1 / k2) ** R(1, power)
        speed = sp.integrate(k1 - k2 * t**power, (t, 0, end)) / m
        same(f"mc4{version}", speed, stated * k1 / m * end)

    for version, power, stated in (("a", 3, 2 * w), ("b", 2, sp.sqrt(3) * w)):
        force = -m * w**2 * (x - a ** (power + 1) / x**power)
        same(f"mc6{version} equilibrium", force.subs(x, a), 0)
        same(f"mc6{version}", sp.sqrt(-sp.diff(force, x).subs(x, a) / m), stated)

    z = positive("z")
    same("mc7a", sp.diff(sp.sqrt(z / a), z) ** 2, 1 / (4 * a * z))
    same("mc7b", sp.diff((z / a) ** R(1, 3), z) ** 2, 1 / (9 * a**2 * (z / a) ** R(4, 3)))

    for version, radius, work in (("a", 0.8, 0.2), ("b", 1.2, 0.3)):
        lost = 0.02 * 0.2 * 10 * 2 * 3.1 * radius
        near(f"mc8{version} work", lost, work, 0.02)
        near(f"mc8{version}", 0.2 * 10**2 / 2 - lost, 10 - work)


def modern():
    n = positive("n")

    for version, volts, stated in (("a", 16, 0.31), ("b", 4, 0.61)):
        near(f"fm1{version} in nm", 1240 / sp.sqrt(2 * 511_000 * volts), stated, tolerance=0.02)

    for version, charge, neighbour, stated in (("a", 2, n - 1, 109), ("b", 3, n + 1, 245)):
        gap = R(136, 10) * charge**2 * sp.Abs(1 / n**2 - 1 / neighbour**2)
        near(f"fm2{version}", sp.limit(gap * n**3, n, sp.oo), stated)

    for version, beta, stated in (("a", R(3, 5), R(3, 4)), ("b", R(4, 5), R(4, 3))):
        front, back = R(1, 2) * (1 + beta), R(1, 2) * (1 - beta)
        same(f"fm3{version}", (front - back) / sp.sqrt(1 - beta**2), stated)

    for version, wavelength, stated in (("a", 100, 9.4), ("b", 200, 3.2)):
        near(f"fm4{version}", R(1240, wavelength) - 3, stated)

    beta = positive("beta")
    for version, stretch, stated in (("a", 3, R(4, 5)), ("b", 2, R(3, 5))):
        same(f"fm5{version}", sp.solve((1 + beta) - stretch**2 * (1 - beta), beta)[0], stated)

    for version, ship, stated in (("a", R(3, 5), 12), ("b", R(4, 5), 9)):
        same(f"fm6{version}", 15 * sp.sqrt(1 - ship**2), stated)

    for version, energy, stated in (("a", 62_000, 0.025), ("b", 31_000, 0.05)):
        near(f"fm8{version}", 1240 * (1 + R(1, 4)) / energy, stated)


def quantum():
    w, t = positive("w t")

    a = lowering(3)
    state = sp.Matrix([1, sp.exp(-sp.I * w * t), 0])
    same("mq2a", mean(a + a.H, state), sp.cos(w * t))
    same("mq2b", mean(-sp.I * (a - a.H), state), -sp.sin(w * t))

    energy = sp.Matrix([[3, 4, 0], [4, -3, 0], [0, 0, 10]]) / 5
    for version, level, chances in (("a", -1, (1, 4, 0)), ("b", 1, (4, 1, 0))):
        for position, chance in enumerate(chances):
            basis = sp.eye(3)[:, position]
            same(f"mq3{version}", probability(energy, level, basis), R(chance, 5))

    x, y, z = spin(R(1, 2))
    state = sp.Matrix([sp.exp(-sp.I * w * t / 2), sp.exp(sp.I * w * t / 2)])
    same("mq4a", mean(x, state), sp.cos(w * t) / 2)
    same("mq4b", mean(y, state), sp.sin(w * t) / 2)
    same("mq4 z", mean(z, state), 0)
    same_matrix("mq4a III", state.subs(t, t + 6 * sp.pi / w), -state)
    same_matrix("mq4b III", state.subs(t, t + 2 * sp.pi / w), -state)

    chi = sp.Matrix([1, -2 * sp.I])
    for version, psi, phi, trace, factor in (
        ("a", sp.Matrix([1, sp.I]), sp.Matrix([2, -sp.I]), 1, 4),
        ("b", sp.Matrix([2, sp.I]), sp.Matrix([1, sp.I]), 3, -1),
    ):
        operator = psi * phi.H
        same(f"mq5{version} II", operator.trace(), trace)
        same_matrix(f"mq5{version} III", operator * chi, factor * psi)

    root = sp.sqrt(3)
    observable = sp.Matrix([[1, 0, 0], [0, 1, root], [0, root, -1]])
    for version, state, value in (("a", sp.Matrix([0, -1, root]), -2), ("b", sp.Matrix([0, root, 1]), 2)):
        same_matrix(f"mq6{version}", observable * state, value * state)

    levels = (sp.Matrix([1, 0, root]) / 2, sp.Matrix([root, 0, -1]) / 2)
    for version, start, stated in (("a", 0, (-R(1, 2), root / 2)), ("b", 2, (-root / 2, -R(1, 2)))):
        for number, level in enumerate(levels, start=1):
            phase = sp.exp(-sp.I * 2 * number * sp.pi / 2)
            same(f"mq7{version}", level[start] * phase, stated[number - 1])

    for version, weights, stated in (("a", (R(1, 2), R(1, 4)), (R(2, 3), R(1, 3))), ("b", (R(3, 5), R(1, 5)), (R(3, 4), R(1, 4)))):
        for weight, after in zip(weights, stated):
            same(f"mq8{version}", weight / sum(weights), after)


def wrong_options():
    x, z, u = positive("x z u")

    orbital_time = 1 / (2 * sp.pi)
    same("mc2a circular speed", orbital_time * sp.integrate(sp.sqrt(u), (u, 0, 1)), 1 / (3 * sp.pi))
    near("mc2a constant pull", orbital_time * sp.sqrt(2), 0.23, 0.03)
    for version, inertia, sliding, spinning in (
        ("a", R(2, 5), R(6, 7), R(5, 14)),
        ("b", R(2, 3), R(4, 5), R(3, 10)),
    ):
        half_time = 1 / (1 + 1 / inertia) / 2
        same(f"mc3{version} half time, speed", 1 - half_time, sliding)
        same(f"mc3{version} half time, spin", half_time / inertia, spinning)

    angle, turn = sp.pi / 2, sp.pi / 4
    same("em7 crossed", (sp.cos(turn) * sp.cos(angle - turn)) ** 2 / 2, R(1, 8))

    for volts, stated in ((0.6, 1.6), (10_000, 0.012)):
        near(f"fm1 nm at {volts} V", 1240 / sp.sqrt(2 * 511_000 * volts), stated, 0.03)
    for wavelength, stated in ((6.2e-4, 2.0), (3.1e-4, 4.0)):
        near("fm1 pc in MeV", 1240 / wavelength / 1e6, stated)
    near("fm2a squared energy and charge", (13.6 * 2) ** 2, 740)
    near("fm2 squared energy, doubled", 2 * 13.6**2, 370)
    near("fm2b squared energy", 13.6**2, 185)
    for energy, stated in ((4.8, 160), (0.48, 360), (1.6, 270), (0.64, 340)):
        near(f"fm4 wavelength for {energy} eV", 1240 / (energy + 3), stated, 0.02)
    for beta, stated in ((0.125, 570), (0.33, 710), (0.6, 1000), (0.8, 1500)):
        near(f"fm5 wavelength at {beta}c", 500 * sp.sqrt((1 + beta) / (1 - beta)), stated)
    for wavelength, stated in ((0.05, 31.0), (0.0248, 62.5), (0.248, 6.25)):
        near(f"fm8 both photons, {wavelength} nm", 1.24 / wavelength * 1.25, stated)

    neon, argon = R(1, 20), R(1, 40)
    same("te1a total over neon", (neon + argon) / neon, R(3, 2))
    near("te1a neon over total", neon / (neon + argon), 0.67)
    near("te3a hot end", 50 * 1 / (1e-3 * 500), 100)
    near("te3b added temperatures", 50 * 2 / (2e-3 * (700 + 300)), 50)
    for guess, stated in ((500, 100), (750, 150), (150, 30)):
        near(f"te3a heat with {guess}", guess * 1e-3 * 200 / 1, stated)
    for guess, stated in ((250, 100), (375, 150), (75, 30)):
        near(f"te3b heat with {guess}", guess * 2e-3 * 400 / 2, stated)
    near("te4a efficiency in Celsius", 1 - 27 / 327, 0.92)
    near("te4a second option", 550 / (550 + 500), 0.52)
    near("te4b efficiency in Celsius", 1 - 27 / 227, 0.88)
    near("te4b third option", 700 / (700 + 500), 0.58)

    extra_state = 2 * sp.sinh(x) / (2 + 2 * sp.cosh(x))
    same("fe3a zero counted twice", extra_state, sp.sinh(x) / (1 + sp.cosh(x)))
    for value, stated in ((sp.log(2), 4), (sp.log(4), 16), (sp.log(sp.sqrt(8)), 8)):
        same("fe3b ratio", sp.exp(2 * value), stated)

    psi, phi = sp.Matrix([1, sp.I]), sp.Matrix([2, -sp.I])
    same("mq5a without conjugating", (psi * phi.T).trace(), 3)
    same("mq5a product without conjugating", (phi.T * sp.Matrix([1, -2 * sp.I]))[0], 0)


for area in (mechanics, electromagnetism, thermal, modern, quantum, wrong_options):
    area()
