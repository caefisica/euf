---
title: Carga frente a una placa conductora aterrada
topics: [electrostatica]
paper: false
---
# pt
Uma placa condutora plana aterrada de dimensões infinitas se encontra no plano $yz$ de um sistema de coordenadas. Se uma partícula de carga $Q$ se encontra na posição $r\hat x$ sendo $r>0$, a força eletrostática sobre a carga é

- [x] $-\dfrac{Q^2}{16\pi\epsilon_0r^2}\hat x$
- [ ] $\dfrac{Q^2}{16\pi\epsilon_0r^2}\hat x$
- [ ] $\dfrac{Q^2}{4\pi\epsilon_0r^2}\hat x$
- [ ] $-\dfrac{Q^2}{4\pi\epsilon_0r^2}\hat x$
- [ ] 0. Não há interação porque a placa está aterrada.

# es
Una placa conductora plana, aterrada y de dimensiones infinitas está en el plano $yz$ de un sistema de coordenadas. Si una partícula de carga $Q$ está en la posición $r\hat x$, con $r>0$, la fuerza electrostática sobre la carga es

- [x] $-\dfrac{Q^2}{16\pi\epsilon_0r^2}\hat x$
- [ ] $\dfrac{Q^2}{16\pi\epsilon_0r^2}\hat x$
- [ ] $\dfrac{Q^2}{4\pi\epsilon_0r^2}\hat x$
- [ ] $-\dfrac{Q^2}{4\pi\epsilon_0r^2}\hat x$
- [ ] 0. No hay interacción porque la placa está aterrada.

# pistas
1. La carga induce en la placa carga de signo contrario. ¿La fuerza será de atracción o de repulsión?
2. Usa el método de las imágenes: reemplaza la placa por una carga que haga cero el potencial en el plano $yz$.
3. Fíjate en la distancia entre la carga y su imagen, no en la distancia a la placa.

# errores

1. El módulo es correcto, pero el sentido no. La carga inducida tiene signo opuesto a $Q$, así que la placa atrae a la carga.
2. Tiene dos errores: la fuerza es de atracción, y la carga imagen está a $2r$, no a $r$.
3. Usa la distancia $r$ a la placa. La carga imagen está a $2r$, y la fuerza es cuatro veces menor.
4. Aterrar la placa fija su potencial en cero, pero no le impide tener carga inducida. Esa carga atrae a $Q$.

# solución
**Paso 1: el problema de las imágenes.** La placa está aterrada, así que su potencial es cero en todo el plano $yz$. La carga $Q$ atrae hacia la placa carga de signo contrario, y esa carga inducida es la que hace fuerza sobre $Q$. No conocemos su distribución, pero podemos reemplazarla.

Quitamos la placa y ponemos una carga imagen $-Q$ en $-r\hat x$. Un punto $P$ del plano $yz$ está a la misma distancia $s$ de las dos cargas, y su potencial es

$$V(P)=\frac{1}{4\pi\epsilon_0}\left(\frac Qs-\frac Qs\right)=0$$

La imagen da el mismo potencial en el plano y la misma carga en la región $x>0$. La solución del problema electrostático con esas condiciones es única, así que en $x>0$ el campo de la placa es el de la imagen.

**Paso 2: la fuerza.** La distancia entre $Q$ y su imagen es $r+r=2r$. Las cargas tienen signos opuestos y se atraen, así que la fuerza sobre $Q$ apunta hacia la placa, en $-\hat x$:

$$\vec F=-\frac{1}{4\pi\epsilon_0}\frac{Q^2}{(2r)^2}\hat x$$

Con $(2r)^2=4r^2$ queda

$$\vec F=-\frac{Q^2}{16\pi\epsilon_0r^2}\hat x$$

**Comprobación.** $Q$ aparece al cuadrado: una carga positiva y una negativa son atraídas igual. Es lo que se espera, porque la carga inducida siempre tiene el signo contrario.

**Error común.** Usar la distancia $r$ a la placa en lugar de $2r$, que da una fuerza cuatro veces mayor. Tampoco es cero: aterrar la placa fija su potencial, pero no le impide tener carga inducida.
