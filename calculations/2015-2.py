"""Recalculates the 2015-2 solutions."""
import sympy as sp
from sympy.physics.quantum import TensorProduct

from check import near, same, same_matrix

positive = lambda names: sp.symbols(names, positive=True)


def hertz_vector():
    x, y, z, t = place = sp.symbols("x y z t", real=True)
    c, eps0 = positive("c epsilon0")
    axes = place[:3]
    gradient = lambda f: sp.Matrix([f.diff(axis) for axis in axes])
    divergence = lambda v: sum(v[i].diff(axes[i]) for i in range(3))
    curl = lambda v: sp.Matrix([
        v[2].diff(y) - v[1].diff(z),
        v[0].diff(z) - v[2].diff(x),
        v[1].diff(x) - v[0].diff(y),
    ])

    hertz = sp.Matrix([sp.Function(f"Z{i}")(*place) for i in range(3)])
    phi, vector = -divergence(hertz), hertz.diff(t) / c**2
    same("em1 (a)", divergence(vector) + phi.diff(t) / c**2, 0)

    laplacian = sp.Matrix([sum(part.diff(axis, 2) for axis in axes) for part in hertz])
    polarization = -eps0 * (laplacian - hertz.diff(t, 2) / c**2)
    electric, magnetic = -gradient(phi) - vector.diff(t), curl(vector)
    same_matrix("em1 (b) E", electric, curl(curl(hertz)) - polarization / eps0)
    same_matrix("em1 (b) B", magnetic, curl(hertz.diff(t)) / c**2)

    displacement = eps0 * electric + polarization
    same("em1 (b) no free charge", divergence(displacement), 0)
    same_matrix("em1 (b) no free current", curl(magnetic), displacement.diff(t) / (eps0 * c**2))


def hollow_disk():
    r, r1, r2, z, eps0, sigma0, omega = positive("r r1 r2 z epsilon0 sigma0 omega0")
    electric = lambda b: sigma0 / (2 * eps0 * z) * b / sp.sqrt(b**2 + z**2)
    ring = sigma0 / r * 2 * sp.pi * r / (4 * sp.pi * eps0) * z / (r**2 + z**2) ** sp.Rational(3, 2)
    same("em2 (a)", electric(r).diff(r), ring)
    far = sp.limit((electric(r2) - electric(r1)) * z**2, z, sp.oo)
    same("em2 (a) far", far, 2 * sp.pi * sigma0 * (r2 - r1) / (4 * sp.pi * eps0))
    same("em2 (a) center", sp.limit(electric(r2) - electric(r1), z, 0), 0)

    same("em2 (b)", sigma0 / r * omega * r, sigma0 * omega)

    root = lambda b: sp.sqrt(b**2 + z**2)
    magnetic = lambda b: sigma0 * omega / 2 * (sp.log(b + root(b)) - b / root(b))
    loop = sigma0 * omega / 2 * r**2 / root(r) ** 3
    same("em2 (c)", magnetic(r).diff(r), loop)
    same("em2 (c) center", sp.integrate(loop.subs(z, 0), (r, r1, r2)), sigma0 * omega / 2 * sp.log(r2 / r1))


def pion_decay():
    pion, muon, c, tau, p = positive("m_pi m_mu c tau p")
    momentum = sp.solve((pion * c**2 - p * c) ** 2 - p**2 * c**2 - muon**2 * c**4, p)[0]
    same("fm1 (a)", momentum, (pion**2 - muon**2) * c / (2 * pion))

    energy = pion * c**2 - momentum * c
    same("fm1 (b)", energy, (pion**2 + muon**2) * c**2 / (2 * pion))
    same("fm1 (b) mass shell", energy**2, momentum**2 * c**2 + muon**2 * c**4)

    speed = momentum * c**2 / energy
    same("fm1 (c)", speed, c * (pion**2 - muon**2) / (pion**2 + muon**2))

    distance = speed * energy / (muon * c**2) * tau
    same("fm1 (d)", distance, (pion**2 - muon**2) * c * tau / (2 * pion * muon))
    masses = {pion: 139.6, muon: 105.7, c: 1}
    near("fm1 (d) speed", speed.subs(masses), 0.27, 0.02)
    near("fm1 (d) distance", distance.subs(masses | {tau: 659}), 186)


