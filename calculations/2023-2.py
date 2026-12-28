"""Recalculates the 2023-2 solutions."""

import sympy as sp
from canonical import average, mean_energy
from check import near, same

R = sp.Rational


def positive(names):
    return sp.symbols(names, positive=True)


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

    D_pair = positive("D_pair")
    pair = [D_pair, gap, gap, 2 * gap + D_pair]
    total = sp.exp(-beta * D_pair) + 2 * sp.exp(-beta * gap) + sp.exp(-beta * (2 * gap + D_pair))
    same("fe1a", average([(level, int(place == 3)) for place, level in enumerate(pair)], beta), sp.exp(-beta * pair[3]) / total)
    same("fe1b", average([(level, int(place == 0)) for place, level in enumerate(pair)], beta), sp.exp(-beta * pair[0]) / total)

    ladder = 1 / (1 - sp.exp(-2 * beta * gap))
    grown = sp.exp(2 * beta * gap)
    same("fe2a", mean_energy(sp.exp(-beta * gap) * ladder, beta), gap * (grown + 1) / (grown - 1))
    same("fe2b", mean_energy(ladder, beta), 2 * gap / (grown - 1))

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


thermal()
