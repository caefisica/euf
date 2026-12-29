---
title: Voltaje entre las paredes de una arteria con B = 0,20 T
topics: [magnetostatica]
paper: true
---
# pt
Sangue fluindo em uma artéria de diâmetro $d=8{,}0\un{mm}$ pode atingir velocidades de até $v=60\un{cm/s}$ em módulo (veja o desenho esquemático abaixo). Sabendo que há íons no plasma sanguíneo (como Na$^+$, K$^+$, Mg$^{2+}$ e Ca$^{2+}$), estime a máxima diferença de potencial elétrico que pode surgir nas paredes dessa artéria quando sob a ação de um campo magnético de módulo $B=0{,}20\un{T}$ como mostrado na figura?

![Uma artéria horizontal de diâmetro d. Íons positivos se movem para a direita com velocidade v. O campo B entra na página.](em7a-arteria.svg)

- [x] $0{,}96\un{mV}$
- [ ] $9{,}6\un{mV}$
- [ ] $9{,}6\,\mathrm{\mu V}$
- [ ] $0{,}96\,\mathrm{\mu V}$
- [ ] $96\,\mathrm{\mu V}$

# es
La sangre que fluye por una arteria de diámetro $d=8{,}0\un{mm}$ puede alcanzar velocidades de hasta $v=60\un{cm/s}$ en módulo (mira el esquema). En el plasma sanguíneo hay iones (como Na$^+$, K$^+$, Mg$^{2+}$ y Ca$^{2+}$). Estima la máxima diferencia de potencial eléctrico que puede aparecer entre las paredes de esa arteria bajo la acción de un campo magnético de módulo $B=0{,}20\un{T}$, como muestra la figura.

![Una arteria horizontal de diámetro d. Unos iones positivos se mueven hacia la derecha con velocidad v. El campo B entra en la página.](em7a-arteria.svg)

# pistas
1. El campo magnético desvía los iones hacia una pared. La carga que se acumula crea un campo eléctrico.
2. La separación se detiene cuando la fuerza eléctrica equilibra a la magnética: $qE=qvB$.
3. La diferencia de potencial es $E\,d$. Pasa todo a metros y a metros por segundo antes de multiplicar.

# errores

1. Es 10 veces mayor. Sale si el diámetro se toma como $8{,}0\un{cm}$ en vez de $8{,}0\un{mm}$.
2. Es 100 veces menor. Sale si la conversión de centímetros a metros se aplica dos veces a la velocidad.
3. Tiene las cifras correctas, pero con microvoltios en vez de milivoltios: es 1000 veces menor.
4. Es 10 veces menor. Sale si la velocidad se convierte con $10^{-3}$, como si estuviera en milímetros por segundo.

# solución
Es el efecto Hall. Los iones se mueven con la sangre dentro de un campo magnético, y la fuerza $q\,\vec v\times\vec B$ los desvía.

**La dirección.** Tomamos $\hat x$ hacia la derecha, $\hat y$ hacia arriba y $\hat z$ hacia afuera de la página. La velocidad es $v\,\hat x$ y el campo, $-B\,\hat z$:

$$\vec v\times\vec B=-vB\,\hat x\times\hat z=vB\,\hat y$$

Los iones positivos van hacia la pared de arriba y los negativos hacia la de abajo. Entre las paredes crece un campo eléctrico que se opone a la acumulación.

**El equilibrio.** La acumulación se detiene cuando la fuerza eléctrica iguala a la magnética. Ahí el voltaje es el máximo:

$$qE=qvB\quad\Rightarrow\quad E=vB$$

**El voltaje.** Entre las paredes hay una distancia $d$, así que $V=Ed=vBd$. Usamos la velocidad máxima, porque se pide la mayor diferencia de potencial. Los datos en el SI son $v=0{,}60\un{m/s}$ y $d=8{,}0\times10^{-3}\un{m}$:

$$V=(0{,}60\un{m/s})(0{,}20\un{T})(8{,}0\times10^{-3}\un{m})$$

$$V=9{,}6\times10^{-4}\un{V}=0{,}96\un{mV}$$

**Comprobación.** La carga $q$ se cancela, así que da lo mismo que los iones lleven una o dos cargas elementales. En números enteros, $6\cdot2\cdot8=96$.

**Error común.** Perder una potencia de diez al convertir. Los centímetros por segundo aportan $10^{-2}$ y los milímetros aportan $10^{-3}$.
