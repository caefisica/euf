---
title: Electrones contra fotones de la misma longitud de onda
topics: [cuantos]
paper: false
---
# pt
Considere que o objetivo de um certo microscópio seja atingir uma resolução suficiente para “enxergar” um átomo. Comparando microscópios eletrônicos e óticos que utilizam o mesmo comprimento de onda $\lambda$, a razão entre as energias dos elétrons e dos fótons para obter a resolução desejada, em termos das constantes universais $h$ (a constante de Planck), $m_e$ (a massa do elétron) e $c$ (a velocidade da luz no vácuo), é:

- [x] $\left(\dfrac{h}{2m_ec}\right)\dfrac1\lambda$
- [ ] $\left(\dfrac{h}{m_ec}\right)\dfrac1\lambda$
- [ ] $\left(\dfrac{m_e}{hc}\right)\lambda$
- [ ] $\left(\dfrac{hc}{m_e}\right)\dfrac1\lambda$
- [ ] $\left(\dfrac{2m_eh}{c}\right)\lambda$

# es
Considera que el objetivo de cierto microscopio es alcanzar una resolución suficiente para “ver” un átomo. Al comparar microscopios electrónicos y ópticos que usan la misma longitud de onda $\lambda$, la razón entre las energías de los electrones y de los fotones para obtener la resolución deseada, en términos de las constantes universales $h$ (la constante de Planck), $m_e$ (la masa del electrón) y $c$ (la velocidad de la luz en el vacío), es:

# pistas
1. La relación de De Broglie, $p=h/\lambda$, vale para los electrones y para los fotones.
2. Con el mismo $p$, las energías son distintas: una es $pc$ y la otra es $\dfrac{p^2}{2m_e}$. ¿Cuál es de quién?

# errores

1. Olvida el 2 de la energía cinética, $p^2/2m_e$.
2. Un cociente de energías no tiene unidades, y este sí. Además, crece con $\lambda$, y el correcto disminuye.
3. Multiplica por $c$ en vez de dividir. El resultado tiene unidades de velocidad al cuadrado, y un cociente de energías no tiene unidades.
4. Tiene unidades, y un cociente de energías no las tiene. Además, crece con $\lambda$, y el correcto disminuye.

# solución
La relación de De Broglie, $p=h/\lambda$, vale para fotones y para electrones. La misma $\lambda$ quiere decir el mismo momento lineal, pero la energía depende de $p$ de forma distinta en cada caso.

**El fotón.** No tiene masa, y su energía es

$$E_{\text{fotón}}=pc=\frac{hc}{\lambda}$$

**El electrón.** A la escala de un átomo es lento frente a la luz, así que usamos la energía cinética no relativista:

$$E_{\text{electrón}}=\frac{p^2}{2m_e}=\frac{h^2}{2m_e\lambda^2}$$

**La razón.** Dividimos. Un factor $h$ y un factor $\lambda$ se cancelan:

$$\frac{E_{\text{electrón}}}{E_{\text{fotón}}}=\frac{h^2}{2m_e\lambda^2}\cdot\frac{\lambda}{hc}=\left(\frac{h}{2m_ec}\right)\frac1\lambda$$

**Comprobación.** $h/(m_ec)\approx2{,}4\times10^{-12}\un{m}$ es la longitud de onda de Compton, así que la razón no tiene unidades. Para $\lambda=0{,}1\un{nm}$, el tamaño de un átomo, el fotón necesita $12{,}4\un{keV}$ y el electrón solo $150\un{eV}$. Ese electrón es lento frente a la luz, y por eso vale $p^2/2m_e$.

**Error común.** Olvidar el 2 de la energía cinética. Las otras opciones no son cocientes sin unidades.
