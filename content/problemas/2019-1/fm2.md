---
title: Difracción de neutrones en un cristal
topics: [cuantos, relatividad]
---

# pt

Um feixe de nêutrons formando uma onda de matéria de comprimento de onda $\lambda$ incide sobre um cristal fazendo um ângulo $\theta\in[0,\pi/2]$ com os planos cristalinos. A distância entre dois planos cristalinos adjacentes é $d$, como mostrado na figura. A energia de repouso do nêutron é $E_n^0=940$ MeV.

![Dois planos cristalinos horizontais separados por uma distância d. Dois raios paralelos chegam com um ângulo θ em relação aos planos e se refletem, um em cada plano.](fm2-bragg.svg)

(a) Deduza a expressão que relaciona $\lambda$, $\theta$ e $d$ e que descreve a reflexão de Bragg.

(b) Um cristal tem planos cristalinos separados por $d=1{,}1$ Å. Usando nêutrons com energia cinética $K=1{,}9$ eV, em quantos valores diferentes de $\theta$ é observada a reflexão de Bragg?

(c) Explique como um cristal pode ser usado como filtro para selecionar velocidades de nêutrons a partir de um feixe com uma distribuição larga de velocidades.

(d) As relações $E=h\nu$ e $p=h/\lambda$ também são válidas no regime relativístico, sendo $E$ a energia relativística total da partícula, $p$ o seu momento linear e $\lambda$ e $\nu$ o comprimento de onda e a frequência da onda de matéria associada, respectivamente. Encontre a **velocidade de fase** de uma onda de matéria associada a nêutrons relativísticos em termos de $E_n^0$ e $\lambda$. O resultado é maior, menor ou igual à velocidade da luz no vácuo? Encontre também a **velocidade de grupo** da onda, compare com a velocidade de fase e comente os resultados.

# es

Un haz de neutrones forma una onda de materia de longitud de onda $\lambda$ e incide sobre un cristal con un ángulo $\theta\in[0,\pi/2]$ respecto a los planos cristalinos. La distancia entre dos planos vecinos es $d$, como muestra la figura. La energía en reposo del neutrón es $E_n^0=940$ MeV.

![Dos planos cristalinos horizontales separados una distancia d. Dos rayos paralelos llegan con un ángulo θ respecto a los planos y se reflejan, uno en cada plano.](fm2-bragg.svg)

(a) Deduce la expresión que relaciona $\lambda$, $\theta$ y $d$ y describe la reflexión de Bragg.

(b) Un cristal tiene planos separados por $d=1{,}1$ Å. Con neutrones de energía cinética $K=1{,}9$ eV, ¿en cuántos valores distintos de $\theta$ se observa la reflexión de Bragg?

(c) Explica cómo se puede usar un cristal como filtro para seleccionar velocidades de neutrones en un haz con una distribución ancha de velocidades.

(d) Las relaciones $E=h\nu$ y $p=h/\lambda$ también valen en el régimen relativista. Ahí $E$ es la energía relativista total de la partícula, $p$ su momento lineal, y $\lambda$ y $\nu$ la longitud de onda y la frecuencia de la onda de materia asociada. Halla la **velocidad de fase** de la onda de materia de neutrones relativistas en términos de $E_n^0$ y $\lambda$. ¿El resultado es mayor, menor o igual que la velocidad de la luz en el vacío? Halla también la **velocidad de grupo** de la onda, compárala con la velocidad de fase y comenta los resultados.

# pistas

(a) ¿Cuánto más camina el rayo que se refleja en el plano de abajo? Esa diferencia debe ser un número entero de $\lambda$.

(b) Calcula $\lambda$ con $p=\sqrt{2mK}$ y usa que $\sin\theta\le1$.

(c) Con $\theta$ y $d$ fijos, ¿qué longitudes de onda se reflejan? ¿Qué velocidad tiene cada una?

(d) La velocidad de fase es $\lambda\nu=E/p$ y la de grupo es $dE/dp$. Usa $E^2=(pc)^2+(E_n^0)^2$.

