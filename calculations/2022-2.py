"""Recalculates the 2022-2 solutions."""

import sympy as sp
from canonical import average, mean_energy
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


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


for area in (mechanics, thermal):
    area()
