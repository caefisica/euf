---
title: Átomo muónico, energía del nivel n = 1
topics: [atomos]
paper: true
---
# pt
O múon é uma partícula com a mesma carga do elétron, porém com massa 207 vezes maior que a do elétron. Considere o átomo muônico formado por um próton e um múon. Qual a energia do nível $n=1$ do átomo muônico ($E_\mathrm{m}$) em relação ao nível $n=1$ do átomo de hidrogênio ($E_\mathrm{H}$)? Utilize o modelo atômico de Bohr e admita que a massa do próton é 1836 vezes maior que a do elétron.

- [x] $E_\mathrm{m}=186\,E_\mathrm{H}$
- [ ] $E_\mathrm{m}=207\,E_\mathrm{H}$
- [ ] $E_\mathrm{m}=E_\mathrm{H}$
- [ ] $E_\mathrm{m}=E_\mathrm{H}/207$
- [ ] $E_\mathrm{m}=E_\mathrm{H}/186$

# es
El muon es una partícula con la misma carga que el electrón, pero con una masa 207 veces mayor. Considera el átomo muónico formado por un protón y un muon. ¿Cuál es la energía del nivel $n=1$ del átomo muónico ($E_\mathrm{m}$) en relación con el nivel $n=1$ del átomo de hidrógeno ($E_\mathrm{H}$)? Usa el modelo atómico de Bohr y considera que la masa del protón es 1836 veces la del electrón.

# pistas
1. En el modelo de Bohr, ¿cómo depende la energía de la masa de la partícula que orbita?
2. El muon no es tan ligero frente al protón: los dos giran alrededor del centro de masa. ¿Qué masa hay que usar entonces?
3. La masa reducida es $\mu=\dfrac{m_1m_2}{m_1+m_2}$.

# errores

1. Usa la masa del muon en lugar de la masa reducida. El protón solo pesa unas 9 veces más que el muon, y la corrección se nota.
2. Solo tiene en cuenta la carga. En el modelo de Bohr la energía también es proporcional a la masa reducida.
3. Invierte la proporción: la energía crece con la masa. Además, usa la masa del muon en lugar de la reducida.
4. Usa bien la masa reducida, pero invierte la proporción. La energía crece con la masa; lo que disminuye es el radio.

# solución
El muon tiene la misma carga que el electrón, así que las fórmulas de Bohr son las mismas y solo cambia la masa. Falta ver qué masa es y cómo entra en la energía.

**La masa que cuenta.** El núcleo no está fijo: las dos partículas giran alrededor de su centro de masa. El movimiento relativo es el de una sola partícula con la masa reducida

$$\mu=\frac{m_1m_2}{m_1+m_2}$$

**Radio de la órbita.** La fuerza eléctrica da la aceleración centrípeta, y Bohr pide que el momento angular sea $\hbar$ en el nivel $n=1$:

$$\frac{e^2}{4\pi\varepsilon_0r^2}=\frac{\mu v^2}{r},\quad\mu vr=\hbar$$

De la segunda, $v=\hbar/\mu r$. Al reemplazar en la primera,

$$\frac{e^2}{4\pi\varepsilon_0r^2}=\frac{\hbar^2}{\mu r^3}\quad\Rightarrow\quad r=\frac{4\pi\varepsilon_0\hbar^2}{\mu e^2}$$

El radio es proporcional a $1/\mu$.

**Energía.** Es la cinética más la potencial. De la ecuación de la fuerza, $\frac12\mu v^2=e^2/8\pi\varepsilon_0r$, la mitad de la potencial con signo positivo:

$$E_1=\frac{e^2}{8\pi\varepsilon_0r}-\frac{e^2}{4\pi\varepsilon_0r}=-\frac{e^2}{8\pi\varepsilon_0r}$$

Como $r$ es proporcional a $1/\mu$, la energía es proporcional a $\mu$.

**Masas reducidas.** En masas del electrón, el muon tiene 207 y el protón 1836. Para el átomo muónico,

$$\mu_\mathrm m=\frac{(207)(1836)}{207+1836}\,m_e=\frac{380\,052}{2043}\,m_e\approx186\,m_e$$

Para el hidrógeno,

$$\mu_\mathrm H=\frac{(1)(1836)}{1+1836}\,m_e\approx m_e$$

**Cociente.**

$$\frac{E_\mathrm m}{E_\mathrm H}=\frac{\mu_\mathrm m}{\mu_\mathrm H}\approx186$$

**Comprobación.** $E_\mathrm m\approx-186\times13{,}6\un{eV}\approx-2{,}5\un{keV}$. El muon es más pesado, orbita más cerca del protón y está más ligado.

**Error común.** 207 sale de usar la masa del muon en lugar de la reducida. El protón solo pesa unas 9 veces más que el muon, y por eso la corrección se nota: es de un 10 %.
