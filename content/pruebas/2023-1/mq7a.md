---
title: Positronio en el nivel n = 2
topics: [hidrogeno]
paper: false
---
# pt
O positrônio é um átomo exótico, que pode ser formado em condições especiais e tem curta duração, sendo constituído por um elétron e a sua antipartícula, o pósitron. Se definirmos a energia do estado fundamental do átomo de hidrogênio como $-E_0$, a energia do primeiro estado excitado do positrônio, $n=2$, é

- [x] $-E_0/8$
- [ ] $-E_0$
- [ ] $-E_0/2$
- [ ] $-4E_0$
- [ ] $-8E_0$

# es
El positronio es un átomo exótico, que puede formarse en condiciones especiales y dura poco. Está formado por un electrón y su antipartícula, el positrón. Si definimos la energía del estado fundamental del átomo de hidrógeno como $-E_0$, la energía del primer estado excitado del positronio, $n=2$, es

# pistas
1. El positronio es como un hidrógeno, pero ninguna de las dos partículas está casi quieta.
2. En la energía entra la masa reducida, $\mu=m_1m_2/(m_1+m_2)$. Calcúlala para dos masas iguales.
3. La energía es proporcional a $\mu$ y a $1/n^2$.

# errores

1. Es el estado fundamental del hidrógeno. Faltan la masa reducida, que es la mitad, y el $n^2=4$.
2. Es el estado fundamental del positronio. Falta dividir entre $n^2=4$.
3. Multiplica por $n^2$ en lugar de dividir, y olvida la masa reducida. Un estado excitado no puede estar más ligado que el fundamental, $-E_0/2$.
4. Multiplica por 8 en lugar de dividir. Un estado excitado no puede estar más ligado que el fundamental, $-E_0/2$.

# solución
Dos cargas $+e$ y $-e$ que se atraen equivalen a una sola partícula con la masa reducida $\mu$. Sus niveles son los del hidrógeno con $\mu$ en el lugar de la masa:

$$E_n=-\frac{\mu e^4}{2(4\pi\epsilon_0)^2\hbar^2}\frac{1}{n^2}$$

La energía es proporcional a $\mu$. Con $\mu=m_e$ y $n=1$ vale $-E_0$, así que

$$E_n=-\frac{\mu}{m_e}\frac{E_0}{n^2}$$

En el hidrógeno el protón es tan pesado que $\mu\approx m_e$. En el positronio las dos masas son iguales:

$$\mu=\frac{m_e\cdot m_e}{m_e+m_e}=\frac{m_e}{2}$$

Con $n=2$,

$$E_2=-\frac12\cdot\frac{E_0}{4}=-\frac{E_0}{8}$$

**Comprobación.** Con $E_0=13{,}6\un{eV}$, el estado fundamental del positronio queda en $-6{,}8\un{eV}$, su valor conocido, y el nivel $n=2$ en $-1{,}7\un{eV}$, 4 veces menos.

**Error común.** $-E_0/2$ es la energía del estado fundamental del positronio. Falta dividir entre $n^2=4$.
