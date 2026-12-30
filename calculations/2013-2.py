"""Recalculates the 2013-2 solutions."""
import mpmath as mp
import sympy as sp

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def plane_waves():
    x, y, z, t, omega = sp.symbols("x y z t omega", real=True)
    k = sp.Matrix(sp.symbols("k_x k_y k_z", real=True))
    amplitude = sp.Matrix(sp.symbols("A_x A_y A_z"))
    place = sp.Matrix([x, y, z])
    u = amplitude * sp.exp(sp.I * (k.dot(place) - omega * t))
    same("em2 (a)", sum(u[i].diff(place[i]) for i in range(3)), sp.I * sum(k[i] * u[i] for i in range(3)))

    curl = sp.Matrix([u[2].diff(y) - u[1].diff(z), u[0].diff(z) - u[2].diff(x), u[1].diff(x) - u[0].diff(y)])
    same_matrix("em2 (b)", curl, sp.I * k.cross(u))

    B = k.cross(u) / omega
    same_matrix("em2 (c) Faraday", curl, -B.diff(t))
    same("em2 (c) E and B", B.dot(u), 0)


def bohr_and_well():
    m, e, eps0, hbar, Z, r, a = positive("m e epsilon0 hbar Z r a")
    n = sp.symbols("n", positive=True, integer=True)
    coulomb = e**2 / (4 * sp.pi * eps0)
    speed = n * hbar / (m * r)
    radius = sp.solve(m * speed**2 / r - Z * coulomb / r**2, r)[0]
    a0 = hbar**2 / (m * coulomb)
    same("fm1 (a)", radius, n**2 * a0 / Z)

    level = (m * speed**2 / 2 - coulomb / r).subs(r, radius).subs(Z, 1)
    photon = level.subs(n, 2) - level.subs(n, 1)
    same("fm1 (b)", photon, 3 * m * e**4 / (8 * (4 * sp.pi * eps0) ** 2 * hbar**2))
    near("fm1 (b) in eV", 0.75 * 13.606, 10.2)

    well = (n * 2 * sp.pi * hbar / (2 * a)) ** 2 / (2 * m)
    same("fm1 (c)", well, n**2 * (2 * sp.pi * hbar) ** 2 / (8 * m * a**2))
    same("fm1 (d)", (well.subs(n, 2) - well.subs(n, 1)).subs(a, 2 * sp.pi * a0), photon)
    near("fm1 (d) in angstrom", 2 * mp.pi * 0.529, 3.3, 0.03)


def compton():
    scattered = lambda theta: 1 / (2 - sp.cos(theta))
    same("fm2 (a)", 1 - scattered(sp.pi), sp.Rational(2, 3))

    theta = 2 * sp.pi / 3
    same("fm2 (b) photon", scattered(theta), sp.Rational(2, 5))
    same("fm2 (b) electron", 1 - scattered(theta), sp.Rational(3, 5))

    along, across = 1 - scattered(theta) * sp.cos(theta), scattered(theta) * sp.sin(theta)
    same("fm2 (c)", across / along, sp.sqrt(3) / 6)
    same("fm2 (c) momentum", along**2 + across**2, (1 + sp.Rational(3, 5)) ** 2 - 1)
    near("fm2 (c) degrees", float(sp.atan(across / along) * 180 / sp.pi), 16.1, 0.05)
    near("fm2 in keV", 511 * 2 / 3, 341, 0.5)


def expansions():
    p0, v0, c, v = positive("p0 v0 c v")
    gamma = (c + 1) / c
    final = p0 * 2 ** (-gamma)
    work = sp.integrate(p0 * (v0 / v) ** sp.Rational(5, 3), (v, v0, 2 * v0))
    stated = c * p0 * v0 * (1 - 2 ** (-1 / c))
    same("te1 (b)", c * (p0 * v0 - final * 2 * v0), stated)
    same("te1 (b) as an area", work, stated.subs(c, sp.Rational(3, 2)))
    near("te1 (b) monatomic", float((stated / p0 / v0).subs(c, 1.5)), 0.56)
    same("te1 (c)", c * p0 * v0 + p0 * v0, (c + 1) * p0 * v0)
    same("te1 (d)", sp.integrate(p0 * v0 / v, (v, v0, 2 * v0)), p0 * v0 * sp.log(2))


def string_through_table():
    m, M, g, rest, L = positive("m M g r_eq L")
    length = sp.symbols("ell", positive=True)
    t = sp.symbols("t")
    r, theta = sp.Function("r")(t), sp.Function("theta")(t)
    lagrangian = (m + M) * r.diff(t) ** 2 / 2 + m * r**2 * theta.diff(t) ** 2 / 2 - M * g * (r - length)
    equation = lambda q: lagrangian.diff(q.diff(t)).diff(t) - lagrangian.diff(q)
    same("mc1 (b) r", equation(r), (m + M) * r.diff(t, 2) - m * r * theta.diff(t) ** 2 + M * g)
    same("mc1 (b) theta", equation(theta), (m * r**2 * theta.diff(t)).diff(t))

    energy = r.diff(t) * lagrangian.diff(r.diff(t)) + theta.diff(t) * lagrangian.diff(theta.diff(t)) - lagrangian
    same("mc1 (c)", energy, (m + M) * r.diff(t) ** 2 / 2 + m * r**2 * theta.diff(t) ** 2 / 2 + M * g * (r - length))

    radius = positive("rho")
    push = (L**2 / (m * radius**3) - M * g) / (m + M)
    stiffness = -push.diff(radius).subs(L, sp.sqrt(m * M * g * radius**3)).subs(radius, rest)
    same("mc1 (d)", 2 * sp.pi / sp.sqrt(stiffness), 2 * sp.pi * sp.sqrt((m + M) * rest / (3 * M * g)))
    same("mc1 (a)", m * (sp.sqrt(M * g * rest / m)) ** 2 / rest, M * g)


