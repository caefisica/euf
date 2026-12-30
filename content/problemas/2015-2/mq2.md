---
title: Estado coherente del oscilador
topics: [oscilador, evolucion]
---

# pt

Seja um oscilador harmônico com frequência $\omega$, massa $m$ e com hamiltoniana

$$\hat H=(1/2+\hat n)\hbar\omega,$$

onde $\hat n\equiv\hat a^\dagger\hat a$ com $\hat n|n\rangle=n|n\rangle$ e lembramos que os operadores de abaixamento e levantamento satisfazem

$$\hat a|n\rangle=\sqrt n\,|n-1\rangle$$

$$\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$$

Supondo que o oscilador esteja em um estado coerente $|z\rangle$ definido por

$$\hat a|z\rangle=z|z\rangle,$$

responda

(a) Qual é o valor de $\langle z|\hat n|z\rangle$ para $z=\frac12\exp(i\pi/4)$, supondo que $|z\rangle$ esteja normalizado?

(b) Supondo que em $t=0$ o oscilador esteja no estado fundamental $|0\rangle$, calcule a forma do estado no instante $t=1/10$ s para $\omega=5\pi$ s$^{-1}$.

(c) Quanto vale $c_n$ (como função de $n$ e $z$) para que o estado coerente $|z\rangle=\sum_{n=0}^{+\infty}c_n|n\rangle$ (expandido na base de auto-estados $|n\rangle$ do operador número $\hat n$) esteja normalizado? (Lembre-se que $e^x=\sum_{n=0}^{+\infty}x^n/n!$)

(d) Use o resultado do item anterior e calcule o valor numérico de $|\langle z'|z\rangle|^2$ para $z=1/2\exp(i\pi/4)$ e $z'=1/4\exp(i\pi/4)$.

# es

Considera un oscilador armónico con frecuencia $\omega$, masa $m$ y hamiltoniano

$$\hat H=(1/2+\hat n)\hbar\omega,$$

donde $\hat n\equiv\hat a^\dagger\hat a$ con $\hat n|n\rangle=n|n\rangle$. Recuerda que los operadores de bajada y de subida satisfacen

$$\hat a|n\rangle=\sqrt n\,|n-1\rangle$$

$$\hat a^\dagger|n\rangle=\sqrt{n+1}\,|n+1\rangle$$

Supón que el oscilador está en un estado coherente $|z\rangle$ definido por

$$\hat a|z\rangle=z|z\rangle.$$

Responde:

(a) ¿Cuál es el valor de $\langle z|\hat n|z\rangle$ para $z=\frac12\exp(i\pi/4)$, si $|z\rangle$ está normalizado?

(b) Si en $t=0$ el oscilador está en el estado fundamental $|0\rangle$, calcula la forma del estado en el instante $t=1/10$ s para $\omega=5\pi$ s$^{-1}$.

(c) ¿Cuánto vale $c_n$ (en función de $n$ y $z$) para que el estado coherente $|z\rangle=\sum_{n=0}^{+\infty}c_n|n\rangle$ (expandido en la base de autoestados $|n\rangle$ del operador número $\hat n$) esté normalizado? (Recuerda que $e^x=\sum_{n=0}^{+\infty}x^n/n!$)

(d) Usa el resultado del ítem anterior y calcula el valor numérico de $|\langle z'|z\rangle|^2$ para $z=1/2\exp(i\pi/4)$ y $z'=1/4\exp(i\pi/4)$.

# pistas

(a) El adjunto de $\hat a|z\rangle=z|z\rangle$ es $\langle z|\hat a^\dagger=z^*\langle z|$.

(b) $|0\rangle$ es un autoestado de $\hat H$: solo gana una fase $e^{-iE_0t/\hbar}$.

(c) Aplica $\hat a$ a la serie y compara los coeficientes de cada $|n\rangle$. Sale una recurrencia entre $c_{n+1}$ y $c_n$.

(d) Escribe $\langle z'|z\rangle$ como una serie en $z'^*z$. ¿Qué fase tiene ese producto?

# resultados

(a) $\langle\hat n\rangle=|z|^2=\dfrac14$

(b) $e^{-i\pi/4}|0\rangle$

(c) $c_n=e^{-|z|^2/2}\,\dfrac{z^n}{\sqrt{n!}}$, salvo una fase global

(d) $|\langle z'|z\rangle|^2=e^{-1/16}\approx0{,}94$

# solución

(a) El adjunto de $\hat a|z\rangle=z|z\rangle$ es $\langle z|\hat a^\dagger=z^*\langle z|$:

$$\langle z|\hat a^\dagger\hat a|z\rangle=z^*z\,\langle z|z\rangle=|z|^2$$

$$\langle\hat n\rangle=\bigg(\frac12\bigg)^2=\frac14$$

(b) $|0\rangle$ es autoestado de $\hat H$ con energía $E_0=\hbar\omega/2$, así que solo gana una fase:

$$|\psi(t)\rangle=e^{-iE_0t/\hbar}|0\rangle=e^{-i\omega t/2}|0\rangle$$

Con $\omega t=5\pi\cdot\frac1{10}=\frac\pi2$:

$$|\psi\rangle=e^{-i\pi/4}|0\rangle=\frac{1-i}{\sqrt2}\,|0\rangle$$

La fase es global: el oscilador sigue en el estado fundamental.

(c) **Recurrencia.** Se aplica $\hat a$ a la serie:

$$\hat a|z\rangle=\sum_{n=1}^\infty c_n\sqrt n\,|n-1\rangle=\sum_{n=0}^\infty c_{n+1}\sqrt{n+1}\,|n\rangle$$

Debe ser igual a $z\sum_nc_n|n\rangle$. Término a término:

$$c_{n+1}=\frac z{\sqrt{n+1}}\,c_n$$

Desde $c_0$, cada paso multiplica por $z$ y divide entre la raíz del entero siguiente:

$$c_n=\frac{z^n}{\sqrt{n!}}\,c_0$$

**Normalización.**

$$\sum_{n=0}^\infty|c_n|^2=|c_0|^2\sum_{n=0}^\infty\frac{|z|^{2n}}{n!}=|c_0|^2e^{|z|^2}=1$$

Con $c_0$ real y positivo:

$$c_n=e^{-|z|^2/2}\,\frac{z^n}{\sqrt{n!}}$$

(d) **Producto interno.** Los estados $|n\rangle$ son ortonormales:

$$\langle z'|z\rangle=e^{-(|z|^2+|z'|^2)/2}\sum_{n=0}^\infty\frac{(z'^*z)^n}{n!}$$

$$\langle z'|z\rangle=e^{-(|z|^2+|z'|^2)/2}\,e^{z'^*z}$$

**Valores.** Los dos números tienen la misma fase, que se cancela en $z'^*z$:

$$|z|^2=\frac14,\qquad|z'|^2=\frac1{16},\qquad z'^*z=\frac18$$

**Resultado.** Al elevar al cuadrado, los exponentes se duplican:

$$|\langle z'|z\rangle|^2=e^{-\frac14-\frac1{16}+\frac14}=e^{-1/16}\approx0{,}94$$

**Comprobación.** En general $|\langle z'|z\rangle|^2=e^{-|z-z'|^2}$, y aquí $|z-z'|=\frac14$. Los estados coherentes no son ortogonales, y cuanto más cerca están $z$ y $z'$, más se parecen.
