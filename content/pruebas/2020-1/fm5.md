---
title: Radio de Bohr de un átomo muónico
topics: [atomos]
paper: false
---
# pt
Um *átomo muônico* é um átomo exótico formado por um próton e um múon negativo orbitando em sua volta. O múon, entretanto, é mais massivo que o elétron. Para fins de simplificação, considere que a massa do múon seja 200 vezes maior que a massa do elétron $m_0$, e que o próton tenha massa $m_p\approx1800m_0$. Em termos do raio de Bohr $a_0$ de um átomo de hidrogênio, o raio de Bohr do átomo muônico é:

- [x] $a_0/180$
- [ ] $a_0/200$
- [ ] $180\ a_0$
- [ ] $200\ a_0$
- [ ] $a_0$

# es
Un *átomo muónico* es un átomo exótico formado por un protón y un muon negativo que orbita a su alrededor. El muon, sin embargo, tiene más masa que el electrón. Para simplificar, considera que la masa del muon es 200 veces la masa del electrón $m_0$, y que el protón tiene masa $m_p\approx1800m_0$. En términos del radio de Bohr $a_0$ de un átomo de hidrógeno, el radio de Bohr del átomo muónico es:

# pistas
1. ¿Cómo depende el radio de Bohr de la masa de la partícula que orbita?
2. El muon no es tan liviano comparado con el protón. Los dos giran alrededor del centro de masa.
3. Usa la masa reducida $\mu=\dfrac{m_1m_2}{m_1+m_2}$.

# errores

1. Supone que el protón está quieto. Solo tiene $9$ veces la masa del muon, así que hay que usar la masa reducida, $180\,m_0$.
2. Invierte la relación. El radio es inversamente proporcional a la masa: una partícula más pesada queda más cerca del núcleo.
3. Tiene dos errores: invierte la relación entre radio y masa, y usa la masa del muon en lugar de la reducida.
4. Es el radio del hidrógeno común. Depende de la masa de la partícula que orbita, y el muon pesa $200$ veces más.

# solución
**Paso 1: la masa reducida.** En un átomo, las dos partículas giran alrededor de su centro de masa. El problema se reduce al de una sola partícula de masa

$$\mu=\frac{m_1m_2}{m_1+m_2}$$

y el radio de Bohr depende de ella:

$$a=\frac{4\pi\epsilon_0\hbar^2}{\mu e^2}$$

El muon tiene la misma carga que el electrón, así que entre los dos átomos solo cambia $\mu$. El radio es inversamente proporcional a $\mu$.

**Paso 2: el hidrógeno.** El protón es unas 1800 veces más pesado que el electrón:

$$\mu_H=\frac{m_0(1800m_0)}{m_0+1800m_0}=\frac{1800}{1801}m_0\approx m_0$$

**Paso 3: el átomo muónico.** Aquí el muon, de $200m_0$, ya no es despreciable frente al protón:

$$\mu=\frac{(200m_0)(1800m_0)}{200m_0+1800m_0}=\frac{360\,000}{2000}m_0=180\,m_0$$

**Paso 4: el radio.** Dividimos los dos radios:

$$\frac{a}{a_0}=\frac{\mu_H}{\mu}\approx\frac{m_0}{180\,m_0}\quad\Rightarrow\quad a=\frac{a_0}{180}$$

**Comprobación.** La masa reducida siempre es menor que la menor de las dos masas, y $180<200$. En metros, $a\approx0{,}53\times10^{-10}/180\approx3\times10^{-13}\ \mathrm m$. Sigue siendo mucho más grande que el protón, de unos $10^{-15}\ \mathrm m$.

**Error común.** $a_0/200$ supone que el protón está quieto. Esa aproximación sirve para el electrón, pero aquí falla en un 10 %. Y $180\,a_0$ invierte la relación: una partícula más pesada queda más cerca del núcleo.
