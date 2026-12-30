---
title: Órbita circular con una perturbación 1/r³
topics: [gravitacion]
paper: true
---
# pt
Considere o potencial central:

$$V(r)=\frac{-k_1}{r}+\frac{k_2}{3r^3}$$

onde $k_1>0$. Suponha que o segundo termo, proporcional a $k_2$, seja apenas uma pequena perturbação em relação ao primeiro. Uma partícula de massa $m$ sob a ação deste potencial executa um movimento circular de raio $r_0$. Nestas condições, podemos dizer que a velocidade angular orbital é:

- [x] $\sqrt{\dfrac{k_1r_0^2-k_2}{mr_0^5}}$
- [ ] $\sqrt{\dfrac{k_1r_0^2}{mr_0^5}}$
- [ ] $\sqrt{\dfrac{k_2}{mr_0^5}}$
- [ ] $\sqrt{\dfrac{k_1r_0^2+k_2}{mr_0^5}}$
- [ ] $\sqrt{\dfrac{k_1r_0^2-2k_2}{mr_0^5}}$

# es
Considera el potencial central:

$$V(r)=\frac{-k_1}{r}+\frac{k_2}{3r^3}$$

donde $k_1>0$. Supón que el segundo término, proporcional a $k_2$, es solo una pequeña perturbación respecto del primero. Una partícula de masa $m$ bajo la acción de este potencial realiza un movimiento circular de radio $r_0$. En estas condiciones, podemos decir que la velocidad angular orbital es:

# pistas
1. En una órbita circular, la fuerza central hace de fuerza centrípeta.
2. La fuerza radial es $F(r)=-\dfrac{\dd V}{\dd r}$. Deriva los dos términos y cuida los signos.
3. Iguala la fuerza hacia el centro, evaluada en $r_0$, a $m\omega^2r_0$.

# errores

1. Olvida el segundo término del potencial. Es pequeño, pero también aporta fuerza.
2. Solo cuenta la perturbación y olvida el término principal, el de $k_1$, que es el que mantiene la órbita.
3. Pierde un signo al derivar $r^{-3}$. Con $k_2>0$ el segundo término empuja hacia afuera, así que debe reducir $\omega$.
4. Duplica el segundo término. Al derivar $k_2/(3r^3)$, el $3$ del exponente se cancela con el del denominador y queda $k_2/r^4$.

# solución
En una órbita circular, la fuerza central es la que curva la trayectoria: apunta hacia el centro y vale $m\omega^2r_0$, donde $\omega$ es la velocidad angular.

**La fuerza.** Sale del potencial con $F(r)=-\dd V/\dd r$. Se deriva cada término:

$$\frac{\dd}{\dd r}\left(-\frac{k_1}{r}\right)=\frac{k_1}{r^2}$$

$$\frac{\dd}{\dd r}\left(\frac{k_2}{3r^3}\right)=\frac{k_2}{3}\left(-\frac{3}{r^4}\right)=-\frac{k_2}{r^4}$$

Con el signo menos de la definición,

$$F(r)=-\frac{k_1}{r^2}+\frac{k_2}{r^4}$$

Un valor negativo apunta hacia el centro. El primer término atrae, y el segundo repele si $k_2>0$.

**La condición de órbita circular.** La fuerza hacia el centro es $-F(r_0)$:

$$m\omega^2r_0=\frac{k_1}{r_0^2}-\frac{k_2}{r_0^4}$$

Se escribe el lado derecho con denominador común $r_0^4$:

$$m\omega^2r_0=\frac{k_1r_0^2-k_2}{r_0^4}$$

Al dividir entre $mr_0$ y tomar la raíz,

$$\omega=\sqrt{\frac{k_1r_0^2-k_2}{mr_0^5}}$$

En ningún paso se despreció el término de $k_2$: el resultado es exacto. Que sea una perturbación pequeña asegura que $k_1r_0^2>k_2$, de modo que la fuerza total atrae y la órbita existe.

**Comprobación.** Con $k_2=0$ queda $\omega^2r_0^3=k_1/m$. Es la tercera ley de Kepler, con $k_1=GMm$.

**Error común.** Perder un signo al derivar $r^{-3}$ da $k_1r_0^2+k_2$. Con $k_2>0$ el segundo término empuja hacia afuera, así que debe reducir $\omega$.
