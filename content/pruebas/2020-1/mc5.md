---
title: Órbita circular en un potencial r⁴
topics: [gravitacion]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação do potencial central

$$U(r)=\frac14kr^4,$$

onde $k$ é uma constante positiva. Verifica-se que o movimento da partícula consiste em uma órbita circular estável de raio $R$. Nesse caso, (i) a frequência angular $\omega_c$ do movimento circular da partícula e (ii) a energia total $E_T$ da partícula são dados por:

- [x] $\omega_c=\sqrt{kR^2/m}$ e $E_T=(3/4)kR^4$
- [ ] $\omega_c=\sqrt{kR^2/(2m)}$ e $E_T=(1/4)kR^4$
- [ ] $\omega_c=\sqrt{2kR^2/m}$ e $E_T=(1/2)kR^4$
- [ ] $\omega_c=\sqrt{kR^2/m}$ e $E_T=(3/2)kR^4$
- [ ] $\omega_c=\sqrt{kR^2/(4m)}$ e $E_T=kR^4$

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción del potencial central

$$U(r)=\frac14kr^4,$$

donde $k$ es una constante positiva. El movimiento de la partícula es una órbita circular estable de radio $R$. En ese caso, (i) la frecuencia angular $\omega_c$ del movimiento circular y (ii) la energía total $E_T$ de la partícula son:

- [x] $\omega_c=\sqrt{kR^2/m}$ y $E_T=(3/4)kR^4$
- [ ] $\omega_c=\sqrt{kR^2/(2m)}$ y $E_T=(1/4)kR^4$
- [ ] $\omega_c=\sqrt{2kR^2/m}$ y $E_T=(1/2)kR^4$
- [ ] $\omega_c=\sqrt{kR^2/m}$ y $E_T=(3/2)kR^4$
- [ ] $\omega_c=\sqrt{kR^2/(4m)}$ y $E_T=kR^4$

# pistas
1. La fuerza central es $F=-\dfrac{\dd U}{\dd r}$. En una órbita circular hace de fuerza centrípeta.
2. Iguala $|F(R)|=m\omega_c^2R$ y despeja $\omega_c$.
3. La energía cinética es $\frac12m\omega_c^2R^2$. Escríbela en términos de $kR^4$ antes de sumar.

# errores

1. La energía es solo la potencial, $\frac14kR^4$. Falta la cinética, $\frac12kR^4$. La frecuencia tampoco lleva el $2$.
2. La energía es solo la cinética, $\frac12kR^4$. Falta la potencial, $\frac14kR^4$. La frecuencia tampoco lleva el $2$.
3. La frecuencia es correcta, pero la energía es el doble. La cinética es $\frac12kR^4$ y la potencial $\frac14kR^4$.
4. La frecuencia usa $\frac UR$ como fuerza. La fuerza es la derivada, $kR^3$. La energía tampoco es correcta: suma $\frac34kR^4$.

# solución
**Paso 1: la fuerza.** En un potencial central la fuerza es radial y vale

$$F(r)=-\frac{\dd U}{\dd r}=-\frac14k\cdot4r^3=-kr^3$$

El signo menos dice que apunta hacia el centro: es atractiva.

**Paso 2: la frecuencia angular.** En una órbita circular de radio $R$ la aceleración es centrípeta y vale $\omega_c^2R$. La única fuerza es la anterior, de magnitud $kR^3$. La segunda ley de Newton da

$$m\omega_c^2R=kR^3$$

Dividimos entre $mR$ y sacamos la raíz:

$$\omega_c^2=\frac{kR^2}{m}\quad\Rightarrow\quad\omega_c=\sqrt{\frac{kR^2}{m}}$$

**Paso 3: la energía.** La rapidez es $v=\omega_cR$, así que la energía cinética es

$$T=\frac12mv^2=\frac12m\omega_c^2R^2$$

Reemplazamos $m\omega_c^2=kR^2$:

$$T=\frac12kR^4$$

La energía potencial en $r=R$ es $U=\frac14kR^4$. La energía total es la suma:

$$E_T=\frac12kR^4+\frac14kR^4=\frac34kR^4$$

**Comprobación.** El teorema del virial dice que, si $U\propto r^n$, entonces $2T=nU$. Con $n=4$ pide $T=2U$, y aquí $\frac12kR^4$ es el doble de $\frac14kR^4$.

**Error común.** Usar $U$ en lugar de su derivada para la fuerza, o dar solo $\frac14kR^4$ y olvidar la energía cinética. En esta órbita la cinética es la parte más grande.
