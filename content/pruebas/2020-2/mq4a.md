---
title: Tres afirmaciones sobre una barrera de potencial
topics: [potenciales-1d]
paper: false
---
# pt
Considere uma partícula de massa $m$, em movimento confinado a uma dimensão, que incide com energia total $E$ sobre uma barreira de potencial genérica, ilustrada na figura abaixo.

```plot
alt: "Gráfico de V em função de x. O potencial é zero à esquerda, sobe até um patamar, sobe mais um pouco até o máximo V0 e volta a zero à direita. A energia E é uma reta horizontal que corta a barreira abaixo do patamar."
x: "*x*"
y: "*V*(*x*)"
xs: [0, 10]
ys: [0, 1.4]
size: [340, 170]
yticks: {1: "*V*_0"}
curves: [{points: [[0, 0], [1.6, 0], [2.4, 0.12], [3, 0.5], [3.5, 0.7], [4.2, 0.72], [4.8, 0.8], [5.4, 1], [6, 0.82], [6.6, 0.3], [7.2, 0.05], [7.8, 0], [9.8, 0]], smooth: true}, {points: [[0, 1], [5.4, 1]], dashed: true}, {points: [[0.2, 0.42], [2.88, 0.42]]}, {points: [[2.88, 0.42], [6.46, 0.42]], dashed: true}, {points: [[6.46, 0.42], [9.6, 0.42]]}]
labels: [{at: [9.4, 0.5], text: "*E*"}]
```

Analise as seguintes afirmações sobre esse sistema e identifique abaixo a alternativa correta.

I. A função de onda $\psi(x)$ da partícula e a sua derivada espacial de primeira ordem $\dd\psi/\dd x$ são contínuas em todos os pontos para um potencial suave como o ilustrado na figura. Contudo, se a barreira apresentar descontinuidades, tanto $\psi(x)$ quanto $\dd\psi/\dd x$ serão descontínuas nos pontos de descontinuidade do potencial.
II. Se a energia $E$ da partícula for maior do que a altura máxima da barreira ($E>V_0$), a partícula certamente atravessará a barreira, sem a possibilidade de ser refletida.
III. Se a energia da partícula for menor do que a altura máxima da barreira ($E<V_0$), o fenômeno de tunelamento quântico sempre pode acontecer e a sua probabilidade de ocorrer depende **unicamente** da diferença do valor da altura máxima da barreira e a energia da partícula ($V_0-E$), independente da forma do potencial $V(x)$.

- [x] Nenhuma das afirmações está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Todas as afirmações estão corretas.

# es
Una partícula de masa $m$, que se mueve en una dimensión, incide con energía total $E$ sobre una barrera de potencial genérica, como la de la figura.

```plot
alt: "Gráfico de V en función de x. El potencial es cero a la izquierda, sube hasta un escalón, sube un poco más hasta el máximo V0 y vuelve a cero a la derecha. La energía E es una recta horizontal que corta la barrera por debajo del escalón."
x: "*x*"
y: "*V*(*x*)"
xs: [0, 10]
ys: [0, 1.4]
size: [340, 170]
yticks: {1: "*V*_0"}
curves: [{points: [[0, 0], [1.6, 0], [2.4, 0.12], [3, 0.5], [3.5, 0.7], [4.2, 0.72], [4.8, 0.8], [5.4, 1], [6, 0.82], [6.6, 0.3], [7.2, 0.05], [7.8, 0], [9.8, 0]], smooth: true}, {points: [[0, 1], [5.4, 1]], dashed: true}, {points: [[0.2, 0.42], [2.88, 0.42]]}, {points: [[2.88, 0.42], [6.46, 0.42]], dashed: true}, {points: [[6.46, 0.42], [9.6, 0.42]]}]
labels: [{at: [9.4, 0.5], text: "*E*"}]
```

Analiza las siguientes afirmaciones sobre este sistema e identifica la alternativa correcta.

