---
title: Dispersión de Compton
topics: [cuantos, relatividad]
---

# pt

No processo Compton de espalhamento relativístico, um fóton de energia-momento $(E_0,\vec p_0)$ incide sobre um elétron de massa $m$ em repouso. É observado um fóton emergente em uma direção que forma um ângulo $\theta$ com a direção de incidência, com energia-momento $(E,\vec p)$.

(a) Denotando o momento do elétron espalhado por $\vec p_e$, escreva as equações para a conservação de energia-momento.

(b) Obtenha a relação

$$\frac1E-\frac1{E_0}=\frac1{mc^2}(1-\cos\theta).$$

(c) Supondo que o comprimento de onda do fóton incidente seja $\lambda_0$, determine o comprimento de onda do fóton espalhado quando $\theta=\pi/2$.

(d) Nas mesmas condições do item anterior, qual é a energia cinética do elétron espalhado? Expresse a resposta em termos de $\lambda_0$, $\lambda_C\equiv h/(mc)$ e constantes universais.

# es

En el proceso Compton de dispersión relativista, un fotón de energía-momento $(E_0,\vec p_0)$ incide sobre un electrón de masa $m$ en reposo. Se observa un fotón que sale en una dirección que forma un ángulo $\theta$ con la dirección de incidencia, con energía-momento $(E,\vec p)$.

(a) Llama $\vec p_e$ al momento del electrón dispersado y escribe las ecuaciones de conservación de la energía y del momento.

(b) Obtén la relación

$$\frac1E-\frac1{E_0}=\frac1{mc^2}(1-\cos\theta).$$

(c) Si la longitud de onda del fotón incidente es $\lambda_0$, determina la longitud de onda del fotón dispersado cuando $\theta=\pi/2$.

(d) En las mismas condiciones de la parte anterior, ¿cuál es la energía cinética del electrón dispersado? Expresa la respuesta en función de $\lambda_0$, $\lambda_C\equiv h/(mc)$ y constantes universales.

# pistas

(a) El electrón en reposo ya tiene energía. La del electrón dispersado incluye su masa y su momento.

(b) Despeja $\vec p_e$ y elévalo al cuadrado. Después iguálalo al $p_e^2$ que sale de la energía.

(c) Para un fotón, $E=hc/\lambda$.

(d) El electrón se lleva la energía que pierde el fotón.

# resultados

(a) $E_0+mc^2=E+\sqrt{p_e^2c^2+m^2c^4}$ y $\vec p_0=\vec p+\vec p_e$

(b) Ya la conoces. Tu respuesta debe partir de (a), eliminar $\vec p_e$ y usar $p=E/c$ para los fotones.

(c) $\lambda=\lambda_0+\dfrac h{mc}$

(d) $K=\dfrac{hc}{\lambda_0}\,\dfrac{\lambda_C}{\lambda_0+\lambda_C}$

# solución

(a) Antes del choque el electrón está en reposo: su momento es cero y su energía es $mc^2$. Después, su energía es $\sqrt{p_e^2c^2+m^2c^4}$.

**Energía:**

$$E_0+mc^2=E+\sqrt{p_e^2c^2+m^2c^4}$$

**Momento:**

$$\vec p_0=\vec p+\vec p_e$$

(b) Eliminamos el electrón: calculamos $p_e^2$ con cada ecuación y las igualamos.

**Con el momento.** Como $\vec p_e=\vec p_0-\vec p$ y el ángulo entre los fotones es $\theta$:

$$p_e^2=p_0^2+p^2-2p_0p\cos\theta$$

Un fotón no tiene masa, así que $p_0=E_0/c$ y $p=E/c$:

$$p_e^2c^2=E_0^2+E^2-2E_0E\cos\theta$$

**Con la energía.** Dejamos sola la raíz y elevamos al cuadrado:

$$p_e^2c^2+m^2c^4=(E_0-E+mc^2)^2$$

$$p_e^2c^2+m^2c^4=E_0^2+E^2-2E_0E\allowbreak+2mc^2(E_0-E)+m^2c^4$$

Se cancela $m^2c^4$:

$$p_e^2c^2=E_0^2+E^2-2E_0E\allowbreak+2mc^2(E_0-E)$$

**Igualamos.** Se cancelan $E_0^2$ y $E^2$:

$$-2E_0E\cos\theta=-2E_0E+2mc^2(E_0-E)$$

$$mc^2(E_0-E)=E_0E(1-\cos\theta)$$

Dividimos entre $mc^2E_0E$:

$$\frac{E_0-E}{E_0E}=\frac1E-\frac1{E_0}=\frac1{mc^2}(1-\cos\theta)$$

(c) Para un fotón, $E=hc/\lambda$, así que $1/E=\lambda/(hc)$. La relación de (b) queda:

$$\frac{\lambda-\lambda_0}{hc}=\frac1{mc^2}(1-\cos\theta)$$

$$\lambda=\lambda_0+\frac h{mc}(1-\cos\theta)$$

Con $\theta=\pi/2$, $\cos\theta=0$:

$$\lambda=\lambda_0+\frac h{mc}$$

(d) La energía cinética es la energía total menos la de reposo. Con la conservación de la energía de (a):

$$K=\sqrt{p_e^2c^2+m^2c^4}-mc^2=E_0-E$$

Usamos $E_0=hc/\lambda_0$ y, por (c), $E=hc/(\lambda_0+\lambda_C)$:

$$K=hc\left(\frac1{\lambda_0}-\frac1{\lambda_0+\lambda_C}\right)=hc\,\frac{(\lambda_0+\lambda_C)-\lambda_0}{\lambda_0(\lambda_0+\lambda_C)}$$

$$K=\frac{hc}{\lambda_0}\,\frac{\lambda_C}{\lambda_0+\lambda_C}$$

**Comprobación.** Si $\lambda_0\gg\lambda_C$, el fotón tiene poca energía y $K\to0$: el electrón casi no se mueve.
