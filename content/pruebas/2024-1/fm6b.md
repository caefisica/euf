---
title: Fotones contra electrones de la misma longitud de onda
topics: [cuantos]
paper: false
---
# pt
Considere que o objetivo de um certo microscópio seja atingir uma resolução suficiente para “enxergar” um átomo. Comparando microscópios eletrônicos e óticos que utilizam o mesmo comprimento de onda $\lambda$, a razão entre as energias dos fótons e dos elétrons para obter a resolução desejada, em termos das constantes universais $h$ (a constante de Planck), $m_e$ (a massa do elétron) e $c$ (a velocidade da luz no vácuo), é:

- [x] $\left(\dfrac{2m_ec}{h}\right)\lambda$
- [ ] $\left(\dfrac{m_ec}{h}\right)\lambda$
- [ ] $\left(\dfrac{hc}{m_e}\right)\dfrac1\lambda$
- [ ] $\left(\dfrac{m_e}{hc}\right)\lambda$
- [ ] $\left(\dfrac{c}{2m_eh}\right)\dfrac1\lambda$

# es
Considera que el objetivo de cierto microscopio es alcanzar una resolución suficiente para “ver” un átomo. Al comparar microscopios electrónicos y ópticos que usan la misma longitud de onda $\lambda$, la razón entre las energías de los fotones y de los electrones para obtener la resolución deseada, en términos de las constantes universales $h$ (la constante de Planck), $m_e$ (la masa del electrón) y $c$ (la velocidad de la luz en el vacío), es:

# pistas
1. La relación de De Broglie, $p=h/\lambda$, vale para los electrones y para los fotones.
2. Con el mismo $p$, las energías son distintas: una es $pc$ y la otra es $\dfrac{p^2}{2m_e}$. ¿Cuál es de quién?

# errores

1. Olvida el 2 de la energía cinética, $p^2/2m_e$.
2. Tiene unidades de velocidad al cuadrado, y un cociente de energías no tiene unidades. Además, disminuye con $\lambda$, y el correcto crece.
3. Divide entre $c$ en vez de multiplicar. El resultado tiene unidades, y un cociente de energías no las tiene.
4. Tiene unidades, y un cociente de energías no las tiene. Además, disminuye con $\lambda$, y el correcto crece.

# solución
La relación de De Broglie, $p=h/\lambda$, vale para fotones y para electrones. La misma $\lambda$ quiere decir el mismo momento lineal, pero la energía depende de $p$ de forma distinta en cada caso.

**El fotón.** No tiene masa, y su energía es

$$E_{\text{fotón}}=pc=\frac{hc}{\lambda}$$

**El electrón.** A la escala de un átomo es lento frente a la luz, así que usamos la energía cinética no relativista:

$$E_{\text{electrón}}=\frac{p^2}{2m_e}=\frac{h^2}{2m_e\lambda^2}$$

**La razón.** Dividimos. Un factor $h$ y un factor $\lambda$ se cancelan:

$$\frac{E_{\text{fotón}}}{E_{\text{electrón}}}=\frac{hc}\lambda\cdot\frac{2m_e\lambda^2}{h^2}=\left(\frac{2m_ec}{h}\right)\lambda$$

**Comprobación.** $h/(m_ec)\approx2{,}4\times10^{-12}\un{m}$ es la longitud de onda de Compton, así que la razón no tiene unidades. Para $\lambda=0{,}1\un{nm}$, el tamaño de un átomo, el fotón necesita $12{,}4\un{keV}$ y el electrón solo $150\un{eV}$. Ese electrón es lento frente a la luz, y por eso vale $p^2/2m_e$.

**Error común.** Olvidar el 2 de la energía cinética. Las otras opciones no son cocientes sin unidades.
