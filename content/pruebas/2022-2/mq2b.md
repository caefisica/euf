---
title: Período, energía cinética y momento medio en el oscilador armónico
topics: [oscilador, evolucion]
paper: false
---
# pt
Seja a dinâmica quântica unidimensional de uma partícula de massa $m$ sujeita a um potencial harmônico $V(x)=m\omega^2x^2/2$. Sendo $\psi(x,t)$ a função de onda da partícula em função do tempo $t$, analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. A densidade de probabilidade tem a propriedade $|\psi(x,t)|^2=|\psi(x,t+2\pi/\omega)|^2$ qualquer que seja $\psi(x,t)$.
II. O valor médio da energia cinética da partícula, $\mean{T}(t)=\allowbreak\int_{-\infty}^{\infty}\psi^*(x,t)\left(\frac{-\hbar^2}{2m}\frac{\partial^2}{\partial x^2}\right)\psi(x,t)\,\dd x$, não varia no tempo qualquer que seja a condição inicial $\psi(x,0)$.
III. O valor médio do momentum linear da partícula, $\mean{p}(t)=\int_{-\infty}^{\infty}\psi^*(x,t)\left(\frac{\hbar}{i}\frac{\partial}{\partial x}\right)\psi(x,t)\,\dd x$, é sempre $\mean{p}(t)=0$, qualquer que seja $\psi(x,t)$, devido à simetria do potencial harmônico.

- [x] Apenas a afirmação I está correta
- [ ] Apenas as afirmações I e II estão corretas
- [ ] Apenas a afirmação II está correta
- [ ] Apenas a afirmação III está correta
- [ ] Apenas as afirmações I e III estão corretas

# es
Considera la dinámica cuántica unidimensional de una partícula de masa $m$ sometida a un potencial armónico $V(x)=m\omega^2x^2/2$. Si $\psi(x,t)$ es la función de onda de la partícula en función del tiempo $t$, analiza las tres afirmaciones siguientes sobre ese sistema y elige la alternativa correcta.

I. La densidad de probabilidad cumple $|\psi(x,t)|^2=|\psi(x,t+2\pi/\omega)|^2$ sea cual sea $\psi(x,t)$.
II. El valor medio de la energía cinética de la partícula, $\mean{T}(t)=\allowbreak\int_{-\infty}^{\infty}\psi^*(x,t)\left(\frac{-\hbar^2}{2m}\frac{\partial^2}{\partial x^2}\right)\psi(x,t)\,\dd x$, no varía en el tiempo sea cual sea la condición inicial $\psi(x,0)$.
III. El valor medio del momento lineal de la partícula, $\mean{p}(t)=\int_{-\infty}^{\infty}\psi^*(x,t)\left(\frac{\hbar}{i}\frac{\partial}{\partial x}\right)\psi(x,t)\,\dd x$, es siempre $\mean{p}(t)=0$, sea cual sea $\psi(x,t)$, por la simetría del potencial armónico.

- [x] Solo la afirmación I es correcta
- [ ] Solo las afirmaciones I y II son correctas
- [ ] Solo la afirmación II es correcta
- [ ] Solo la afirmación III es correcta
- [ ] Solo las afirmaciones I y III son correctas

# pistas
1. Las afirmaciones hablan de cualquier estado. Para refutar una basta un contraejemplo.
2. Los niveles están igualmente espaciados. ¿Qué fase gana cada autoestado en un tiempo $2\pi/\omega$?
3. Imagina un paquete que oscila de un lado a otro, como la partícula clásica. ¿Qué magnitudes cambian y cuáles se conservan?

# errores

1. La II es falsa. Lo que no varía es la energía total: si el estado mezcla niveles, la cinética y la potencial se intercambian.
2. La II solo vale en estados como los de energía definida, no en todos. Además, falta la I.
3. La III es falsa: con una mezcla de $\ket0$ y $\ket1$, $\mean{p}$ oscila como $\sen\omega t$. Además, falta la I.
4. La III es falsa. La simetría es del potencial, no del estado: un paquete desplazado oscila y su momento también.

# solución
**I es verdadera.** Cualquier estado es una suma de autoestados $\phi_n$, con $E_n=\hbar\omega\left(n+\tfrac12\right)$:

$$\psi(x,t)=\sum_n c_n\,\phi_n(x)\,\ee^{-iE_nt/\hbar}$$

Al pasar un tiempo $2\pi/\omega$, cada término gana la fase

$$\ee^{-iE_n(2\pi/\omega)/\hbar}=\ee^{-i2\pi n}\,\ee^{-i\pi}=-1$$

Es la misma para todo $n$. La función de onda completa cambia de signo y $|\psi|^2$ se repite.

**II es falsa.** Solo se conserva la suma $\mean{T}+\mean{V}$. En general las dos partes se intercambian energía, como en el oscilador clásico. En un paquete que oscila, $\mean{T}$ es mayor al pasar por el centro y menor en los extremos.

**III es falsa.** Basta un ejemplo. Tomamos $\psi=(\phi_0+\phi_1)/\sqrt2$ en $t=0$. Como $E_1-E_0=\hbar\omega$, sin la fase común queda

$$\psi(x,t)=\frac{1}{\sqrt2}\left(\phi_0+\ee^{-i\omega t}\phi_1\right)$$

El momento se escribe con los operadores de escalera:

$$\hat p=-i\sqrt{\frac{m\hbar\omega}{2}}\left(a-a^\dagger\right)$$

Con $a\phi_1=\phi_0$ y $a\phi_0=0$ sale $\mean{a}=\frac12\ee^{-i\omega t}$, y $\mean{a^\dagger}$ es su conjugado. La resta es $-i\sen\omega t$, y $(-i)(-i)=-1$:

$$\mean{p}(t)=-\sqrt{\frac{m\hbar\omega}{2}}\,\sen\omega t$$

La simetría del potencial obliga a que el valor medio sea cero en los autoestados, no en sus superposiciones.

Solo I es correcta.

**Comprobación.** El teorema de Ehrenfest da $\mean{x}''=-\omega^2\mean{x}$: el centro del paquete oscila como la partícula clásica, con período $2\pi/\omega$. Eso concuerda con I y contradice a III.

**Error común.** Probar solo con autoestados. En ellos II y III se cumplen, pero las afirmaciones hablan de cualquier estado.
