---
title: Difracción de fotones y de partículas en un cristal
topics: [moleculas, cuantos]
paper: true
---
# pt
O emprego de técnicas de difração permite a identificação da fase cristalina e dos parâmetros de rede de materiais sólidos cristalinos. Suponha que, em um dado material, a difração de Bragg de primeira ordem para espalhamento de fótons com energia $E$ ocorra em um ângulo $\theta_F$ entre a direção de incidência e certos planos cristalinos. No mesmo material e para os mesmos planos cristalinos, a difração de primeira ordem para o espalhamento de partículas de massa $m$ e mesma energia $E$ ocorre em um ângulo $\theta_P$.

A razão $\dfrac{\sen\theta_F}{\sen\theta_P}$ é:

- [x] $\sqrt{\dfrac{2mc^2}{E}}$
- [ ] $\sqrt{\dfrac{mc^2}{E}}$
- [ ] $\sqrt{\dfrac{E}{2mc^2}}$
- [ ] $\sqrt{\dfrac{E}{3mc^2}}$
- [ ] $\sqrt{\dfrac{E}{mc^2}}$

# es
Las técnicas de difracción permiten identificar la fase cristalina y los parámetros de red de los sólidos cristalinos. Supón que, en cierto material, la difracción de Bragg de primer orden para la dispersión de fotones con energía $E$ ocurre con un ángulo $\theta_F$ entre la dirección de incidencia y ciertos planos cristalinos. En el mismo material y para los mismos planos cristalinos, la difracción de primer orden para la dispersión de partículas de masa $m$ y la misma energía $E$ ocurre con un ángulo $\theta_P$.

La razón $\dfrac{\sen\theta_F}{\sen\theta_P}$ es:

# pistas
1. La ley de Bragg de primer orden es $2d\sen\theta=\lambda$. Los planos son los mismos en los dos casos.
2. La razón de los senos es la razón de las longitudes de onda.
3. Para los dos vale $\lambda=h/p$, pero el momento de un fotón es $E/c$ y el de una partícula no relativista es $\sqrt{2mE}$.

# errores

1. Pierde el $2$ de $p=\sqrt{2mE}$, que viene de $E=p^2/2m$.
2. Invierte la razón. La longitud de onda va con el inverso del momento, y el fotón es el que tiene menos momento.
3. Invierte la razón, y además pone un $3$ donde $E=p^2/2m$ da un $2$.
4. Invierte la razón y además pierde el $2$ de $p=\sqrt{2mE}$.

# solución
La ley de Bragg relaciona cada ángulo con una longitud de onda, y la relación de de Broglie, $\lambda=h/p$, la relaciona con la energía.

**Ley de Bragg.** En primer orden, con el ángulo medido desde los planos,

$$2d\sen\theta=\lambda$$

Aquí $d$ es la distancia entre los planos, la misma en los dos casos. Al dividir una ecuación entre la otra, $2d$ se cancela:

$$\frac{\sen\theta_F}{\sen\theta_P}=\frac{\lambda_F}{\lambda_P}$$

**Fotones.** Un fotón de energía $E$ tiene momento $p=E/c$:

$$\lambda_F=\frac{h}{E/c}=\frac{hc}{E}$$

**Partículas.** Con masa $m$ y energía cinética $E$ mucho menor que $mc^2$ vale $E=p^2/2m$, así que $p=\sqrt{2mE}$:

$$\lambda_P=\frac{h}{\sqrt{2mE}}$$

**La razón.** Dividir entre $\lambda_P$ es multiplicar por su inverso, y $h$ se cancela:

$$\frac{\lambda_F}{\lambda_P}=\frac{hc}{E}\cdot\frac{\sqrt{2mE}}{h}=\frac{c\sqrt{2mE}}{E}$$

Se mete $c/E$ dentro de la raíz, elevado al cuadrado:

$$\frac{\sen\theta_F}{\sen\theta_P}=\sqrt{\frac{2mEc^2}{E^2}}=\sqrt{\frac{2mc^2}{E}}$$

**Comprobación.** Para partículas no relativistas $E\ll mc^2$, y la razón es mucho mayor que 1. Con la misma energía, la longitud de onda del fotón es mucho mayor. Por ejemplo, con $E=100\un{eV}$ un fotón tiene $12{,}4\un{nm}$ y un electrón, $0{,}12\un{nm}$.

**Error común.** Invertir la razón, lo que da $\sqrt{E/2mc^2}$. La longitud de onda va con el inverso del momento, y el fotón es el que tiene menos momento.

**Un detalle del enunciado.** No dice que las partículas sean lentas. La respuesta oficial lo supone, al usar $E=p^2/2m$ con $E$ como energía cinética.
