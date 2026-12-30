---
title: Función trabajo de otro metal a partir de sus datos
topics: [cuantos]
paper: true
---
# pt
A energia cinética máxima de fotoelétrons ejetados de um metal é medida para diversos comprimentos de onda da luz incidente em um experimento que aborda o efeito fotoelétrico. Os dados coletados encontram-se no gráfico abaixo.

```plot
alt: "Energia cinética máxima em função de 100/λ. Os pontos estão sobre uma reta que passa por 8,9 eV em 1,0 nm⁻¹ e por 12 eV em 1,25 nm⁻¹ e corta o eixo horizontal perto de 0,3 nm⁻¹."
x: "100/*λ*"
xunit: "nm^{−1}"
y: "*K*_{max}"
yunit: "eV"
xs: [0, 1.5]
ys: [0, 15]
xstep: 0.1
ystep: 1
xticks: {0: "0,0", 0.5: "0,5", 1: "1,0", 1.5: "1,5"}
yticks: {0: "0", 5: "5", 10: "10", 15: "15"}
marks: [[0.345, 0.78], [0.37, 1.09], [0.4, 1.46], [0.435, 1.89], [0.476, 2.4], [0.556, 3.39], [0.625, 4.25], [0.714, 5.36], [0.833, 6.83], [1, 8.9], [1.111, 10.28], [1.25, 12]]
size: [340, 240]
```

Através de sua análise, podemos estimar a função trabalho do metal como:

- [x] $3{,}7\ \mathrm{eV}$.
- [ ] $3{,}0\ \mathrm{eV}$.
- [ ] $13{,}6\ \mathrm{eV}$.
- [ ] $0{,}3\ \mathrm{keV}$.
- [ ] $1{,}5\ \mathrm{eV}$.

# es
En un experimento sobre el efecto fotoeléctrico se mide la energía cinética máxima de los fotoelectrones que salen de un metal para varias longitudes de onda de la luz incidente. Los datos obtenidos están en el gráfico de abajo.

```plot
alt: "Energía cinética máxima en función de 100/λ. Los puntos están sobre una recta que pasa por 8,9 eV en 1,0 nm⁻¹ y por 12 eV en 1,25 nm⁻¹ y corta el eje horizontal cerca de 0,3 nm⁻¹."
x: "100/*λ*"
xunit: "nm^{−1}"
y: "*K*_{max}"
yunit: "eV"
xs: [0, 1.5]
ys: [0, 15]
xstep: 0.1
ystep: 1
xticks: {0: "0,0", 0.5: "0,5", 1: "1,0", 1.5: "1,5"}
yticks: {0: "0", 5: "5", 10: "10", 15: "15"}
marks: [[0.345, 0.78], [0.37, 1.09], [0.4, 1.46], [0.435, 1.89], [0.476, 2.4], [0.556, 3.39], [0.625, 4.25], [0.714, 5.36], [0.833, 6.83], [1, 8.9], [1.111, 10.28], [1.25, 12]]
size: [340, 240]
```

A partir de estos datos, la función trabajo del metal se puede estimar en:

# pistas
1. La ecuación de Einstein dice $K_{\max}=\dfrac{hc}{\lambda}-W$. ¿Qué representa $W$ en la recta?
2. Con $hc\approx1240\ \mathrm{eV\,nm}$, la energía del fotón es $12{,}4\ \mathrm{eV}$ por cada unidad del eje horizontal, $100/\lambda$.
3. Elige un punto fácil de leer, como el de $100/\lambda=1{,}0\ \mathrm{nm^{-1}}$.

# errores

1. Con $W=3{,}0\un{eV}$ la recta pasaría por $9{,}4\un{eV}$ en $1{,}0\un{nm^{-1}}$. En el gráfico pasa por $8{,}9\un{eV}$.
2. Es la energía de ionización del hidrógeno. La función trabajo se lee del gráfico de este metal.
3. Olvida el $100$ del eje horizontal y multiplica el corte por $1240$ en lugar de $12{,}4$. Una función trabajo es de unos pocos $\un{eV}$.
4. Con $W=1{,}5\un{eV}$ la recta pasaría por $10{,}9\un{eV}$ en $1{,}0\un{nm^{-1}}$. En el gráfico pasa por $8{,}9\un{eV}$.

# solución
**La ecuación.** Un fotón entrega toda su energía a un electrón. Para salir del metal, el electrón gasta al menos la función trabajo $W$, y el resto es energía cinética:

$$K_{\max}=\frac{hc}\lambda-W$$

**Qué muestra el gráfico.** El eje horizontal es $u=\frac{100}\lambda$, en $\mathrm{nm^{-1}}$. Entonces $\frac1\lambda=\frac u{100}$, y con $hc=1240\ \mathrm{eV\,nm}$:

$$K_{\max}=(12{,}4\ \mathrm{eV\,nm})\,u-W$$

Es una recta. $W$ sale de cualquier punto: es la energía del fotón menos la energía cinética leída.

**La lectura.** En $u=1{,}0\ \mathrm{nm^{-1}}$ el fotón tiene $12{,}4\ \mathrm{eV}$, y el gráfico da $K_{\max}\approx8{,}9\ \mathrm{eV}$:

$$W\approx12{,}4-8{,}9=3{,}5\ \mathrm{eV}$$

La opción más cercana es $3{,}7\ \mathrm{eV}$.

**Comprobación.** Donde $K_{\max}=0$, el fotón tiene justo la energía $W$. Si se prolonga la recta, corta el eje cerca de $u\approx0{,}3\ \mathrm{nm^{-1}}$, y $W\approx12{,}4\times0{,}3\approx3{,}7\ \mathrm{eV}$.

**Un detalle del enunciado.** Los puntos leídos con cuidado dan $3{,}5\ \mathrm{eV}$, no $3{,}7$. El valor oficial sale de redondear a $0{,}3$ el corte con el eje, que en realidad está en $0{,}28$. No cambia la respuesta, porque la siguiente opción es $3{,}0\ \mathrm{eV}$.

**Error común.** Tomar el corte con el eje horizontal como la función trabajo. Ese número es $\frac{100}\lambda$, no una energía. Falta multiplicarlo por $12{,}4\ \mathrm{eV\,nm}$.
