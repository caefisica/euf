---
title: Incertidumbres en el pozo infinito, segundo estado excitado
topics: [potenciales-1d, formalismo]
paper: true
---
# pt
Considere a dinâmica quântica de uma partícula sob a ação do potencial do tipo poço infinito unidimensional de largura $L$, como mostrado na figura. A função de onda da partícula, que se encontra no segundo estado excitado, é $\Psi(x,t)=\sqrt{\frac2L}\cos\left(\frac{3\pi}{L}x\right)$. Assinale a opção correta para os valores esperados da posição, $\mean x$, do momento linear, $\mean p$, do quadrado da posição, $\mean{x^2}$, e do quadrado do momento linear, $\mean{p^2}$, e para o produto da incerteza na posição pela incerteza no momento linear, $\sigma_x\sigma_p$, respectivamente. O quadrado da incerteza em uma grandeza $O$ é dado por: $\sigma_O^2=\mean{O^2}-\mean O^2$. Dica: Utilize as propriedades de funções pares e ímpares.

![Poço infinito de largura L centrado na origem](mq2a-pozo.svg)

- [x] $0$, $0$, $\dfrac{0{,}75L^2}{\pi^2}$, $\dfrac{9\pi^2\hbar^2}{L^2}$, $2{,}6\,\hbar$
- [ ] $0$, $0$, $\dfrac{0{,}010L^2}{\pi^2}$, $\dfrac{9\pi^2\hbar^2}{L^2}$, $0{,}30\,\hbar$
- [ ] $0$, $0$, $\dfrac{0{,}010L^2}{\pi^2}$, $\dfrac{9\pi^2\hbar^2}{L^2}$, $2{,}6\,\hbar$
- [ ] $0$, $0$, $\dfrac{0{,}75L^2}{\pi^2}$, $\dfrac{9\pi^2\hbar^2}{L^2}$, $0{,}30\,\hbar$
- [ ] $0$, $\sqrt{0{,}1}\dfrac{3\pi\hbar}{L}$, $\dfrac{0{,}75L^2}{\pi^2}$, $1{,}1\dfrac{9\pi^2\hbar^2}{L^2}$, $2{,}6\,\hbar$

# es
Considera la dinámica cuántica de una partícula en un pozo de potencial infinito unidimensional de ancho $L$, como muestra la figura. La función de onda de la partícula, que está en el segundo estado excitado, es $\Psi(x,t)=\sqrt{\frac2L}\cos\left(\frac{3\pi}{L}x\right)$. Marca la opción correcta para los valores esperados de la posición, $\mean x$, del momento lineal, $\mean p$, del cuadrado de la posición, $\mean{x^2}$, y del cuadrado del momento lineal, $\mean{p^2}$, y para el producto de la incertidumbre en la posición por la incertidumbre en el momento lineal, $\sigma_x\sigma_p$, en ese orden. El cuadrado de la incertidumbre de una magnitud $O$ es $\sigma_O^2=\mean{O^2}-\mean O^2$. Sugerencia: usa las propiedades de las funciones pares e impares.

![Pozo infinito de ancho L centrado en el origen](mq2a-pozo.svg)

# pistas
1. La función de onda es par. ¿Qué paridad tienen $x|\Psi|^2$ y $\Psi\Psi'$?
2. Dentro del pozo toda la energía es cinética: $\mean{p^2}=2mE$. También sale de derivar $\Psi$ dos veces.
3. Para $\mean{x^2}$ usa $\cos^2u=\frac12(1+\cos2u)$ e integra por partes.

# errores

1. Su $\mean{x^2}$ es demasiado pequeño. Además, un producto de $0{,}30\,\hbar$ viola el principio de incertidumbre, que exige al menos $0{,}5\,\hbar$.
2. Su $\mean{x^2}$ no concuerda con su propio producto: $3\sqrt{0{,}010}=0{,}30$, no $2{,}6$.
3. El producto no sale de sus valores esperados: $3\sqrt{0{,}75}\approx2{,}6$. Además, $0{,}30\,\hbar$ viola el principio de incertidumbre.
4. Da un $\mean p$ distinto de cero. La función de onda es real, así que la partícula va igual hacia los dos lados y $\mean p=0$.

# solución
**Valores nulos.** La densidad $|\Psi|^2$ es par, así que $x|\Psi|^2$ es impar y $\mean x=0$. La función es real y par, y su derivada es impar, así que $\Psi\Psi'$ es impar y $\mean p=0$.

**Momento al cuadrado.** Al derivar dos veces, $\Psi''=-\left(\frac{3\pi}{L}\right)^2\Psi$. Como $\Psi$ está normalizada, $\int\Psi^2\,\dd x=1$, y entonces

$$\mean{p^2}=-\hbar^2\int\Psi\Psi''\,\dd x=\frac{9\pi^2\hbar^2}{L^2}$$

**Posición al cuadrado.** Con $\cos^2u=\frac12(1+\cos2u)$,

$$\mean{x^2}=\frac1L\int_{-L/2}^{L/2}x^2\left(1+\cos\frac{6\pi x}{L}\right)\dd x$$

El primer término es la integral de $x^2$:

$$\frac1L\cdot\frac23\left(\frac L2\right)^3=\frac{L^2}{12}$$

El segundo se integra por partes dos veces. Con $k=6\pi/L$, la primitiva es

$$\frac{x^2\sen kx}{k}+\frac{2x\cos kx}{k^2}-\frac{2\sen kx}{k^3}$$

En los bordes $kx=\pm3\pi$: el seno vale 0 y el coseno, $-1$. Solo queda el término del medio:

$$\frac1L\cdot\frac{2L(-1)}{k^2}=-\frac{2L^2}{36\pi^2}=-\frac{L^2}{18\pi^2}$$

Sumamos los dos:

$$\mean{x^2}=\frac{L^2}{12}-\frac{L^2}{18\pi^2}$$

$$\mean{x^2}=\left(\frac{\pi^2}{12}-\frac1{18}\right)\frac{L^2}{\pi^2}\approx\frac{0{,}77L^2}{\pi^2}$$

**Producto.** Como los promedios son nulos, $\sigma_x=\sqrt{\mean{x^2}}$ y $\sigma_p=\sqrt{\mean{p^2}}$:

$$\sigma_x\sigma_p=\sqrt{0{,}767}\frac L\pi\cdot\frac{3\pi\hbar}{L}\approx2{,}6\hbar$$

**Comprobación.** El producto supera el mínimo que permite el principio de incertidumbre, $0{,}5\hbar$, y crece con el nivel. Las opciones con $0{,}30\hbar$ violan ese principio.

**Error común.** Dar a $\mean p$ un valor distinto de cero. Un estado ligado con función de onda real siempre tiene $\mean p=0$: la partícula va igual hacia los dos lados.

**Un detalle del enunciado.** El coeficiente exacto de $\mean{x^2}$ es $\frac{\pi^2}{12}-\frac1{18}=0{,}767$, que se redondea a $0{,}77$. Está [demostrado en Lean](https://github.com/caefisica/lean/blob/master/Caefisica/QuantumMechanics/InfiniteWell.lean). La opción oficial escribe $0{,}75$. El producto $2{,}6\hbar$ sí coincide con el valor exacto, y ninguna otra opción se acerca más.
