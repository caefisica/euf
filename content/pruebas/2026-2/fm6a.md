---
title: Partículas que inciden sobre un escalón de potencial
topics: [cuantos]
paper: false
---
# pt
Um feixe de partículas de massa $m$ e energia $E$ incide, vindo da região $x<0$, sobre um degrau de potencial dado por

$$V(x)=\begin{cases}0,&x<0\\V_0>0,&x>0\end{cases}$$

Com relação à função de onda da partícula, considere as seguintes afirmações:

I\. Se $E<V_0$, a corrente transmitida através do degrau é nula.

II\. Se $E<V_0$, a densidade de probabilidade de detectar a partícula é nula em todas as posições $x>0$.

III\. Se $E>V_0$, a probabilidade de reflexão pelo degrau é nula.

Assinale a alternativa correta.

- [x] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] As afirmações I, II e III estão corretas.

# es
Un haz de partículas de masa $m$ y energía $E$ incide, desde la región $x<0$, sobre un escalón de potencial dado por

$$V(x)=\begin{cases}0,&x<0\\V_0>0,&x>0\end{cases}$$

Sobre la función de onda de la partícula, considera las siguientes afirmaciones:

I\. Si $E<V_0$, la corriente transmitida a través del escalón es cero.

II\. Si $E<V_0$, la densidad de probabilidad de detectar la partícula es cero en todas las posiciones $x>0$.

III\. Si $E>V_0$, la probabilidad de reflexión en el escalón es cero.

Marca la alternativa correcta.

- [x] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Las afirmaciones I, II y III son correctas.

# pistas
1. Escribe la forma de la función de onda en $x>0$ para $E<V_0$. ¿Es cero?
2. La corriente de probabilidad es $\dfrac\hbar m\operatorname{Im}(\psi^*\psi')$. ¿Cuánto da para una función real, salvo una constante?
3. Para $E>V_0$, el número de onda cambia al cruzar el escalón. ¿Qué le pasa a una onda cuando cambia de medio?

# errores
1. Trata la región $x>0$ como prohibida del todo. La función de onda entra y decae de forma exponencial, así que hay una probabilidad pequeña de encontrar la partícula ahí.
2. Es lo que haría una partícula clásica. En mecánica cuántica, el cambio de número de onda en el escalón refleja una parte del haz.
3. Confunde corriente nula con probabilidad nula. En $x>0$ la densidad decae con la distancia, pero no es cero; lo que es cero es el flujo.
4. Describe el caso clásico. La onda entra en la región prohibida y también se refleja en parte cuando $E>V_0$.

# solución
Resolvemos la ecuación de Schrödinger a cada lado del escalón y usamos que $\psi$ y $\psi'$ son continuas en $x=0$.

**$E<V_0$: función de onda en $x>0$.** La ecuación es $\psi''=\kappa^2\psi$, con $\kappa=\sqrt{2m(V_0-E)}/\hbar$. La solución que no crece sin límite es

$$\psi(x)=Ce^{-\kappa x},\qquad|\psi|^2=|C|^2e^{-2\kappa x}$$

La continuidad da $C\neq0$. La densidad de probabilidad en $x>0$ decae, pero no es cero: la afirmación II es **falsa**.

**$E<V_0$: corriente.** La corriente de probabilidad es

$$j=\frac\hbar m\operatorname{Im}\left(\psi^*\frac{\dd\psi}{\dd x}\right)=\frac\hbar m\operatorname{Im}\left(-\kappa|C|^2e^{-2\kappa x}\right)=0$$

El paréntesis es real, así que no tiene parte imaginaria. No hay corriente transmitida: la afirmación I es **verdadera**.

**$E>V_0$: reflexión.** Los números de onda son $k_1=\sqrt{2mE}/\hbar$ a la izquierda y $k_2=\sqrt{2m(E-V_0)}/\hbar$ a la derecha. Con una onda incidente de amplitud 1, una reflejada $r$ y una transmitida $t$, la continuidad en $x=0$ da

$$1+r=t,\qquad k_1(1-r)=k_2t$$

Reemplazamos $t$ en la segunda ecuación, $k_1-k_1r=k_2+k_2r$, y despejamos $r$:

$$r=\frac{k_1-k_2}{k_1+k_2},\qquad R=r^2=\left(\frac{k_1-k_2}{k_1+k_2}\right)^2$$

Como $k_1\neq k_2$, $R>0$: la afirmación III es **falsa**.

Solo la afirmación I es correcta.

**Comprobación.** Con $E<V_0$ la reflexión es total aunque la onda entre en $x>0$, igual que en la reflexión total interna de la luz. Con $E\gg V_0$, $k_2\to k_1$ y $R\to0$, el límite clásico.
