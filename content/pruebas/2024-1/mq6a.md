---
title: Un pozo infinito que se ensancha de golpe hasta 2a
topics: [potenciales-1d, formalismo]
paper: true
---
# pt
Considere uma partícula de massa $m$ movendo-se em uma dimensão sob a ação de um potencial do tipo poço infinito,

$$V(x)=\begin{cases}0,&|x|<a/2\\\infty,&|x|\ge a/2\end{cases}$$

sendo $a$ uma constante positiva com unidades de distância. A autofunção de energia para o estado fundamental desse problema é dada por

$$\psi_0(x)=\begin{cases}\sqrt{\frac2a}\cos\left(\frac{\pi x}{a}\right),&|x|<a/2\\0,&|x|\ge a/2\end{cases}$$

Suponha que essa partícula esteja no estado fundamental do sistema. Imagine agora que aumentemos instantaneamente a largura do poço para $2a$, mantendo sua forma simétrica com relação à origem. Como esse processo é rápido, a função de onda permanece inalterada. Qual é a probabilidade de encontrarmos a partícula no estado fundamental do novo poço?

Dados:

$$\int\cos(x)\cos(x/2)\,dx=\sen(x/2)+\sen(3x/2)/3$$

- [x] $\left(8/3\pi\right)^2$
- [ ] $\left(4\sqrt2/3\pi\right)^2$
- [ ] $0$
- [ ] $1$
- [ ] $\left(4/3\pi\right)^2$

# es
Considera una partícula de masa $m$ que se mueve en una dimensión bajo la acción de un potencial de tipo pozo infinito,

$$V(x)=\begin{cases}0,&|x|<a/2\\\infty,&|x|\ge a/2\end{cases}$$

donde $a$ es una constante positiva con unidades de distancia. La autofunción de energía del estado fundamental de este problema es

$$\psi_0(x)=\begin{cases}\sqrt{\frac2a}\cos\left(\frac{\pi x}{a}\right),&|x|<a/2\\0,&|x|\ge a/2\end{cases}$$

Supón que la partícula está en el estado fundamental del sistema. Imagina ahora que aumentamos instantáneamente el ancho del pozo hasta $2a$, de modo que sigue siendo simétrico respecto del origen. Como el proceso es rápido, la función de onda no cambia. ¿Cuál es la probabilidad de encontrar la partícula en el estado fundamental del nuevo pozo?

Datos:

$$\int\cos(x)\cos(x/2)\,dx=\sen(x/2)+\sen(3x/2)/3$$

# pistas
1. La probabilidad es $|c|^2$, donde $c$ es la proyección del estado sobre el fundamental del pozo nuevo.
2. Para escribir el fundamental nuevo, cambia $a$ por $2a$ en $\psi_0$, también en la constante de normalización.
3. La función de onda vale cero fuera de $|x|<a/2$. Eso fija los límites de la integral.

# errores

1. Usa $\sqrt{1/a}$ para las dos funciones. Es la constante del pozo nuevo; la del pozo original es $\sqrt{2/a}$.
2. Los estados de un mismo pozo son ortogonales, pero estos son de pozos distintos. Las dos funciones son positivas en $|x|<a/2$, y su integral no se anula.
3. La función de onda no cambia, pero ya no es el estado fundamental: el del pozo nuevo es más ancho.
4. Integra solo la mitad del intervalo, de $0$ a $a/2$. La amplitud queda en la mitad y la probabilidad, en la cuarta parte.

# solución
La probabilidad de encontrar un estado es el cuadrado de la proyección de la función de onda sobre él. La función de onda sigue siendo $\psi_0$, y el estado que buscamos es el fundamental del pozo nuevo.

**Fundamental del pozo nuevo.** Es la misma función, con $2a$ en el lugar de $a$:

$$\phi_0(x)=\sqrt{\frac{2}{2a}}\cos\left(\frac{\pi x}{2a}\right)$$

**Proyección.** $\psi_0$ vale cero fuera de $|x|<a/2$, así que basta integrar ahí:

$$c=\int_{-a/2}^{a/2}\phi_0\psi_0\,\dd x$$

El producto de las constantes es $\sqrt{\frac1a}\sqrt{\frac2a}=\frac{\sqrt2}{a}$. Cambiamos a $u=\pi x/a$, con $\dd x=\frac a\pi\,\dd u$ y límites $\pm\pi/2$:

$$c=\frac{\sqrt2}{\pi}\int_{-\pi/2}^{\pi/2}\cos u\cos\frac u2\,\dd u$$

**Integral.** La primitiva dada es impar, así que entre $-\pi/2$ y $\pi/2$ vale el doble que en $\pi/2$. Los dos senos valen $\frac{\sqrt2}{2}$:

$$2\left(\sen\frac\pi4+\frac13\sen\frac{3\pi}4\right)=2\cdot\frac{\sqrt2}{2}\cdot\frac43=\frac{4\sqrt2}{3}$$

Entonces

$$c=\frac{\sqrt2}{\pi}\cdot\frac{4\sqrt2}{3}=\frac{8}{3\pi}$$

$$P=c^2=\left(\frac{8}{3\pi}\right)^2\approx0{,}72$$

**Comprobación.** La probabilidad es menor que 1, porque el estado ya no es una autofunción. El resto se reparte entre los estados excitados del pozo nuevo.

**Error común.** Usar $\sqrt{2/a}$ también para el pozo nuevo. Saldría $c=8\sqrt2/(3\pi)>1$, que es imposible.
