---
title: Positronio en el nivel n = 3
topics: [hidrogeno]
paper: false
---
# pt
O positrônio é um átomo exótico, que pode ser formado em condições especiais e tem curta duração, sendo constituído por um elétron e a sua antipartícula, o pósitron. Se definirmos a energia do estado fundamental do átomo de hidrogênio como $-E_0$, a energia do segundo estado excitado do positrônio, $n=3$, é

- [x] $-E_0/18$
- [ ] $-E_0/3$
- [ ] $-E_0$
- [ ] $-9E_0$
- [ ] $-18E_0$

# es
El positronio es un átomo exótico, que puede formarse en condiciones especiales y dura poco. Está formado por un electrón y su antipartícula, el positrón. Si definimos la energía del estado fundamental del átomo de hidrógeno como $-E_0$, la energía del segundo estado excitado del positronio, $n=3$, es

# pistas
1. ¿Qué cambia respecto del hidrógeno cuando el núcleo pesa lo mismo que el electrón?
2. Usa la masa reducida del par en lugar de la masa del electrón.
3. Un nivel excitado está menos ligado que el fundamental. ¿Qué opciones son compatibles con eso?

# errores

1. Divide entre $n$ en lugar de $n^2=9$, y olvida la masa reducida, que es la mitad de la del electrón.
2. Es el estado fundamental del hidrógeno. Faltan la masa reducida y el $n^2=9$.
3. Multiplica por $n^2$ en lugar de dividir, y olvida la masa reducida. Un estado excitado no puede estar más ligado que el fundamental, $-E_0/2$.
4. Multiplica por 18 en lugar de dividir. Un estado excitado no puede estar más ligado que el fundamental, $-E_0/2$.

# solución
Dos cargas $+e$ y $-e$ que se atraen equivalen a una sola partícula con la masa reducida $\mu$. Sus niveles son los del hidrógeno con $\mu$ en el lugar de la masa:

$$E_n=-\frac{\mu e^4}{2(4\pi\epsilon_0)^2\hbar^2}\frac{1}{n^2}$$

La energía es proporcional a $\mu$. Con $\mu=m_e$ y $n=1$ vale $-E_0$, así que

$$E_n=-\frac{\mu}{m_e}\frac{E_0}{n^2}$$

En el hidrógeno el protón es tan pesado que $\mu\approx m_e$. En el positronio las dos masas son iguales:

$$\mu=\frac{m_e\cdot m_e}{m_e+m_e}=\frac{m_e}{2}$$

Con $n=3$,

$$E_3=-\frac12\cdot\frac{E_0}{9}=-\frac{E_0}{18}$$

**Comprobación.** Con $E_0=13{,}6\un{eV}$ sale $-0{,}76\un{eV}$. Es la mitad del nivel $n=3$ del hidrógeno, $-1{,}51\un{eV}$, como pide la masa reducida.

**Error común.** Multiplicar por $n^2$ en lugar de dividir. Eso da energías como $-9E_0$ o $-18E_0$, mucho más ligadas que el estado fundamental, y eso no puede ser.
