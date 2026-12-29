---
title: Incertidumbres en el pozo infinito, estado fundamental
topics: [potenciales-1d, formalismo]
paper: true
---
# pt
Considere a dinâmica quântica de uma partícula sob a ação do potencial do tipo poço infinito unidimensional de largura $L$, como mostrado na figura. A função de onda da partícula, que se encontra no estado fundamental, é $\Psi(x)=\sqrt{\frac2L}\cos\left(\frac{\pi}{L}x\right)$. Assinale a opção correta para os valores esperados da posição, $\mean x$, do momento linear, $\mean p$, do quadrado da posição, $\mean{x^2}$, e do quadrado do momento linear, $\mean{p^2}$, e para o produto da incerteza na posição pela incerteza no momento linear, $\sigma_x\sigma_p$, respectivamente. O quadrado da incerteza em uma grandeza $O$ é dado por: $\sigma_O^2=\mean{O^2}-\mean O^2$. Dica: Utilize as propriedades de funções pares e ímpares.

![Poço infinito de largura L centrado na origem](mq2a-pozo.svg)

- [x] $0$, $0$, $\dfrac{0{,}32L^2}{\pi^2}$, $\dfrac{\pi^2\hbar^2}{L^2}$, $0{,}57\,\hbar$
- [ ] $0$, $0$, $\dfrac{0{,}16L^2}{\pi^2}$, $\dfrac{\pi^2\hbar^2}{L^2}$, $0{,}40\,\hbar$
- [ ] $0$, $0$, $\dfrac{0{,}32L^2}{\pi^2}$, $\dfrac{\pi^2\hbar^2}{L^2}$, $0{,}40\,\hbar$
- [ ] $0$, $0$, $\dfrac{0{,}16L^2}{\pi^2}$, $\dfrac{\pi^2\hbar^2}{L^2}$, $0{,}57\,\hbar$
- [ ] $0$, $\sqrt{0{,}1}\dfrac{\pi\hbar}{L}$, $\dfrac{0{,}32L^2}{\pi^2}$, $1{,}1\dfrac{\pi^2\hbar^2}{L^2}$, $0{,}57\,\hbar$

# es
Considera la dinámica cuántica de una partícula en un pozo de potencial infinito unidimensional de ancho $L$, como muestra la figura. La función de onda de la partícula, que está en el estado fundamental, es $\Psi(x)=\sqrt{\frac2L}\cos\left(\frac{\pi}{L}x\right)$. Marca la opción correcta para los valores esperados de la posición, $\mean x$, del momento lineal, $\mean p$, del cuadrado de la posición, $\mean{x^2}$, y del cuadrado del momento lineal, $\mean{p^2}$, y para el producto de la incertidumbre en la posición por la incertidumbre en el momento lineal, $\sigma_x\sigma_p$, en ese orden. El cuadrado de la incertidumbre de una magnitud $O$ es $\sigma_O^2=\mean{O^2}-\mean O^2$. Sugerencia: usa las propiedades de las funciones pares e impares.

![Pozo infinito de ancho L centrado en el origen](mq2a-pozo.svg)

# pistas
1. La función de onda es par. ¿Qué paridad tienen $x|\Psi|^2$ y $\Psi\Psi'$?
2. Dentro del pozo toda la energía es cinética: $\mean{p^2}=2mE$. También sale de derivar $\Psi$ dos veces.
3. Para $\mean{x^2}$ usa $\cos^2u=\frac12(1+\cos2u)$ e integra por partes.

# errores

1. Su $\mean{x^2}$ es la mitad del correcto. Además, un producto de $0{,}40\,\hbar$ viola el principio de incertidumbre, que exige al menos $0{,}5\,\hbar$.
2. Los valores esperados son correctos, pero el producto no sale de ellos: $\sqrt{0{,}32}\approx0{,}57$. Además, $0{,}40\,\hbar$ viola el principio de incertidumbre.
3. Su $\mean{x^2}$ es la mitad del correcto y no concuerda con su propio producto: $\sqrt{0{,}16}=0{,}40$, no $0{,}57$.
4. Da un $\mean p$ distinto de cero. La función de onda es real, así que la partícula va igual hacia los dos lados y $\mean p=0$.

# solución
**Valores nulos.** La densidad $|\Psi|^2$ es par, así que $x|\Psi|^2$ es impar y $\mean x=0$. La función es real y par, y su derivada es impar, así que $\Psi\Psi'$ es impar y $\mean p=0$.

**Momento al cuadrado.** Al derivar dos veces, $\Psi''=-\left(\frac{\pi}{L}\right)^2\Psi$. Como $\Psi$ está normalizada, $\int\Psi^2\,\dd x=1$, y entonces

$$\mean{p^2}=-\hbar^2\int\Psi\Psi''\,\dd x=\frac{\pi^2\hbar^2}{L^2}$$

**Posición al cuadrado.** Con $\cos^2u=\frac12(1+\cos2u)$,

$$\mean{x^2}=\frac1L\int_{-L/2}^{L/2}x^2\left(1+\cos\frac{2\pi x}{L}\right)\dd x$$

El primer término es la integral de $x^2$:

$$\frac1L\cdot\frac23\left(\frac L2\right)^3=\frac{L^2}{12}$$

El segundo se integra por partes dos veces. Con $k=2\pi/L$, la primitiva es

$$\frac{x^2\sen kx}{k}+\frac{2x\cos kx}{k^2}-\frac{2\sen kx}{k^3}$$

En los bordes $kx=\pm\pi$: el seno vale 0 y el coseno, $-1$. Solo queda el término del medio:

$$\frac1L\cdot\frac{2L(-1)}{k^2}=-\frac{2L^2}{4\pi^2}=-\frac{L^2}{2\pi^2}$$

Sumamos los dos:

$$\mean{x^2}=\frac{L^2}{12}-\frac{L^2}{2\pi^2}$$

$$\mean{x^2}=\left(\frac{\pi^2}{12}-\frac12\right)\frac{L^2}{\pi^2}\approx\frac{0{,}32L^2}{\pi^2}$$

**Producto.** Como los promedios son nulos, $\sigma_x=\sqrt{\mean{x^2}}$ y $\sigma_p=\sqrt{\mean{p^2}}$:

$$\sigma_x\sigma_p=\sqrt{0{,}322}\frac L\pi\cdot\frac{\pi\hbar}{L}\approx0{,}57\hbar$$

**Comprobación.** El producto supera por poco el mínimo que permite el principio de incertidumbre, $0{,}5\hbar$. Las opciones con $0{,}40\hbar$ violan ese principio.

**Error común.** Dar a $\mean p$ un valor distinto de cero. Un estado ligado con función de onda real siempre tiene $\mean p=0$: la partícula va igual hacia los dos lados.
