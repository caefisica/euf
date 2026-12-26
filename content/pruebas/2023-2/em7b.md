---
title: Voltaje entre las paredes de una arteria con B = 0,10 T
topics: [magnetostatica]
paper: true
---
# pt
Sangue fluindo em uma artéria de diâmetro $d=9{,}0\un{mm}$ pode atingir velocidades de até $v=70\un{cm/s}$ em módulo (veja o desenho esquemático abaixo). Sabendo que há íons no plasma sanguíneo (como Na$^+$, K$^+$, Mg$^{2+}$ e Ca$^{2+}$), estime a máxima diferença de potencial elétrico que pode surgir nas paredes dessa artéria quando sob a ação de um campo magnético de módulo $B=0{,}10\un{T}$ como mostrado na figura?

![Uma artéria horizontal de diâmetro d. Íons positivos se movem para a direita com velocidade v. O campo B entra na página.](em7a-arteria.svg)

- [x] $0{,}63\un{mV}$
- [ ] $63\,\mathrm{\mu V}$
- [ ] $6{,}3\,\mathrm{\mu V}$
- [ ] $0{,}63\,\mathrm{\mu V}$
- [ ] $6{,}3\un{mV}$

# es
La sangre que fluye por una arteria de diámetro $d=9{,}0\un{mm}$ puede alcanzar velocidades de hasta $v=70\un{cm/s}$ en módulo (mira el esquema). En el plasma sanguíneo hay iones (como Na$^+$, K$^+$, Mg$^{2+}$ y Ca$^{2+}$). Estima la máxima diferencia de potencial eléctrico que puede aparecer entre las paredes de esa arteria bajo la acción de un campo magnético de módulo $B=0{,}10\un{T}$, como muestra la figura.

![Una arteria horizontal de diámetro d. Unos iones positivos se mueven hacia la derecha con velocidad v. El campo B entra en la página.](em7a-arteria.svg)

# pistas
1. El campo magnético desvía los iones hacia una pared. La carga que se acumula crea un campo eléctrico.
2. La separación se detiene cuando la fuerza eléctrica equilibra a la magnética: $qE=qvB$.
3. La diferencia de potencial es $E\,d$. Pasa todo a metros y a metros por segundo antes de multiplicar.

# solución
Es el efecto Hall. La fuerza magnética empuja los iones positivos hacia la pared de arriba, y entre las paredes crece un campo eléctrico. La acumulación se detiene cuando las dos fuerzas se equilibran:

$$qE=qvB\quad\Rightarrow\quad E=vB$$

La diferencia de potencial entre las paredes es $V=Ed=vBd$. Con los datos en unidades del SI:

$$V=(0{,}70\un{m/s})(0{,}10\un{T})(9{,}0\times10^{-3}\un{m})$$

$$V=6{,}3\times10^{-4}\un{V}=0{,}63\un{mV}$$

**Comprobación.** La carga $q$ se cancela, así que da lo mismo que los iones lleven una o dos cargas elementales. En números enteros, $7\cdot1\cdot9=63$.

**Error común.** Perder una potencia de diez al convertir. Los centímetros por segundo aportan $10^{-2}$ y los milímetros aportan $10^{-3}$.
