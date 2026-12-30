---
title: Átomo muónico, radio de Bohr
topics: [atomos]
paper: true
---
# pt
O múon é uma partícula com a mesma carga do elétron, porém com massa 207 vezes maior que a do elétron. Considere o átomo muônico formado por um próton e um múon. Qual o raio de Bohr do átomo muônico ($a_\mathrm{m}$), em relação ao raio de Bohr do átomo de hidrogênio ($a_\mathrm{H}$)? Utilize o modelo atômico de Bohr e admita que a massa do próton é 1836 vezes maior que a do elétron.

- [x] $a_\mathrm{m}=a_\mathrm{H}/186$
- [ ] $a_\mathrm{m}=a_\mathrm{H}/207$
- [ ] $a_\mathrm{m}=a_\mathrm{H}$
- [ ] $a_\mathrm{m}=186\,a_\mathrm{H}$
- [ ] $a_\mathrm{m}=207\,a_\mathrm{H}$

# es
El muon es una partícula con la misma carga que el electrón, pero con una masa 207 veces mayor. Considera el átomo muónico formado por un protón y un muon. ¿Cuál es el radio de Bohr del átomo muónico ($a_\mathrm{m}$) en relación con el radio de Bohr del átomo de hidrógeno ($a_\mathrm{H}$)? Usa el modelo atómico de Bohr y considera que la masa del protón es 1836 veces la del electrón.

# pistas
1. En el modelo de Bohr, ¿cómo depende el radio de la masa de la partícula que orbita?
2. El muon no es tan ligero frente al protón: los dos giran alrededor del centro de masa. ¿Qué masa hay que usar entonces?
3. La masa reducida es $\mu=\dfrac{m_1m_2}{m_1+m_2}$.

# errores

1. Usa la masa del muon en lugar de la masa reducida. El protón solo pesa unas 9 veces más que el muon, y la corrección se nota.
2. Solo tiene en cuenta la carga. En el modelo de Bohr el radio también depende de la masa reducida.
3. Usa bien la masa reducida, pero invierte la proporción. El radio disminuye con la masa; lo que crece es la energía.
4. Invierte la proporción: el radio disminuye con la masa. Además, usa la masa del muon en lugar de la reducida.

# solución
El muon tiene la misma carga que el electrón, así que las fórmulas de Bohr son las mismas y solo cambia la masa. Falta ver qué masa es y cómo entra en el radio.

**La masa que cuenta.** El núcleo no está fijo: las dos partículas giran alrededor de su centro de masa. El movimiento relativo es el de una sola partícula con la masa reducida

$$\mu=\frac{m_1m_2}{m_1+m_2}$$

**Radio de la órbita.** La fuerza eléctrica da la aceleración centrípeta, y Bohr pide que el momento angular sea $\hbar$ en el nivel $n=1$:

$$\frac{e^2}{4\pi\varepsilon_0r^2}=\frac{\mu v^2}{r},\quad\mu vr=\hbar$$

De la segunda, $v=\hbar/\mu r$. Al reemplazar en la primera,

$$\frac{e^2}{4\pi\varepsilon_0r^2}=\frac{\hbar^2}{\mu r^3}\quad\Rightarrow\quad r=\frac{4\pi\varepsilon_0\hbar^2}{\mu e^2}$$

El radio es proporcional a $1/\mu$.

**Masas reducidas.** En masas del electrón, el muon tiene 207 y el protón 1836. Para el átomo muónico,

$$\mu_\mathrm m=\frac{(207)(1836)}{207+1836}\,m_e=\frac{380\,052}{2043}\,m_e\approx186\,m_e$$

Para el hidrógeno,

$$\mu_\mathrm H=\frac{(1)(1836)}{1+1836}\,m_e\approx m_e$$

**Cociente.** El radio va con el inverso de la masa, y la fracción se invierte:

$$\frac{a_\mathrm m}{a_\mathrm H}=\frac{\mu_\mathrm H}{\mu_\mathrm m}\approx\frac1{186}$$

**Comprobación.** $a_\mathrm m\approx52{,}9\un{pm}/186\approx0{,}28\un{pm}$. El muon es más pesado y orbita más cerca del protón, pero todavía fuera de él, que mide unos $10^{-3}\un{pm}$.

**Error común.** $a_\mathrm H/207$ sale de usar la masa del muon en lugar de la reducida. El protón solo pesa unas 9 veces más que el muon, y por eso la corrección se nota: es de un 10 %.