I. La función de onda $\psi(x)$ de la partícula y su primera derivada espacial $\dd\psi/\dd x$ son continuas en todos los puntos para un potencial suave como el de la figura. Sin embargo, si la barrera tiene discontinuidades, tanto $\psi(x)$ como $\dd\psi/\dd x$ serán discontinuas en los puntos de discontinuidad del potencial.
II. Si la energía $E$ de la partícula es mayor que la altura máxima de la barrera ($E>V_0$), la partícula atravesará la barrera con certeza, sin posibilidad de reflejarse.
III. Si la energía de la partícula es menor que la altura máxima de la barrera ($E<V_0$), el efecto túnel siempre puede ocurrir y su probabilidad depende **únicamente** de la diferencia entre la altura máxima de la barrera y la energía de la partícula ($V_0-E$), sin importar la forma del potencial $V(x)$.

- [x] Ninguna de las afirmaciones es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Todas las afirmaciones son correctas.

# pistas
1. En un escalón de potencial finito, ¿qué condiciones se usan para unir las soluciones de los dos lados?
2. Recuerda el escalón y la barrera rectangular con $E>V_0$. ¿El coeficiente de reflexión es siempre cero?
3. En la barrera rectangular, la transmisión contiene $\ee^{-2\kappa L}$. ¿De qué depende además de $V_0-E$?

# errores

1. La I es falsa: si el salto del potencial es finito, $\psi$ y su derivada siguen siendo continuas.
2. La II es falsa: aunque $E>V_0$, la onda puede reflejarse en parte donde el potencial cambia.
3. La III es falsa: la probabilidad también depende del ancho y de la forma de la barrera, por la integral de $\sqrt{2m[V(x)-E]}$.
4. Las tres son falsas. $\psi$ es continua aunque el potencial salte, puede haber reflexión con $E>V_0$, y el efecto túnel depende de la forma de la barrera.

# solución
**Afirmación I: falsa.** La primera parte es cierta y la segunda no. La ecuación de Schrödinger da la segunda derivada:

$$\frac{\dd^2\psi}{\dd x^2}=\frac{2m}{\hbar^2}\left[V(x)-E\right]\psi$$

Se integra en un intervalo pequeño alrededor de un punto $a$ donde $V$ da un salto finito:

$$\psi'(a+\varepsilon)-\psi'(a-\varepsilon)\allowbreak=\frac{2m}{\hbar^2}\int_{a-\varepsilon}^{a+\varepsilon}\left[V(x)-E\right]\psi\,\dd x$$

El integrando es finito, y el intervalo se encoge a cero. La integral tiende a cero, y $\psi'$ es continua. Si $\psi'$ existe en todo punto, $\psi$ también es continua. Lo que salta es $\psi''$. Por eso en un escalón se igualan $\psi$ y $\psi'$ a los dos lados.

**Afirmación II: falsa.** Una partícula clásica con $E>V_0$ pasa siempre. Una onda se refleja en parte cuando su número de onda cambia. En un escalón, por ejemplo,

$$R=\left(\frac{k_1-k_2}{k_1+k_2}\right)^2$$

Es mayor que cero siempre que $k_1\ne k_2$, aunque $E>V_0$. En algunas barreras la reflexión se anula para ciertas energías, pero no en general.

**Afirmación III: falsa.** El túnel sí puede ocurrir, pero su probabilidad no depende solo de $V_0-E$. Para una barrera suave, la aproximación semiclásica da

$$T\approx\exp\!\left[-\frac2\hbar\int_{x_1}^{x_2}\sqrt{2m\,[V(x)-E]}\,\dd x\right]$$

Los puntos $x_1$ y $x_2$ son donde la recta $E$ corta la barrera. Cuentan el ancho, la forma de $V(x)$ y la masa $m$.

Ninguna de las tres es correcta.

**Comprobación.** En una barrera rectangular de ancho $L$, la integral da $T\approx\ee^{-2\kappa L}$, con $\kappa=\sqrt{2m(V_0-E)}/\hbar$. Dos barreras con el mismo $V_0-E$ y anchos $L$ y $2L$ tienen transmisiones distintas.

**Un detalle.** La derivada $\psi'$ sí puede saltar si el potencial es infinito en un punto, como en una pared rígida o en una delta. La afirmación I habla de cualquier discontinuidad, y dice además que $\psi$ salta. Eso no pasa nunca.
