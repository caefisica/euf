"""Recalculates the 2015-1 solutions."""
from math import pi, sqrt

import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)

LIGHT_SPEED, ELECTRON, CHARGE, PLANCK = 2.998e8, 9.109e-31, 1.602e-19, 6.626e-34
VACUUM_PERMITTIVITY, VACUUM_PERMEABILITY = 8.854e-12, 4e-7 * pi


def receding_loop():
    mu0, i, a, b, s, v, r = positive("mu0 i a b s v r")
    field = lambda distance: mu0 * i / (2 * sp.pi * distance)
    flux = mu0 * i * a / (2 * sp.pi) * sp.log((2 * s + b) / (2 * s - b))
    numbers = {mu0: 1, i: 1, a: 1, b: 1, s: 2}
    strips = sp.Integral((field(r) * a).subs(numbers), (r, sp.Rational(3, 2), sp.Rational(5, 2)))
    near("em1 (b)", strips.evalf(), flux.subs(numbers).evalf(), 1e-9)

    voltage = -v * flux.diff(s)
    same("em1 (c)", voltage, 2 * mu0 * i * a * b * v / (sp.pi * (4 * s**2 - b**2)))
    same("em1 (c) moving sides", voltage, a * v * (field(s - b / 2) - field(s + b / 2)))


def conducting_medium():
    omega, K, sigma, eps0, c, t, z = positive("omega K sigma epsilon0 c t z")
    q = sp.Symbol("q")
    wave = sp.exp(sp.I * (omega * t - q * z))
    equation = wave.diff(z, 2) - K * wave.diff(t, 2) / c**2 - sigma / (eps0 * c**2) * wave.diff(t)
    dielectric = K - sp.I * sigma / (eps0 * omega)
    same("em2 (a)", sp.expand(equation / wave), sp.expand(-(q**2) + omega**2 / c**2 * dielectric))

    index = sp.sqrt(sigma / (2 * eps0 * omega)) * (1 - sp.I)
    same("em2 (c)", sp.expand(index**2), -sp.I * sigma / (eps0 * omega))

    silver, microwave = 3e7, 2 * pi * 1e10
    near("em2 (d) product", VACUUM_PERMEABILITY * silver * microwave, 2.4e12, 0.02)
    near("em2 (d)", sqrt(2 / (VACUUM_PERMEABILITY * silver * microwave)), 0.9e-6, 0.03)
    exact = (microwave**2 / LIGHT_SPEED**2 * (1 - 1j * silver / (VACUUM_PERMITTIVITY * microwave))) ** 0.5
    near("em2 (d) without approximation", 1 / abs(exact.imag), 0.92e-6)
    near("em2 (d) low frequency", silver / (VACUUM_PERMITTIVITY * microwave), 5e7, 0.1)


def opposite_photons():
    c, u = positive("c u")
    same("fm1 (a)", (-c - u) / (1 + u * c / c**2), -c)
    near("fm1 (d)", sqrt(7**2 - 3**2), 6.3)
    near("fm1 (d) zero momentum", 2 * sqrt(5 * 2), 6.3)
    boost = sqrt(2 / 5)
    near("fm1 (d) equal energies", 5 * boost, 2 / boost, 1e-9)


def compton_backscatter():
    compton = PLANCK / (ELECTRON * LIGHT_SPEED)
    before = 1e-10
    after = before + 2 * compton
    near("fm2 (a) wavelength", after, 1.049e-10, 0.001)
    near("fm2 (a)", LIGHT_SPEED / after, 2.86e18, 0.002)

    momentum = compton * (1 / before + 1 / after)
    near("fm2 (c) momentum", momentum, 0.047)
    speed = momentum / sqrt(1 + momentum**2)
    near("fm2 (c)", speed * LIGHT_SPEED, 1.42e7, 0.002)
    near("fm2 (c) correction", momentum / speed - 1, 0.0011, 0.05)

    lost = PLANCK * LIGHT_SPEED * (1 / before - 1 / after)
    kinetic = ELECTRON * LIGHT_SPEED**2 * (sqrt(1 + momentum**2) - 1)
    near("fm2 (c) energy", kinetic, lost, 1e-4)
    near("fm2 (c) keV", lost / CHARGE / 1000, 0.57)


