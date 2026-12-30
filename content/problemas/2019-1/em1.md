---
title: Capacitor con carga libre dentro del dieléctrico
topics: [electrostatica, materiales]
---

# pt

Um capacitor de placas paralelas condutoras tem suas duas placas perpendiculares à direção $z$. Uma das placas, localizada em $z=0$, tem um potencial elétrico $V=0$, enquanto a outra placa, localizada em $z=d$, tem um potencial elétrico $V=V_0$, onde $V_0$ é uma constante. No espaço entre as placas, preenchido por um dielétrico com permissividade elétrica $\epsilon$, a densidade de carga elétrica livre é dada por

$$\rho_F(z)=\rho_0\,e^{-\alpha z},$$

onde $\rho_0$ e $\alpha$ são constantes. Despreze os efeitos de borda.

(a) Mostre que o potencial entre as placas é da forma

$$V(z)=A+Bz-\frac{\rho_0}{\epsilon\alpha^2}\,e^{-\alpha z},$$

onde $A$ e $B$ são constantes.

(b) Determine as constantes $A$ e $B$ a partir das condições de contorno.

(c) Determine o **vetor** campo elétrico entre as placas.

# es

Un capacitor de placas paralelas conductoras tiene sus dos placas perpendiculares a la dirección $z$. Una placa, en $z=0$, tiene potencial eléctrico $V=0$. La otra, en $z=d$, tiene potencial $V=V_0$, donde $V_0$ es una constante. El espacio entre las placas está lleno de un dieléctrico de permitividad eléctrica $\epsilon$, con una densidad de carga eléctrica libre

$$\rho_F(z)=\rho_0\,e^{-\alpha z},$$

donde $\rho_0$ y $\alpha$ son constantes. Desprecia los efectos de borde.

(a) Muestra que el potencial entre las placas tiene la forma

$$V(z)=A+Bz-\frac{\rho_0}{\epsilon\alpha^2}\,e^{-\alpha z},$$

donde $A$ y $B$ son constantes.

(b) Determina las constantes $A$ y $B$ con las condiciones de frontera.

(c) Determina el **vector** campo eléctrico entre las placas.

# pistas

(a) Combina $\nabla\cdot\vec D=\rho_F$ con $\vec D=\epsilon\vec E$ y $\vec E=-\nabla V$.

(b) Son dos condiciones: $V(0)=0$ y $V(d)=V_0$.

(c) $V$ depende solo de $z$, así que $\vec E=-\dfrac{dV}{dz}\hat z$.

# resultados

(a) Tu demostración debe llegar a $\dfrac{d^2V}{dz^2}=-\dfrac{\rho_0}\epsilon e^{-\alpha z}$ e integrar dos veces.

(b) Las constantes son:

$$A=\frac{\rho_0}{\epsilon\alpha^2}$$

$$B=\frac{V_0}d-\frac{\rho_0}{\epsilon\alpha^2d}\left(1-e^{-\alpha d}\right)$$

(c) El campo es:

$$\begin{aligned}\vec E=\Big[&\frac{\rho_0(1-e^{-\alpha d})}{\epsilon\alpha^2d}\\&-\frac{V_0}d-\frac{\rho_0}{\epsilon\alpha}e^{-\alpha z}\Big]\hat z\end{aligned}$$

# solución

(a) **Ecuación de Poisson.** La ley de Gauss en un dieléctrico es $\nabla\cdot\vec D=\rho_F$, con $\vec D=\epsilon\vec E$ y $\vec E=-\nabla V$. Como $\epsilon$ es uniforme:

$$\nabla^2V=-\frac{\rho_F}\epsilon$$

Sin efectos de borde, $V$ depende solo de $z$:

$$\frac{d^2V}{dz^2}=-\frac{\rho_0}\epsilon e^{-\alpha z}$$

Integramos una vez:

$$\frac{dV}{dz}=B+\frac{\rho_0}{\epsilon\alpha}e^{-\alpha z}$$

Y otra vez:

$$V(z)=A+Bz-\frac{\rho_0}{\epsilon\alpha^2}e^{-\alpha z}$$

(b) **En $z=0$.** El potencial es cero:

$$0=A-\frac{\rho_0}{\epsilon\alpha^2}\;\Rightarrow\;A=\frac{\rho_0}{\epsilon\alpha^2}$$

**En $z=d$.** El potencial es $V_0$:

$$V_0=\frac{\rho_0}{\epsilon\alpha^2}+Bd-\frac{\rho_0}{\epsilon\alpha^2}e^{-\alpha d}$$

Despejamos $B$:

$$B=\frac{V_0}d-\frac{\rho_0}{\epsilon\alpha^2d}\left(1-e^{-\alpha d}\right)$$

(c) Usamos la derivada de la parte (a):

$$\vec E=-\frac{dV}{dz}\hat z=-\left[B+\frac{\rho_0}{\epsilon\alpha}e^{-\alpha z}\right]\hat z$$

Reemplazamos $B$:

$$\begin{aligned}\vec E=\Big[&\frac{\rho_0(1-e^{-\alpha d})}{\epsilon\alpha^2d}\\&-\frac{V_0}d-\frac{\rho_0}{\epsilon\alpha}e^{-\alpha z}\Big]\hat z\end{aligned}$$

**Comprobación.** Sin carga libre, $\rho_0=0$, queda $\vec E=-\frac{V_0}d\hat z$: el campo uniforme de un capacitor, que va de la placa de mayor potencial a la de menor.
