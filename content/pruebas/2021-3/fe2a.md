---
title: Número medio de partículas en un gas de red
topics: [ensembles]
paper: true
---
# pt
Um "gás de rede" interagente, em que um certo volume é discretizado em $V$ células que podem ser ocupadas por partículas, tem sua grande função de partição dada por

$$\Xi=\left(1+z+z^2e^{-\beta\delta}\right)^V,$$

em que $\beta^{-1}=\kB T$, $\delta$ é uma energia característica e $z=e^{\beta\mu}$ é a fugacidade, sendo $T$ a temperatura e $\mu$ o potencial químico. Calcule o número médio $\langle N\rangle$ de partículas no sistema em função de $V$, $\delta$, $T$ e $z$.

- [x] $\langle N\rangle=\dfrac{z\left(1+2ze^{-\beta\delta}\right)}{1+z+z^2e^{-\beta\delta}}\,V$
- [ ] $\langle N\rangle=\dfrac{z\left(1+e^{-\beta\delta}+2ze^{-2\beta\delta}\right)}{1+ze^{-\beta\delta}+z^2e^{-2\beta\delta}}\,V$
- [ ] $\langle N\rangle=\dfrac{1+2ze^{-\beta\delta}}{1+z+z^2e^{-\beta\delta}}\,V$
- [ ] $\langle N\rangle=\dfrac{1+e^{-\beta\delta}+2ze^{-2\beta\delta}}{1+ze^{-\beta\delta}+z^2e^{-2\beta\delta}}\,V$
- [ ] $\langle N\rangle=\dfrac{ze^{-\beta\delta}}{1+ze^{-\beta\delta}}\,V$

# es
Un "gas de red" con interacción, en el que cierto volumen se divide en $V$ celdas que pueden ser ocupadas por partículas, tiene la gran función de partición

$$\Xi=\left(1+z+z^2e^{-\beta\delta}\right)^V,$$

donde $\beta^{-1}=\kB T$, $\delta$ es una energía característica y $z=e^{\beta\mu}$ es la fugacidad, con $T$ la temperatura y $\mu$ el potencial químico. Calcula el número medio $\langle N\rangle$ de partículas en el sistema en función de $V$, $\delta$, $T$ y $z$.

# pistas
1. La gran función de partición es una suma de términos $z^N$ con sus pesos. ¿Qué derivada hace bajar el exponente $N$?
2. Usa $\langle N\rangle=z\,\dfrac{\partial\ln\Xi}{\partial z}$, con $\beta$ fijo.

# errores

1. El denominador no es el paréntesis de $\Xi$. Además, con $z$ pequeño da $z(1+e^{-\beta\delta})V$, y una partícula sola en su celda no tiene el factor $e^{-\beta\delta}$.
2. Olvida el factor $z$ delante de la derivada. Con $z\to0$ daría $\mean N=V$, cuando el sistema debe quedar vacío.
3. Olvida el factor $z$ delante de la derivada, y el denominador no es el paréntesis de $\Xi$. Con $z\to0$ el sistema no quedaría vacío.
4. Corresponde a celdas con una partícula como máximo y energía $\delta$. Aquí caben dos, y $\delta$ solo aparece cuando están las dos.

# solución
La gran función de partición suma sobre todos los números de partículas $N$, con peso $z^N$:

$$\Xi=\sum_Nz^NQ_N$$

Aquí $Q_N$ es la función de partición con $N$ partículas, que no depende de $z$. La probabilidad de tener $N$ partículas es $z^NQ_N/\Xi$.

**El promedio como derivada.** Derivar $z^N$ respecto a $z$ baja el factor $N$, y multiplicar por $z$ repone la potencia:

$$z\,\frac{\partial}{\partial z}z^N=Nz^N$$

El número medio es entonces

$$\langle N\rangle=\frac1\Xi\sum_NNz^NQ_N=\frac z\Xi\,\frac{\partial\Xi}{\partial z}$$

$$\langle N\rangle=z\,\frac{\partial\ln\Xi}{\partial z}$$

La derivada se hace con $\beta$ fijo.

**El logaritmo.** El exponente $V$ sale como factor:

$$\ln\Xi=V\ln\left(1+z+z^2e^{-\beta\delta}\right)$$

**La derivada.** La del logaritmo es la derivada de lo de adentro dividida entre lo de adentro:

$$\frac{\partial\ln\Xi}{\partial z}=V\,\frac{1+2ze^{-\beta\delta}}{1+z+z^2e^{-\beta\delta}}$$

Al multiplicar por $z$,

$$\langle N\rangle=\frac{z\left(1+2ze^{-\beta\delta}\right)}{1+z+z^2e^{-\beta\delta}}\,V$$

**Comprobación.** Cada celda puede tener 0, 1 o 2 partículas, con pesos $1$, $z$ y $z^2e^{-\beta\delta}$. El promedio por celda es

$$\frac{0\cdot1+1\cdot z+2\cdot z^2e^{-\beta\delta}}{1+z+z^2e^{-\beta\delta}},$$

el mismo resultado. Con $z\to\infty$ tiende a 2, la celda llena.

**Error común.** Olvidar el factor $z$ delante de la derivada. Con $z\to0$ eso daría $\langle N\rangle=V$, cuando el sistema debe quedar vacío.