def gas_spring():
    p0, M, g, A, V, gamma, volume, x = positive("p0 M g A V gamma volume x")
    pressure = p0 + M * g / A
    adiabat = pressure * (V / volume) ** gamma
    same("te1 (b)", adiabat.diff(volume).subs(volume, V), -gamma * pressure / V)

    force = adiabat.subs(volume, V + A * x) * A - p0 * A - M * g
    same("te1 (a)", force.subs(x, 0), 0)
    stiffness = gamma * A * (p0 * A + M * g) / V
    same("te1 (c)", force.diff(x).subs(x, 0), -stiffness)
    same("te1 (d) light piston", (stiffness / M).subs(g, 0), A**2 * gamma * p0 / (M * V))


def well_with_barrier():
    r, k, a, b, m = positive("r k a b m")
    U = k * (r**2 - a**2) * sp.exp(-b * r**2)
    slope = 2 * k * r * sp.exp(-b * r**2) * (1 - b * (r**2 - a**2))
    same("mc1 (b) slope", U.diff(r), slope)

    top = sp.sqrt(a**2 + 1 / b)
    same("mc1 (b) maximum", slope.subs(r, top), 0)
    same("mc1 (b) height", U.subs(r, top), k / b * sp.exp(-(1 + a**2 * b)))
    same("mc1 (b) minimum", U.subs(r, 0), -k * a**2)
    same("mc1 (d)", U.diff(r, 2).subs(r, 0), 2 * k * (1 + a**2 * b))

    numbers = {k: 1, a: 1, b: 1, m: 1}
    momentum_squared = sp.lambdify(r, (m * r**3 * slope).subs(numbers))
    radii = [i * sqrt(2) / 400 for i in range(401)]
    values = [momentum_squared(radius) for radius in radii]
    peak = values.index(max(values))
    rising = all(x < y for x, y in zip(values[:peak], values[1 : peak + 1]))
    falling = all(x > y for x, y in zip(values[peak:-1], values[peak + 1 :]))
    same("mc1 (c) two circular orbits below the largest L", int(rising and falling and 0 < peak < 400), 1)

    effective = U + values[peak // 2] / (2 * r**2)
    inner = effective.subs(numbers).diff(r, 2).subs(r, radii[peak // 2]).evalf()
    outer_radius = radii[(peak + 400) // 2]
    outer_effective = U + momentum_squared(outer_radius) / (2 * r**2)
    outer = outer_effective.subs(numbers).diff(r, 2).subs(r, outer_radius).evalf()
    same("mc1 (c) the inner orbit is stable, the outer is not", int(bool(inner > 0 > outer)), 1)


def particle_on_sphere():
    m, t = positive("m t")
    r, theta, phi, a = (sp.Function(name)(t) for name in ("r", "theta", "phi", "a"))
    lagrangian = m / 2 * (r.diff(t) ** 2 + r**2 * theta.diff(t) ** 2 + r**2 * sp.sin(theta) ** 2 * phi.diff(t) ** 2)
    motion = lambda q: lagrangian.diff(q.diff(t)).diff(t) - lagrangian.diff(q)
    turning = theta.diff(t) ** 2 + sp.sin(theta) ** 2 * phi.diff(t) ** 2
    same("mc2 (b) radial", motion(r), m * r.diff(t, 2) - m * r * turning)

    fixed = sp.Symbol("a0", positive=True)
    on_sphere = motion(theta).subs(r, fixed).doit() / (m * fixed**2)
    same("mc2 (b) theta", on_sphere, theta.diff(t, 2) - sp.sin(theta) * sp.cos(theta) * phi.diff(t) ** 2)

    place = a * sp.Matrix([sp.sin(theta) * sp.cos(phi), sp.sin(theta) * sp.sin(phi), sp.cos(theta)])
    momentum = m * place.cross(place.diff(t))
    accelerations = {
        theta.diff(t, 2): sp.sin(theta) * sp.cos(theta) * phi.diff(t) ** 2 - 2 * a.diff(t) * theta.diff(t) / a,
        phi.diff(t, 2): -2 * a.diff(t) * phi.diff(t) / a - 2 * sp.cos(theta) / sp.sin(theta) * theta.diff(t) * phi.diff(t),
    }
    same_matrix("mc2 (d) momentum", momentum.diff(t).subs(accelerations).applyfunc(sp.simplify), sp.zeros(3, 1))
    same("mc2 (d) L_z", momentum[2], m * a**2 * sp.sin(theta) ** 2 * phi.diff(t))
    same("mc2 (d) L^2", momentum.dot(momentum), m**2 * a**4 * turning)

    energy = m / 2 * place.diff(t).dot(place.diff(t))
    same("mc2 (d) energy", energy, m / 2 * a.diff(t) ** 2 + momentum.dot(momentum) / (2 * m * a**2))


def ring():
    x, L, m, hbar, t = positive("x L m hbar t")
    n = sp.Symbol("n", integer=True, positive=True)
    p = 2 * sp.pi * hbar * n / L
    level = p**2 / (2 * m)
    wave = sp.exp(sp.I * (p * x - level * t) / hbar) / sp.sqrt(L)
    same("mq1 (b) equation", sp.I * hbar * wave.diff(t), -(hbar**2) / (2 * m) * wave.diff(x, 2))
    same("mq1 (b) periodic", sp.exp(sp.I * p * L / hbar), 1)
    same("mq1 (c) first", level.subs(n, 1), 2 * sp.pi**2 * hbar**2 / (m * L**2))
    same("mq1 (c) second", level.subs(n, 2), 8 * sp.pi**2 * hbar**2 / (m * L**2))

    standing = sp.sqrt(2 / L) * sp.cos(2 * sp.pi * x / L)
    same("mq1 (d) norm", sp.integrate(standing**2, (x, 0, L)), 1)
    same("mq1 (d) level", -(hbar**2) / (2 * m) * standing.diff(x, 2), level.subs(n, 1) * standing)


def singlet():
    up, down = sp.Matrix([1, 0]), sp.Matrix([0, 1])
    along_x = {sign: (up + sign * down) / sp.sqrt(2) for sign in (1, -1)}
    pair = sp.kronecker_product
    state = (pair(up, down) - pair(down, up)) / sp.sqrt(2)
    chance = lambda first, second: (pair(first, second).T * state)[0] ** 2

    same("mq2 (a)", (state.T * state)[0], 1)
    same_matrix("mq2 (c) eigenstate", sp.Matrix([[0, 1], [1, 0]]) * along_x[-1], -along_x[-1])
    same("mq2 (b)", chance(down, up), sp.Rational(1, 2))
    same("mq2 (c)", chance(along_x[1], along_x[-1]), sp.Rational(1, 2))
    same("mq2 (d)", chance(down, along_x[1]), sp.Rational(1, 4))


def two_levels():
    x, eps, k, beta = positive("x epsilon k beta")
    entropy = -k * (x * sp.log(x) + (1 - x) * sp.log(1 - x))
    mean = -sp.log(1 + sp.exp(-beta * eps)).diff(beta)
    same("fe1 (b)", mean, eps / (sp.exp(beta * eps) + 1))

    inverse_temperature = entropy.diff(x) / eps
    same("fe1 (b) from the entropy", inverse_temperature, k / eps * (sp.log(1 - x) - sp.log(x)))
    same("fe1 (b) inverted", ((1 - x) / x).subs(x, 1 / (sp.exp(beta * eps) + 1)), sp.exp(beta * eps))
    same("fe1 (c)", sp.limit(mean, beta, 0), eps / 2)

    size, excited = 4000, 1000
    counted = sp.log(sp.binomial(size, excited)).evalf() / size
    near("fe1 (a)", counted, entropy.subs({k: 1, x: sp.Rational(1, 4)}).evalf())


for problem in (
    receding_loop, conducting_medium, opposite_photons, compton_backscatter, gas_spring,
    well_with_barrier, particle_on_sphere, ring, singlet, two_levels,
):
    problem()
