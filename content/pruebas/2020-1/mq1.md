---
title: Reflexión y transmisión en una barrera
topics: [potenciales-1d]
paper: false
---
# pt
Considere uma partícula de energia total $E$ incidindo sobre uma barreira de potencial dada por

$$V(x)=\begin{cases}|V_0|,&\text{para }0<x<a.\\0,&\text{para }x<0\text{ ou }x>a.\end{cases}$$

Analise as três afirmações seguintes sobre este caso físico e escolha abaixo a alternativa correta.

I. A partícula tem probabilidade um de ser refletida pela barreira para qualquer valor de energia que seja menor do que a altura da barreira $(E<|V_0|)$.
II. A partícula tem probabilidade um de ser transmitida através da barreira para qualquer valor de energia maior do que a altura da barreira $(E>|V_0|)$.
III. Quando $E>|V_0|$, observa-se que há valores específicos de energia para os quais a partícula tem probabilidade zero de ser refletida.

- [x] Apenas a afirmação III está correta.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] Nenhuma das afirmações está correta.

# es
Considera una partícula de energía total $E$ que incide sobre una barrera de potencial dada por

$$V(x)=\begin{cases}|V_0|,&\text{para }0<x<a.\\0,&\text{para }x<0\text{ o }x>a.\end{cases}$$

Analiza las tres afirmaciones siguientes sobre este caso físico y elige la alternativa correcta.

I. La partícula tiene probabilidad uno de ser reflejada por la barrera para cualquier energía menor que la altura de la barrera $(E<|V_0|)$.
II. La partícula tiene probabilidad uno de ser transmitida a través de la barrera para cualquier energía mayor que la altura de la barrera $(E>|V_0|)$.
III. Cuando $E>|V_0|$, hay valores específicos de energía para los cuales la partícula tiene probabilidad cero de ser reflejada.

- [x] Solo la afirmación III es correcta.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Ninguna de las afirmaciones es correcta.

# pistas
1. Las dos primeras afirmaciones describen a una partícula clásica. ¿Qué cambia para una onda?
2. Con $E<|V_0|$ la función de onda decae dentro de la barrera, pero la barrera tiene ancho finito.
3. Con $E>|V_0|$ hay ondas reflejadas en $x=0$ y en $x=a$. Piensa en cómo interfieren, igual que la luz en una lámina delgada.

# errores

1. La I es falsa: aunque $E<|V_0|$, la partícula puede atravesar la barrera por efecto túnel. Y la III es verdadera.
2. La II es falsa: aunque $E>|V_0|$, parte de la onda se refleja en los bordes, salvo en energías especiales. Y la III es verdadera.
3. Las dos describen a una partícula clásica. En la cuántica hay efecto túnel con $E<|V_0|$ y reflexión con $E>|V_0|$.
4. La III es verdadera. Cuando en el ancho de la barrera cabe un número entero de medias ondas, las reflexiones de los dos bordes se cancelan.

# solución
Miramos las tres zonas: antes de la barrera $(x<0)$, dentro $(0<x<a)$ y después $(x>a)$. La función de onda y su derivada son continuas en $x=0$ y en $x=a$.

**I es falsa.** Con $E<|V_0|$, la ecuación de Schrödinger dentro de la barrera es

$$\psi''=\kappa^2\psi,\qquad\kappa=\frac{\sqrt{2m(|V_0|-E)}}{\hbar}$$

Sus soluciones son exponenciales reales, $e^{\pm\kappa x}$. La función de onda se hace pequeña dentro de la barrera, pero como el ancho $a$ es finito, llega a $x=a$ con un valor distinto de cero y sigue como onda libre. Hay una probabilidad de transmisión mayor que cero: es el efecto túnel. La reflexión no llega a uno.

**II es falsa.** Con $E>|V_0|$ hay ondas a los dos lados y dentro. El número de onda vale

$$k_1=\frac{\sqrt{2mE}}{\hbar}\ \text{fuera},\qquad k_2=\frac{\sqrt{2m(E-|V_0|)}}{\hbar}\ \text{dentro}$$

Como $k_1\neq k_2$, en cada borde se refleja una parte de la onda, igual que la luz al cambiar de medio. En general la transmisión es menor que uno.

**III es verdadera.** Empalmar $\psi$ y $\psi'$ en los dos bordes da la transmisión conocida de la barrera rectangular:

$$T=\left[1+\frac{V_0^2\sen^2(k_2a)}{4E(E-|V_0|)}\right]^{-1}$$

La reflexión es $1-T$. Es cero cuando el seno se anula, y eso ocurre si

$$k_2a=n\pi,\qquad n=1,2,3,\dots$$

Reemplazamos $k_2$ y despejamos la energía:

$$\frac{2m(E-|V_0|)}{\hbar^2}=\frac{n^2\pi^2}{a^2}$$

$$E=|V_0|+\frac{n^2\pi^2\hbar^2}{2ma^2}$$

Son valores específicos, como dice la afirmación. En ellos caben $n$ medias ondas en la barrera, y las ondas reflejadas en $x=0$ y en $x=a$ se cancelan.

**Comprobación.** Si $E\gg|V_0|$, la fracción de la fórmula tiende a cero y $T\to1$ para cualquier ancho. Es el caso clásico: la partícula casi no nota la barrera.

**Error común.** Aceptar I y II. Son correctas para una partícula clásica, que siempre rebota si le falta energía y siempre pasa si le sobra. Una onda hace las dos cosas a la vez.
