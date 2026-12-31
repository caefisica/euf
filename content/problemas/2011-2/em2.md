---
title: Capacitor esférico lleno de líquido hasta la mitad
topics: [materiales, electrostatica]
---

# pt

Um capacitor esférico isolado possui carga $+Q$ sobre o condutor interno (raio $r_a$) e carga $-Q$ sobre o condutor externo (raio $r_b$). A seguir, a metade inferior do volume entre os dois condutores é preenchida por um líquido de constante dielétrica relativa $K$, conforme indicado na seção reta da figura abaixo.

![Seção de duas esferas concêntricas de raios ra e rb. A metade inferior do espaço entre elas está cheia de um dielétrico K](em2-capacitor.svg)

(a) Calcule o módulo do campo elétrico no volume entre os dois condutores em função da distância $r$ ao centro do capacitor. Forneça respostas para a metade superior e para a metade inferior desse volume.

(b) Determine a densidade superficial de cargas livres sobre o condutor interno e sobre o condutor externo.

(c) Calcule a densidade superficial de cargas de polarização sobre as superfícies interna ($r_a$) e externa ($r_b$) do dielétrico.

(d) Qual é a densidade de carga de polarização sobre a superfície plana do dielétrico? Explique.

(e) Determine a capacitância do sistema.

# es

Un capacitor esférico aislado tiene carga $+Q$ en el conductor interno (radio $r_a$) y carga $-Q$ en el conductor externo (radio $r_b$). Luego, la mitad inferior del volumen entre los dos conductores se llena con un líquido de constante dieléctrica relativa $K$, como se indica en la sección de la figura.

![Sección de dos esferas concéntricas de radios ra y rb. La mitad inferior del espacio entre ellas está llena de un dieléctrico K](em2-capacitor.svg)

(a) Calcula el módulo del campo eléctrico en el volumen entre los dos conductores en función de la distancia $r$ al centro del capacitor. Da respuestas para la mitad superior y para la mitad inferior de ese volumen.

(b) Determina la densidad superficial de cargas libres en el conductor interno y en el conductor externo.

(c) Calcula la densidad superficial de cargas de polarización en las superficies interna ($r_a$) y externa ($r_b$) del dieléctrico.

(d) ¿Cuál es la densidad de carga de polarización en la superficie plana del dieléctrico? Explica.

(e) Determina la capacitancia del sistema.

# pistas

(a) El campo es radial, tangente a la superficie plana. ¿Qué componente de $\vec E$ es continua ahí? Aplica la ley de Gauss para $\vec D$ a una esfera de radio $r$.

(b) En un conductor, $\sigma=D_\perp$. $D$ no es igual en las dos mitades.

(c) $\sigma_p=\vec P\cdot\hat n$, con $\vec P=(K-1)\epsilon_0\vec E$ y $\hat n$ hacia fuera del dieléctrico.

(d) ¿Qué ángulo forman $\vec P$ y la normal a la superficie plana?

(e) Integra $E$ de $r_a$ a $r_b$ para hallar la diferencia de potencial.

# resultados

(a) $E=\dfrac Q{2\pi\epsilon_0(1+K)r^2}$ en las dos mitades

(b) En el conductor interno:

- arriba: $\dfrac Q{2\pi(1+K)r_a^2}$
- abajo: $\dfrac{KQ}{2\pi(1+K)r_a^2}$

En el externo, lo mismo con signo menos y $r_b$ en lugar de $r_a$.

(c) Tienen signos opuestos:

- en $r_a$: $-\dfrac{(K-1)Q}{2\pi(1+K)r_a^2}$
- en $r_b$: $+\dfrac{(K-1)Q}{2\pi(1+K)r_b^2}$

(d) Es cero. Tu respuesta debe decir que $\vec P$ es paralelo a esa superficie.

(e) $C=2\pi\epsilon_0(1+K)\,\dfrac{r_ar_b}{r_b-r_a}$

# solución

(a) **El mismo campo en las dos mitades.** El campo es radial, así que es tangente a la superficie plana. La componente tangencial de $\vec E$ es continua, y $E(r)$ vale lo mismo arriba y abajo.

**Ley de Gauss.** Con $D=\epsilon_0E$ arriba y $D=K\epsilon_0E$ abajo, en una esfera de radio $r$:

$$\epsilon_0E\cdot2\pi r^2+K\epsilon_0E\cdot2\pi r^2=Q$$

$$E(r)=\frac Q{2\pi\epsilon_0(1+K)r^2}$$

(b) **Conductor interno.** $\sigma=D$ en la superficie, con $r=r_a$:

$$\sigma_{arriba}=\epsilon_0E(r_a)=\frac Q{2\pi(1+K)r_a^2}$$

$$\sigma_{abajo}=K\epsilon_0E(r_a)=\frac{KQ}{2\pi(1+K)r_a^2}$$

**Conductor externo.** El campo llega a la superficie, y la carga es negativa:

$$\sigma_{arriba}'=-\frac Q{2\pi(1+K)r_b^2}$$

$$\sigma_{abajo}'=-\frac{KQ}{2\pi(1+K)r_b^2}$$

**Comprobación.** En el interno, $2\pi r_a^2(\sigma_{arriba}+\sigma_{abajo})=Q$.

(c) **Polarización.** $\vec P=(K-1)\epsilon_0\vec E$, radial hacia fuera:

$$P(r)=\frac{(K-1)Q}{2\pi(1+K)r^2}$$

**En $r_a$.** La normal que sale del dieléctrico apunta al centro, $\hat n=-\hat r$:

$$\sigma_p(r_a)=-\frac{(K-1)Q}{2\pi(1+K)r_a^2}$$

**En $r_b$.** Ahí $\hat n=+\hat r$:

$$\sigma_p(r_b)=+\frac{(K-1)Q}{2\pi(1+K)r_b^2}$$

(d) **Superficie plana.** $\vec P$ es radial y la superficie contiene la dirección radial. $\vec P$ es perpendicular a la normal:

$$\sigma_p=\vec P\cdot\hat n=0$$

(e) **Diferencia de potencial.**

$$V=\int_{r_a}^{r_b}E\,dr=\frac Q{2\pi\epsilon_0(1+K)}\bigg(\frac1{r_a}-\frac1{r_b}\bigg)$$

**Capacitancia.**

$$C=\frac QV=2\pi\epsilon_0(1+K)\,\frac{r_ar_b}{r_b-r_a}$$

**Comprobación.** Con $K=1$ queda $4\pi\epsilon_0r_ar_b/(r_b-r_a)$, el capacitor esférico vacío.
