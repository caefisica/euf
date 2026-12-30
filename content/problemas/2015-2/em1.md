---
title: Vector de Hertz
topics: [maxwell, ondas, materiales]
---

# pt

Definindo-se o vetor de Hertz $\vec Z$ pelas expressões:

$$\vec\nabla\cdot\vec Z=-\phi;\qquad \vec A=\mu_0\epsilon_0\frac{\partial\vec Z}{\partial t},$$

onde $\phi$ e $\vec A$ são, respectivamente, os potenciais escalar e vetor.

(a) Mostre que os potenciais satisfazem o calibre de Lorentz:

$$\vec\nabla\cdot\vec A+\mu_0\epsilon_0\frac{\partial\phi}{\partial t}=0;$$

(b) Demonstre que para um meio sem fontes ($\rho=0$, $\vec J=0$) e de $\mu=\mu_0$ o vetor $\vec Z$ satisfaz às seguintes expressões:

$$\nabla^2\vec Z-\frac1{c^2}\frac{\partial^2\vec Z}{\partial t^2}=-\frac{\vec P}{\epsilon_0};$$

$$\vec B=\frac1{c^2}\vec\nabla\times\frac{\partial\vec Z}{\partial t};$$

$$\vec E=\vec\nabla\times\vec\nabla\times\vec Z-\frac{\vec P}{\epsilon_0},$$

onde $\vec P$ é o vetor de polarização.

# es

El vector de Hertz $\vec Z$ se define con las expresiones:

$$\vec\nabla\cdot\vec Z=-\phi;\qquad \vec A=\mu_0\epsilon_0\frac{\partial\vec Z}{\partial t},$$

donde $\phi$ y $\vec A$ son, respectivamente, los potenciales escalar y vectorial.

(a) Muestra que los potenciales satisfacen el gauge de Lorentz:

$$\vec\nabla\cdot\vec A+\mu_0\epsilon_0\frac{\partial\phi}{\partial t}=0;$$

(b) Demuestra que, para un medio sin fuentes ($\rho=0$, $\vec J=0$) y con $\mu=\mu_0$, el vector $\vec Z$ satisface las siguientes expresiones:

$$\nabla^2\vec Z-\frac1{c^2}\frac{\partial^2\vec Z}{\partial t^2}=-\frac{\vec P}{\epsilon_0};$$

$$\vec B=\frac1{c^2}\vec\nabla\times\frac{\partial\vec Z}{\partial t};$$

$$\vec E=\vec\nabla\times\vec\nabla\times\vec Z-\frac{\vec P}{\epsilon_0},$$

donde $\vec P$ es el vector de polarización.

# pistas

(a) Toma la divergencia de $\vec A$. La divergencia y la derivada temporal conmutan.

(b) $\vec B$ sale de $\vec\nabla\times\vec A$. Para $\vec E$, usa la ley de Ampère-Maxwell con $\vec D=\epsilon_0\vec E+\vec P$. Después compara ese $\vec E$ con el que dan los potenciales.

# resultados

(a) Tu respuesta debe decir que $\vec\nabla\cdot\vec A=\mu_0\epsilon_0\,\partial_t(\vec\nabla\cdot\vec Z)$ y que $\vec\nabla\cdot\vec Z=-\phi$.

(b) Tu respuesta debe decir:

- que $\vec B=\vec\nabla\times\vec A$ da la segunda expresión
- que $\vec\nabla\times\vec B=\mu_0\,\partial_t(\epsilon_0\vec E+\vec P)$, integrada en el tiempo, da la tercera
- que igualar esa $\vec E$ con $-\vec\nabla\phi-\partial_t\vec A$ da la ecuación de onda

# solución

(a) La divergencia y la derivada temporal conmutan:

$$\vec\nabla\cdot\vec A=\mu_0\epsilon_0\frac{\partial}{\partial t}(\vec\nabla\cdot\vec Z)$$

Con $\vec\nabla\cdot\vec Z=-\phi$:

$$\vec\nabla\cdot\vec A=-\mu_0\epsilon_0\frac{\partial\phi}{\partial t}$$

$$\vec\nabla\cdot\vec A+\mu_0\epsilon_0\frac{\partial\phi}{\partial t}=0$$

(b) **Campo magnético.** Con $\mu_0\epsilon_0=1/c^2$:

$$\vec B=\vec\nabla\times\vec A=\frac1{c^2}\vec\nabla\times\frac{\partial\vec Z}{\partial t}$$

**Campo eléctrico.** Sin corrientes libres y con $\mu=\mu_0$, la ley de Ampère-Maxwell es:

$$\vec\nabla\times\vec B=\mu_0\frac{\partial\vec D}{\partial t}=\frac1{c^2}\frac{\partial}{\partial t}\bigg(\vec E+\frac{\vec P}{\epsilon_0}\bigg)$$

El lado izquierdo, con el $\vec B$ anterior, es:

$$\vec\nabla\times\vec B=\frac1{c^2}\frac{\partial}{\partial t}\big(\vec\nabla\times\vec\nabla\times\vec Z\big)$$

Al igualar los dos lados:

$$\frac{\partial}{\partial t}\bigg(\vec\nabla\times\vec\nabla\times\vec Z-\vec E-\frac{\vec P}{\epsilon_0}\bigg)=0$$

El paréntesis solo puede ser un campo $\vec F(\vec r)$ que no depende del tiempo.

**Por qué se puede tomar $\vec F=0$.** Sin cargas libres, $\vec\nabla\cdot\vec D=0$, así que $\vec\nabla\cdot\vec F=0$. Los potenciales no cambian si a $\vec Z$ se le suma un campo estático $\vec Z_0(\vec r)$ con $\vec\nabla\cdot\vec Z_0=0$. Se elige el que cumple $\vec\nabla\times\vec\nabla\times\vec Z_0=-\vec F$, y queda:

$$\vec E=\vec\nabla\times\vec\nabla\times\vec Z-\frac{\vec P}{\epsilon_0}$$

**Ecuación de onda.** Los potenciales dan el mismo campo de otra forma:

$$\vec E=-\vec\nabla\phi-\frac{\partial\vec A}{\partial t}$$

$$\vec E=\vec\nabla(\vec\nabla\cdot\vec Z)-\frac1{c^2}\frac{\partial^2\vec Z}{\partial t^2}$$

En la expresión anterior se usa la identidad del doble rotacional:

$$\vec\nabla\times\vec\nabla\times\vec Z=\vec\nabla(\vec\nabla\cdot\vec Z)-\nabla^2\vec Z$$

Al igualar las dos formas de $\vec E$, el término $\vec\nabla(\vec\nabla\cdot\vec Z)$ se cancela:

$$-\frac1{c^2}\frac{\partial^2\vec Z}{\partial t^2}=-\nabla^2\vec Z-\frac{\vec P}{\epsilon_0}$$

$$\nabla^2\vec Z-\frac1{c^2}\frac{\partial^2\vec Z}{\partial t^2}=-\frac{\vec P}{\epsilon_0}$$