def planck_oscillators():
    m, nu, energy, h, x = positive("m nu E h x")
    omega = 2 * sp.pi * nu
    same("fm2 (a)", sp.pi * sp.sqrt(2 * m * energy) * sp.sqrt(2 * energy / (m * omega**2)), energy / nu)

    partition = 1 / (1 - sp.exp(-x))
    mean = -h * nu * sp.log(partition).diff(x)
    same("fm2 (b)", mean, h * nu / (sp.exp(x) - 1))
    same("fm2 (b) classical", sp.limit(mean * x, x, 0), h * nu)
    levels = [(n, sp.exp(-n * 0.7)) for n in range(80)]
    near("fm2 (b) sum", sum(n * w for n, w in levels) / sum(w for _, w in levels), 1 / (sp.exp(0.7) - 1), 1e-6)


def magnetic_carnot():
    M, D, C, hot, cold, M1, M2, Mi, Ti = positive("M D C_M T_Q T_F M1 M2 M_i T_i")
    adiabat = Ti * sp.exp((M**2 - Mi**2) / (2 * D * C))
    same("te1 (a)", C * adiabat.diff(M), M * adiabat / D)

    drop = 2 * D * C * sp.log(hot / cold)
    M3, M4 = sp.sqrt(M2**2 - drop), sp.sqrt(M1**2 - drop)
    heat = lambda temperature, start, end: -temperature / D * (end**2 - start**2) / 2
    absorbed, released = heat(hot, M1, M2), heat(cold, M3, M4)
    work = (hot - cold) * (M1**2 - M2**2) / (2 * D)
    same("te1 (c)", absorbed + released, work)
    same("te1 (d)", work / absorbed, 1 - cold / hot)

    isotherm = lambda temperature, start, end: sp.integrate(-temperature * M / D, (M, start, end))
    adiabatic = lambda start, end: -C * (end - start)
    total = isotherm(hot, M1, M2) + adiabatic(hot, cold) + isotherm(cold, M3, M4) + adiabatic(cold, hot)
    same("te1 (c) work along the cycle", total, work)


def two_density_disk():
    rho, R, r, theta, phi = positive("rho R r theta phi")
    halves = ((rho, 0, sp.pi), (2 * rho, sp.pi, 2 * sp.pi))
    over_disk = lambda f: sum(sp.integrate(density * f * r, (phi, a, b), (r, 0, R)) for density, a, b in halves)

    mass, about_center = over_disk(1), over_disk(r**2)
    same("mc1 (a)", about_center, 3 * sp.pi * rho * R**4 / 4)
    same("mc1 (b) x1", over_disk(r * sp.cos(phi)), 0)
    height = over_disk(r * sp.sin(phi)) / mass
    same("mc1 (b) x2", height, -4 * R / (9 * sp.pi))

    about_mass = over_disk((r * sp.cos(phi)) ** 2 + (r * sp.sin(phi) - height) ** 2)
    same("mc1 (c)", about_mass, (3 * sp.pi / 4 - 8 / (27 * sp.pi)) * rho * R**4)
    near("mc1 (c) number", (about_mass / rho / R**4).evalf(), 2.26)

    offset = -height
    position = sp.Matrix([R * theta - offset * sp.sin(theta), R - offset * sp.cos(theta)])
    speed_squared = position.diff(theta).dot(position.diff(theta)) / R**2
    a = 4 / (9 * sp.pi)
    same("mc1 (d)", speed_squared, 1 + a**2 - 2 * a * sp.cos(theta))


