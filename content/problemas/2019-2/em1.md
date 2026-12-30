---
title: Solenoide con corriente alterna
topics: [magnetostatica, induccion]
---

# pt

Um solenoide muito longo, de seção reta circular de raio $R$, com $n$ voltas por unidade de comprimento, tem uma corrente elétrica dada por $I(t)=I_0\sin\omega t$. Seu eixo encontra-se ao longo do eixo $z$ de um sistema de coordenadas. Assuma o limite quase-estático ($\omega R\ll c$) e que o campo magnético $\mathbf B$ fora do solenoide é nulo.

(a) Calcule o vetor campo magnético $\mathbf B$ dentro do solenoide.

(b) Calcule o vetor campo elétrico $\mathbf E$ dentro do solenoide.

(c) Calcule o vetor campo elétrico $\mathbf E$ fora do solenoide.

# es

Un solenoide muy largo, de sección circular de radio $R$ y con $n$ vueltas por unidad de longitud, lleva una corriente eléctrica $I(t)=I_0\sin\omega t$. Su eje está sobre el eje $z$ de un sistema de coordenadas. Supón el límite cuasiestático ($\omega R\ll c$) y que el campo magnético $\mathbf B$ fuera del solenoide es nulo.

(a) Calcula el vector campo magnético $\mathbf B$ dentro del solenoide.

(b) Calcula el vector campo eléctrico $\mathbf E$ dentro del solenoide.

(c) Calcula el vector campo eléctrico $\mathbf E$ fuera del solenoide.

# pistas

(a) Usa la ley de Ampère con un rectángulo que tenga un lado dentro del solenoide y otro fuera.

(b) El campo magnético cambia con el tiempo. Aplica la ley de Faraday a un círculo de radio $r<R$ centrado en el eje.

(c) Ahora el círculo tiene $r>R$. ¿En qué parte de su área hay campo magnético?

# resultados

(a) $\mathbf B=\mu_0nI_0\sin(\omega t)\,\hat z$

(b) $\mathbf E=-\dfrac{\mu_0nI_0\omega}2r\cos(\omega t)\,\hat\varphi$, donde $r$ es la distancia al eje.

(c) $\mathbf E=-\dfrac{\mu_0nI_0\omega R^2}{2r}\cos(\omega t)\,\hat\varphi$

En los tres, la corriente positiva gira en el sentido de $\hat\varphi$. Con el otro sentido, cambian todos los signos.

# solución

(a) **Simetría.** Tomamos la corriente positiva en el sentido de $\hat\varphi$. El solenoide es muy largo, así que dentro el campo va a lo largo de $\hat z$, por la regla de la mano derecha.

**Ley de Ampère.** En el límite cuasiestático no cuenta la corriente de desplazamiento. Usamos un rectángulo con un lado de longitud $\ell$ dentro, paralelo al eje, y el opuesto fuera. Fuera, $\mathbf B=0$. Los otros dos lados son perpendiculares al campo y no aportan:

$$\oint\mathbf B\cdot d\boldsymbol\ell=B\ell=\mu_0(n\ell)I(t)$$

$$\mathbf B=\mu_0nI_0\sin(\omega t)\,\hat z$$

No depende de la distancia al eje: el campo es uniforme dentro.

(b) **Simetría.** El campo eléctrico inducido forma círculos alrededor del eje: $\mathbf E=E(r,t)\,\hat\varphi$.

**Ley de Faraday.** En un círculo de radio $r<R$:

$$\oint\mathbf E\cdot d\boldsymbol\ell=-\frac{d\Phi}{dt}$$

El campo $\mathbf B$ es uniforme y llena todo el círculo, así que $\Phi=B\pi r^2$:

$$2\pi rE=-\pi r^2\mu_0nI_0\omega\cos\omega t$$

$$\mathbf E=-\frac{\mu_0nI_0\omega}2r\cos(\omega t)\,\hat\varphi$$

(c) Ahora el círculo tiene $r>R$. Solo hay campo magnético hasta $R$, y el flujo es $\Phi=B\pi R^2$:

$$2\pi rE=-\pi R^2\mu_0nI_0\omega\cos\omega t$$

$$\mathbf E=-\frac{\mu_0nI_0\omega R^2}{2r}\cos(\omega t)\,\hat\varphi$$

Fuera hay campo eléctrico aunque allí $\mathbf B=0$. Lo que cuenta es el flujo que encierra el círculo.

**Comprobación.** En $r=R$, las expresiones de (b) y (c) coinciden: el campo eléctrico es continuo en la pared del solenoide.
