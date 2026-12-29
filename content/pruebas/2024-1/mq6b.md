---
title: Un pozo infinito que se ensancha de golpe hasta 3a
topics: [potenciales-1d, formalismo]
paper: true
flawed: true
---
# pt
Considere uma partícula de massa $m$ movendo-se em uma dimensão sob a ação de um potencial do tipo poço infinito,

$$V(x)=\begin{cases}0,&|x|<a/2\\\infty,&|x|\ge a/2\end{cases}$$

sendo $a$ uma constante positiva com unidades de distância. A autofunção de energia para o estado fundamental desse problema é dada por

$$\psi_0(x)=\begin{cases}\sqrt{\frac2a}\cos\left(\frac{\pi x}{a}\right),&|x|<a/2\\0,&|x|\ge a/2\end{cases}$$

Suponha que essa partícula esteja no estado fundamental do sistema. Imagine agora que aumentemos instantaneamente a largura do poço para $3a$, mantendo sua forma simétrica com relação à origem. Como esse processo é rápido, a função de onda permanece inalterada. Qual é a probabilidade de encontrarmos a partícula no estado fundamental do novo poço?

Dados:

$$\begin{aligned}&\int\cos(x)\cos(x/3)\,dx\\&\quad=3\sen(2x/3)/4+3\sen(4x/3)/8\end{aligned}$$

- [x] $\left(9\sqrt6/8\pi\right)^2$
- [ ] $\left(3\sqrt6/8\pi\right)^2$
- [ ] $0$
- [ ] $1$
- [ ] $\left(\sqrt6/8\pi\right)^2$

# es
Considera una partícula de masa $m$ que se mueve en una dimensión bajo la acción de un potencial de tipo pozo infinito,

$$V(x)=\begin{cases}0,&|x|<a/2\\\infty,&|x|\ge a/2\end{cases}$$

donde $a$ es una constante positiva con unidades de distancia. La autofunción de energía del estado fundamental de este problema es

$$\psi_0(x)=\begin{cases}\sqrt{\frac2a}\cos\left(\frac{\pi x}{a}\right),&|x|<a/2\\0,&|x|\ge a/2\end{cases}$$

Supón que la partícula está en el estado fundamental del sistema. Imagina ahora que aumentamos instantáneamente el ancho del pozo hasta $3a$, de modo que sigue siendo simétrico respecto del origen. Como el proceso es rápido, la función de onda no cambia. ¿Cuál es la probabilidad de encontrar la partícula en el estado fundamental del nuevo pozo?

Datos:

$$\begin{aligned}&\int\cos(x)\cos(x/3)\,dx\\&\quad=3\sen(2x/3)/4+3\sen(4x/3)/8\end{aligned}$$

# pistas
1. La probabilidad es $|c|^2$, donde $c$ es la proyección del estado sobre el fundamental del pozo nuevo.
2. Para escribir el fundamental nuevo, cambia $a$ por $3a$ en $\psi_0$, también en la constante de normalización.
3. La función de onda vale cero fuera de $|x|<a/2$. Eso fija los límites de la integral.

# errores

1. Sale, con la misma normalización que la respuesta oficial, si se usa solo el segundo término de la integral dada y se olvida el primero.
2. Los estados de un mismo pozo son ortogonales, pero estos son de pozos distintos. Las dos funciones son positivas en $|x|<a/2$, y su integral no se anula.
3. La función de onda no cambia, pero ya no es el estado fundamental: el del pozo nuevo es más ancho.
4. Vale cerca de $0{,}01$. Las dos funciones son positivas y tienen su máximo en el centro, así que se parecen mucho más que eso.

# solución
La probabilidad de encontrar un estado es el cuadrado de la proyección de la función de onda sobre él. La función de onda sigue siendo $\psi_0$, y el estado que buscamos es el fundamental del pozo nuevo.

**Fundamental del pozo nuevo.** Es la misma función, con $3a$ en el lugar de $a$:

$$\phi_0(x)=\sqrt{\frac{2}{3a}}\cos\left(\frac{\pi x}{3a}\right)$$

**Proyección.** $\psi_0$ vale cero fuera de $|x|<a/2$, así que basta integrar ahí:

$$c=\int_{-a/2}^{a/2}\phi_0\psi_0\,\dd x$$

El producto de las constantes es $\sqrt{\frac{2}{3a}}\sqrt{\frac2a}=\frac{2}{\sqrt3\,a}$. Cambiamos a $u=\pi x/a$, con $\dd x=\frac a\pi\,\dd u$ y límites $\pm\pi/2$:

$$c=\frac{2}{\sqrt3\,\pi}\int_{-\pi/2}^{\pi/2}\cos u\cos\frac u3\,\dd u$$

**Integral.** La primitiva dada es impar, así que entre $-\pi/2$ y $\pi/2$ vale el doble que en $\pi/2$. Los dos senos valen $\frac{\sqrt3}{2}$:

$$2\left(\frac34\sen\frac\pi3+\frac38\sen\frac{2\pi}3\right)=2\cdot\frac{\sqrt3}{2}\cdot\frac98=\frac{9\sqrt3}{8}$$

Entonces

$$c=\frac{2}{\sqrt3\,\pi}\cdot\frac{9\sqrt3}{8}=\frac{9}{4\pi}$$

$$P=c^2=\left(\frac{9}{4\pi}\right)^2\approx0{,}51$$

**Un detalle del enunciado.** Ninguna opción impresa da este valor, que también está [demostrado en Lean](https://github.com/caefisica/lean/blob/master/Caefisica/QuantumMechanics/InfiniteWell.lean). La respuesta oficial es $(9\sqrt6/8\pi)^2\approx0{,}77$, y parece un error de la prueba. Se obtiene si el pozo nuevo se normaliza con $\sqrt{2/(2a)}$, la constante de un pozo de ancho $2a$, en lugar de $\sqrt{2/(3a)}$:

$$\frac{\sqrt2}{\pi}\cdot\frac{9\sqrt3}{8}=\frac{9\sqrt6}{8\pi}$$

Marcamos la oficial porque es la que cuenta en la prueba. También es la más cercana al valor correcto: las otras son $0$, $1$ y dos menores que $0{,}1$.

**Comprobación.** Si el pozo se ensancha hasta $2a$, el mismo cálculo da $(8/3\pi)^2\approx0{,}72$. Con $3a$ el parecido entre las dos funciones es menor, así que la probabilidad tiene que bajar: $0{,}51$ cumple eso y $0{,}77$ no.
