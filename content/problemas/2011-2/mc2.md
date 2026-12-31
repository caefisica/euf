---
title: Péndulo con y sin roce viscoso
topics: [oscilaciones]
---

# pt

Um pêndulo simples consiste de uma massa $m$ pendurada a partir de um ponto fixo por uma barra estreita de massa desprezível, inextensível, de comprimento $l$. Seja $g$ a aceleração da gravidade local e $\theta$ o ângulo entre o pêndulo e a direção vertical. No que segue, faça sempre a aproximação de pequenos ângulos.

(a) Escreva a equação de movimento desprezando o atrito. Obtenha a frequência natural $\omega$ do pêndulo.

(b) Determine $\theta(t)$ para as seguintes condições iniciais: $\theta(0)=0$ e $\dfrac{d\theta}{dt}(0)=\Omega$.

(c) Escreva a equação do movimento do pêndulo na presença de uma força de atrito viscoso dada por $F_R=2m\sqrt{gl}\,\dfrac{d\theta}{dt}$.

(d) Na situação do item (c), determine $\theta(t)$ para as seguintes condições iniciais: $\theta(0)=\theta_0$ e $\dfrac{d\theta}{dt}(0)=0$.

# es

Un péndulo simple consiste en una masa $m$ que cuelga de un punto fijo mediante una barra delgada de masa despreciable, inextensible, de longitud $l$. Sea $g$ la aceleración de la gravedad local y $\theta$ el ángulo entre el péndulo y la dirección vertical. En lo que sigue, usa siempre la aproximación de ángulos pequeños.

(a) Escribe la ecuación de movimiento sin considerar el roce. Obtén la frecuencia natural $\omega$ del péndulo.

(b) Determina $\theta(t)$ para las siguientes condiciones iniciales: $\theta(0)=0$ y $\dfrac{d\theta}{dt}(0)=\Omega$.

(c) Escribe la ecuación de movimiento del péndulo en presencia de una fuerza de roce viscoso dada por $F_R=2m\sqrt{gl}\,\dfrac{d\theta}{dt}$.

(d) En la situación de (c), determina $\theta(t)$ para las siguientes condiciones iniciales: $\theta(0)=\theta_0$ y $\dfrac{d\theta}{dt}(0)=0$.

# pistas

(a) La aceleración tangencial es $l\ddot\theta$. Usa $\sin\theta\approx\theta$.

(b) La solución general es $A\cos\omega t+B\sin\omega t$.

(c) El roce se opone a la velocidad. Escribe $\sqrt{g/l}$ como $\omega$.

(d) Prueba $\theta=e^{\lambda t}$. Si las dos raíces son iguales, la segunda solución es $t\,e^{\lambda t}$.

# resultados

(a) $\ddot\theta+\dfrac gl\,\theta=0$, con $\omega=\sqrt{\dfrac gl}$

(b) $\theta(t)=\dfrac\Omega\omega\sin\omega t$

(c) $\ddot\theta+2\omega\dot\theta+\omega^2\theta=0$

(d) $\theta(t)=\theta_0(1+\omega t)\,e^{-\omega t}$

# solución

(a) **Segunda ley en la dirección tangencial.**

$$ml\ddot\theta=-mg\sin\theta\approx-mg\theta$$

$$\ddot\theta+\frac gl\,\theta=0\;\Rightarrow\;\omega=\sqrt{\frac gl}$$

(b) **Solución general.**

$$\theta(t)=A\cos\omega t+B\sin\omega t$$

**Condiciones.** $\theta(0)=A=0$ y $\dot\theta(0)=B\omega=\Omega$:

$$\theta(t)=\frac\Omega\omega\sin\omega t=\Omega\sqrt{\frac lg}\,\sin\bigg(\sqrt{\frac gl}\,t\bigg)$$

(c) **Con roce.** La fuerza se opone al movimiento:

$$ml\ddot\theta=-mg\theta-2m\sqrt{gl}\,\dot\theta$$

Se divide por $ml$, con $\sqrt{gl}/l=\sqrt{g/l}=\omega$:

$$\ddot\theta+2\omega\dot\theta+\omega^2\theta=0$$

(d) **Raíces.** Con $\theta=e^{\lambda t}$:

$$\lambda^2+2\omega\lambda+\omega^2=(\lambda+\omega)^2=0\;\Rightarrow\;\lambda=-\omega$$

La raíz es doble: es el amortiguamiento crítico.

$$\theta(t)=(A+Bt)\,e^{-\omega t}$$

**Condiciones.** $\theta(0)=A=\theta_0$. La derivada en $t=0$ es $B-\omega A=0$, así que $B=\omega\theta_0$:

$$\theta(t)=\theta_0(1+\omega t)\,e^{-\omega t}$$

El péndulo vuelve a la vertical sin oscilar.
