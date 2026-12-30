---
title: Oscilaciones en un potencial de cuarto grado
topics: [newton, oscilaciones]
---

# pt

Uma partícula de massa $m$ desenvolve movimento unidimensional sob ação do potencial abaixo ($c$ é uma constante)

$$U(x)=\frac12x^4-cx^2.$$

(a) Esboce os gráficos de $U(x)$ e dos respectivos espaços de fase ($\dot x$ versus $x$ para todas as energias possíveis) nos seguintes casos: *i)* $c>0$, *ii)* $c=0$ e *iii)* $c<0$.

(b) Por meio da energia total $E$, identifique todos os movimentos periódicos possíveis e seus respectivos pontos de inversão (onde a velocidade é nula) para cada um dos casos do item (a).

(c) Determine a dependência do período de oscilações com a energia total $E$ para $c=0$.

# es

Una partícula de masa $m$ tiene un movimiento unidimensional bajo la acción del potencial siguiente ($c$ es una constante)

$$U(x)=\frac12x^4-cx^2.$$

(a) Esboza las gráficas de $U(x)$ y de los espacios de fase correspondientes ($\dot x$ en función de $x$ para todas las energías posibles) en los siguientes casos: *i)* $c>0$, *ii)* $c=0$ y *iii)* $c<0$.

(b) A partir de la energía total $E$, identifica todos los movimientos periódicos posibles y sus puntos de retorno (donde la velocidad es nula) en cada uno de los casos de (a).

(c) Determina la dependencia del período de oscilación con la energía total $E$ para $c=0$.

# pistas

(a) Busca los puntos con $U'(x)=0$ y mira el signo de $U''$. Cada energía da una curva $\dot x=\pm\sqrt{2(E-U)/m}$.

(b) Resuelve $U(x)=E$ como una ecuación de segundo grado en $x^2$. ¿Qué soluciones son positivas?

(c) Escribe el período como una integral y usa $x=(2E)^{1/4}s$. La energía sale de la integral.

# resultados

(a) Tu esquema debe mostrar:

- $c>0$: dos mínimos en $x=\pm\sqrt c$, con $U=-c^2/2$, y un máximo en $x=0$. Curvas cerradas alrededor de cada mínimo, una curva en forma de ocho con $E=0$ y curvas que rodean los dos mínimos.
- $c=0$: un mínimo muy plano en $x=0$ y curvas cerradas a su alrededor.
- $c<0$: un mínimo en $x=0$ y curvas cerradas a su alrededor, casi elipses a baja energía.

(b) Los movimientos periódicos son:

- $c>0$ y $-c^2/2<E<0$: oscila en uno de los dos pozos, entre $\sqrt{c-\sqrt{c^2+2E}}$ y $\sqrt{c+\sqrt{c^2+2E}}$, o entre los valores opuestos.
- $c>0$ y $E>0$: oscila entre $\pm\sqrt{c+\sqrt{c^2+2E}}$.
- $c=0$ y $E>0$: oscila entre $\pm(2E)^{1/4}$.
- $c<0$ y $E>0$: oscila entre $\pm\sqrt{\sqrt{c^2+2E}-|c|}$.

(c) $T\propto E^{-1/4}$

# solución

(a) **Puntos críticos.**

$$U'(x)=2x^3-2cx=2x(x^2-c)$$

$$U''(x)=6x^2-2c$$

**Curvas de fase.** Para cada energía $E\geq U$:

$$\dot x=\pm\sqrt{\frac{2(E-U(x))}m}$$

Las curvas se recorren hacia la derecha en la mitad superior y hacia la izquierda en la inferior.

**Caso $c>0$.** Hay tres puntos críticos:

- $x=0$: $U''=-2c<0$, máximo con $U=0$.
- $x=\pm\sqrt c$: $U''=4c>0$, mínimos con $U=-c^2/2$.

![Arriba, U tiene dos mínimos en ±√c y un máximo en 0. Abajo, el diagrama de fase tiene curvas cerradas alrededor de cada mínimo, una curva gruesa en forma de ocho que pasa por el origen y una curva exterior que rodea todo](mc2-positivo.svg)

La curva gruesa es la de $E=0$.

**Caso $c=0$.** $U=x^4/2$ tiene un solo mínimo, en $x=0$, más plano que una parábola:

![Arriba, U es un pozo con el fondo muy plano. Abajo, el diagrama de fase tiene curvas cerradas alrededor del origen](mc2-cero.svg)

**Caso $c<0$.** $U=x^4/2+|c|x^2$ tiene un solo mínimo, en $x=0$. Cerca de él es casi una parábola:

![Arriba, U es un pozo parecido a una parábola. Abajo, el diagrama de fase tiene curvas cerradas alrededor del origen, casi elipses](mc2-negativo.svg)

(b) **Puntos de retorno.** Con $U(x)=E$:

$$x^4-2cx^2-2E=0$$

$$x^2=c\pm\sqrt{c^2+2E}$$

Solo sirven las soluciones con $x^2>0$.

**Caso $c>0$, $-c^2/2<E<0$.** La raíz es menor que $c$ y los dos signos sirven. La partícula oscila en un solo pozo:

$$\sqrt{c-\sqrt{c^2+2E}}\leq|x|\leq\sqrt{c+\sqrt{c^2+2E}}$$

**Caso $c>0$, $E>0$.** Solo sirve el signo $+$. Pasa por encima del máximo central:

$$|x|\leq\sqrt{c+\sqrt{c^2+2E}}$$

**Caso $c>0$, energías límite.** No hay movimiento periódico:

- Con $E=-c^2/2$, la partícula está en reposo en un mínimo.
- Con $E=0$, está en reposo en $x=0$ o recorre la curva en forma de ocho y tarda un tiempo infinito en llegar a $x=0$.

**Caso $c=0$, $E>0$.**

$$|x|\leq(2E)^{1/4}$$

**Caso $c<0$, $E>0$.** Con $c=-|c|$, solo sirve el signo $+$:

$$|x|\leq\sqrt{\sqrt{c^2+2E}-|c|}$$

(c) **Período.** Es cuatro veces el tiempo entre $x=0$ y el punto de retorno $x_m=(2E)^{1/4}$:

$$T=4\int_0^{x_m}\frac{dx}{\dot x}=4\sqrt{\frac m2}\int_0^{x_m}\frac{dx}{\sqrt{E-x^4/2}}$$

**Cambio de variable.** Con $x=x_ms$, $x^4/2=Es^4$:

$$T=4\sqrt{\frac m{2E}}\,(2E)^{1/4}\int_0^1\frac{ds}{\sqrt{1-s^4}}$$

$$T=\frac{4\sqrt m}{(2E)^{1/4}}\int_0^1\frac{ds}{\sqrt{1-s^4}}$$

La integral es un número, cerca de $1{,}31$. Toda la dependencia de la energía está fuera:

$$T\propto E^{-1/4}$$

A mayor energía, menor período. En el oscilador armónico no dependería de $E$.