def quartic_potential():
    k, a, m, v = positive("k a m v")
    x, t = sp.symbols("x t", real=True)
    V = k * x**2 / 2 - k * x**4 / (4 * a**2)
    same("mc2 (a) force", -V.diff(x), -k * x + k * x**3 / a**2)
    same("mc2 (a) at 0", V.diff(x, 2).subs(x, 0), k)
    same("mc2 (a) at a", V.diff(x, 2).subs(x, a), -2 * k)
    same("mc2 (c) barrier", V.subs(x, a), k * a**2 / 4)

    reach = a * sp.sqrt(1 - sp.sqrt(1 - 2 * m * v**2 / (k * a**2)))
    same("mc2 (c) turning point", sp.expand(V.subs(x, reach)), m * v**2 / 2)
    limit = a * sp.tanh(sp.sqrt(k / (2 * m)) * t)
    same("mc2 (c) limiting motion", limit.diff(t) - sp.sqrt(k / (2 * m)) * (a**2 - limit**2) / a, 0)
    same("mc2 (d)", 2 / m * (k * a**2 / 4 - V), k / (2 * m * a**2) * (a**2 - x**2) ** 2)


def box():
    a, hbar, m, x = positive("a hbar m x")
    state = lambda n: sp.sqrt(2 / a) * sp.sin(n * sp.pi * x / a)
    psi = (sp.sin(sp.pi * x / a) - 3 * sp.I * sp.sin(2 * sp.pi * x / a)) / sp.sqrt(5 * a)
    same("mq1 (b) norm", sp.integrate(sp.expand(psi * sp.conjugate(psi)), (x, 0, a)), 1)
    same("mq1 (b)", sp.Abs(sp.integrate(sp.expand(state(2) * psi), (x, 0, a))) ** 2, sp.Rational(9, 10))
    same("mq1 (d)", hbar**2 / (2 * m) * sp.integrate(state(1).diff(x) ** 2, (x, 0, a)), sp.pi**2 * hbar**2 / (2 * m * a**2))

    stated = lambda p: 4 * mp.pi * mp.cos(p / 2) ** 2 / (mp.pi**2 - p**2) ** 2
    amplitude = lambda p: mp.quad(lambda s: mp.sqrt(2) * mp.sin(mp.pi * s) * mp.exp(-1j * p * s), [0, 1]) / mp.sqrt(2 * mp.pi)
    for p in (0.3, 2, 5.5):
        near(f"mq1 (c) at p = {p}", abs(amplitude(p)) ** 2, stated(p), 1e-9)
    near("mq1 (c) at the finite point", stated(mp.pi + mp.mpf("1e-4")), 1 / (4 * mp.pi), 1e-4)


def spin():
    hbar, gamma, B, t = positive("hbar gamma B t")
    Sx = hbar / 2 * sp.Matrix([[0, 1], [1, 0]])
    Sy = hbar / 2 * sp.Matrix([[0, -sp.I], [sp.I, 0]])
    Sz = hbar / 2 * sp.Matrix([[1, 0], [0, -1]])
    for sign in (1, -1):
        vector = sp.Matrix([1, sign * sp.I]) / sp.sqrt(2)
        same_matrix(f"mq2 (b) {sign}", Sy * vector, sign * hbar / 2 * vector)

    psi = sp.Matrix([sp.cos(gamma * B * t / 2), -sp.sin(gamma * B * t / 2)])
    same_matrix("mq2 (c)", sp.I * hbar * psi.diff(t), -gamma * B * Sy * psi)
    mean = lambda S: (psi.T * S * psi)[0]
    same("mq2 (d) x", mean(Sx), -hbar / 2 * sp.sin(gamma * B * t))
    same("mq2 (d) y", mean(Sy), 0)
    same("mq2 (d) z", mean(Sz), hbar / 2 * sp.cos(gamma * B * t))


def three_directions():
    mu, H, kB, T = positive("mu H k_B T")
    boost = sp.exp(mu * H / (kB * T))
    z = 2 + boost
    f = -kB * T * sp.log(z)
    u = -mu * H * boost / z
    same("fe1 (b) entropy", -f.diff(T), kB * sp.log(z) - mu * H / T * boost / z)
    same("fe1 (b) energy", f - T * f.diff(T), u)
    same("fe1 (c)", -f.diff(H), mu * boost / z)
    same("fe1 (d)", (mu * boost / z).diff(H).subs(H, 0), 2 * mu**2 / (9 * kB * T))
    same("fe1 (d) at no field", (mu * boost / z).subs(H, 0), mu / 3)


for problem in (plane_waves, bohr_and_well, compton, expansions, string_through_table, quartic_potential, box, spin, three_directions):
    problem()