def modified_coulomb():
    r, k, q, M, L = positive("r k q M L")
    effective = L**2 / (2 * M * r**2) - k / r - q / (2 * r**2)
    radius = sp.solve(effective.diff(r), r)[0]
    same("mc2 (a)", radius, (L**2 - M * q) / (M * k))
    same("mc2 (b)", effective.subs(r, radius), -M * k**2 / (2 * (L**2 - M * q)))

    stiffness = effective.diff(r, 2).subs(r, radius)
    same("mc2 (c)", stiffness, k / radius**3)
    ratio_squared = (L / (M * radius**2)) ** 2 / (stiffness / M)
    same("mc2 (d)", ratio_squared, L**2 / (L**2 - M * q))


def spin_pair():
    hbar = positive("hbar")
    one = sp.eye(2)
    up, down = sp.Matrix([1, 0]), sp.Matrix([0, 1])
    single = (
        hbar / 2 * sp.Matrix([[0, 1], [1, 0]]),
        hbar / 2 * sp.Matrix([[0, -sp.I], [sp.I, 0]]),
        hbar / 2 * sp.Matrix([[1, 0], [0, -1]]),
    )
    Sx, Sy, Sz = (TensorProduct(s, one) + TensorProduct(one, s) for s in single)
    same("mq1 (a)", Sz.rows, 4)

    pair = lambda sign: (TensorProduct(up, down) + sign * TensorProduct(down, up)) / sp.sqrt(2)
    same("mq1 (c)", (pair(-1).T * Sz * pair(-1))[0], 0)

    square = Sx**2 + Sy**2 + Sz**2
    raising, lowering = Sx + sp.I * Sy, Sx - sp.I * Sy
    same_matrix("mq1 (d) operator", square, lowering * raising + hbar * Sz + Sz**2)
    same_matrix("mq1 (d)", square * pair(1), 2 * hbar**2 * pair(1))


def coherent_state():
    phase = sp.exp(sp.I * sp.pi / 4)
    z, other = phase / 2, phase / 4
    coefficient = lambda w, n: sp.exp(-abs(w) ** 2 / 2) * w**n / sp.sqrt(sp.factorial(n))
    first = [complex(coefficient(z, n)) for n in range(25)]
    second = [complex(coefficient(other, n)) for n in range(25)]

    near("mq2 (a)", sum(n * abs(c) ** 2 for n, c in enumerate(first)), 0.25, 1e-9)
    same("mq2 (b)", sp.exp(-sp.I * 5 * sp.pi / 10 / 2).expand(complex=True), ((1 - sp.I) / sp.sqrt(2)).expand())
    near("mq2 (c) norm", sum(abs(c) ** 2 for c in first), 1, 1e-9)
    same("mq2 (c) recurrence", coefficient(z, 6) * sp.sqrt(6), z * coefficient(z, 5))

    overlap = abs(sum(b.conjugate() * a for a, b in zip(first, second))) ** 2
    near("mq2 (d)", overlap, sp.exp(-sp.Rational(1, 16)).evalf(), 1e-9)
    near("mq2 (d) number", overlap, 0.94)


def spin_paramagnet():
    beta, mu, B, N = positive("beta mu B N")
    single = sum(sp.exp(beta * mu * B * s) for s in (1, -1))
    same("fe1 (b)", single, (2 * sp.cosh(beta * mu * B)).rewrite(sp.exp))

    magnetization = N * sp.log(2 * sp.cosh(beta * mu * B)).diff(B) / beta
    same("fe1 (c)", magnetization, N * mu * sp.tanh(beta * mu * B))
    same("fe1 (d)", magnetization.diff(B).subs(B, 0) * B, N * mu**2 * beta * B)
    same("fe1 (d) saturation", sp.limit(sp.tanh(B), B, sp.oo), 1)


for problem in (
    hertz_vector, hollow_disk, pion_decay, planck_oscillators, magnetic_carnot,
    two_density_disk, modified_coulomb, spin_pair, coherent_state, spin_paramagnet,
):
    problem()