# resultados

(a) $n\lambda=2d\sin\theta$, con $n=1,2,3,\dots$

(b) En 10 valores ($\lambda\approx0{,}21$ Å).

(c) Tu respuesta debe decir que, a un ángulo $\theta$ fijo, solo se reflejan los neutrones con $\lambda=2d\sin\theta/n$, es decir, con velocidad $v=\dfrac{nh}{2md\sin\theta}$. Al girar el cristal, cambia la velocidad elegida.

(d) $v_f=c\sqrt{1+\left(\dfrac{E_n^0\lambda}{hc}\right)^2}>c$

$$v_g=\frac c{\sqrt{1+\left(E_n^0\lambda/hc\right)^2}}<c$$

Tu comentario debe decir que $v_fv_g=c^2$ y que $v_g$ es la velocidad del neutrón. Por eso $v_f>c$ no contradice la relatividad.

# solución

(a) **Diferencia de camino.** El rayo que se refleja en el segundo plano recorre un tramo más al entrar y otro al salir. Cada tramo es el cateto de un triángulo rectángulo con hipotenusa $d$ y ángulo opuesto $\theta$, y mide $d\sin\theta$. En total, $2d\sin\theta$.

**Interferencia constructiva.** Los dos rayos se refuerzan si la diferencia es un número entero de longitudes de onda:

$$n\lambda=2d\sin\theta,\quad n=1,2,3,\dots$$

(b) **Longitud de onda.** Como $K\ll E_n^0$, vale $p=\sqrt{2mK}$. Con $hc=1{,}24\times10^4$ eV·Å:

$$\lambda=\frac hp=\frac{hc}{\sqrt{2E_n^0K}}$$

$$\lambda=\frac{1{,}24\times10^4}{\sqrt{2\cdot940\times10^6\cdot1{,}9}}\ \text Å\approx0{,}207\ \text Å$$

**Órdenes posibles.** Como $\sin\theta\le1$:

$$n\le\frac{2d}\lambda=\frac{2{,}2}{0{,}207}\approx10{,}6$$

Son los valores $n=1,2,\dots,10$: hay 10 ángulos.

(c) Se envía el haz contra el cristal con un ángulo $\theta$ fijo. Solo se reflejan con intensidad los neutrones que cumplen la condición de Bragg, $\lambda=2d\sin\theta/n$. Como $\lambda=h/mv$, su velocidad es:

$$v=\frac{nh}{2md\sin\theta}$$

En la dirección reflejada salen solo esas velocidades. La más baja es la de $n=1$, y las demás son sus múltiplos. Para elegir otra velocidad se cambia el ángulo.

(d) **Velocidad de fase.** Es $v_f=\lambda\nu$, y con las dos relaciones del enunciado:

$$v_f=\frac hp\cdot\frac Eh=\frac Ep$$

Usamos $E=\sqrt{(pc)^2+(E_n^0)^2}$ y $p=h/\lambda$:

$$v_f=c\sqrt{1+\left(\frac{E_n^0}{pc}\right)^2}=c\sqrt{1+\left(\frac{E_n^0\lambda}{hc}\right)^2}$$

La raíz es mayor que 1, así que $v_f>c$.

**Velocidad de grupo.** Es $v_g=\dfrac{d\omega}{dk}=\dfrac{dE}{dp}$. Derivamos $E^2=(pc)^2+(E_n^0)^2$:

$$2E\frac{dE}{dp}=2pc^2\;\Rightarrow\;v_g=\frac{pc^2}E=\frac{c^2}{v_f}$$

$$v_g=\frac c{\sqrt{1+\left(E_n^0\lambda/hc\right)^2}}$$

**Comentario.** $v_g<c<v_f$, y su producto es $c^2$. Como $p=\gamma mv$ y $E=\gamma mc^2$, el cociente $pc^2/E$ es $v$: la velocidad de grupo es la del neutrón. La velocidad de fase no transporta energía ni información, así que puede ser mayor que $c$.
