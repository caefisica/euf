---
title: Función trabajo a partir de un gráfico
topics: [cuantos]
paper: true
---
# pt
A energia cinética máxima de fotoelétrons ejetados de um metal é medida para diversos comprimentos de onda da luz incidente em um experimento que aborda o efeito fotoelétrico. Os dados coletados encontram-se no gráfico abaixo.

```plot
alt: "Energia cinética máxima em função de 100/λ. Os pontos estão sobre uma reta que passa por 6,2 eV em 1,0 nm⁻¹ e por 18,6 eV em 2,0 nm⁻¹ e corta o eixo horizontal perto de 0,5 nm⁻¹."
x: "100/*λ*"
xunit: "nm^{−1}"
y: "*K*_{max}"
yunit: "eV"
xs: [0, 2.2]
ys: [0, 21.6]
xstep: 0.1
ystep: 1
xticks: {0: "0,0", 0.5: "0,5", 1: "1,0", 1.5: "1,5", 2: "2,0"}
yticks: {0: "0", 5: "5", 10: "10", 15: "15", 20: "20"}
marks: [[0.556, 0.69], [0.625, 1.55], [0.714, 2.66], [0.833, 4.13], [1, 6.2], [1.111, 7.58], [1.25, 9.3], [1.429, 11.51], [1.667, 14.47], [2, 18.6]]
size: [340, 240]
```

Através de sua análise, podemos estimar a função trabalho deste metal como:

- [x] $6{,}2\ \mathrm{eV}$.
- [ ] $5{,}1\ \mathrm{eV}$.
- [ ] $0{,}62\ \mathrm{keV}$.
- [ ] $13{,}6\ \mathrm{eV}$.
- [ ] $0{,}51\ \mathrm{eV}$.

# es
En un experimento sobre el efecto fotoeléctrico se mide la energía cinética máxima de los fotoelectrones que salen de un metal para varias longitudes de onda de la luz incidente. Los datos obtenidos están en el gráfico de abajo.

```plot
alt: "Energía cinética máxima en función de 100/λ. Los puntos están sobre una recta que pasa por 6,2 eV en 1,0 nm⁻¹ y por 18,6 eV en 2,0 nm⁻¹ y corta el eje horizontal cerca de 0,5 nm⁻¹."
x: "100/*λ*"
xunit: "nm^{−1}"
y: "*K*_{max}"
yunit: "eV"
xs: [0, 2.2]
ys: [0, 21.6]
xstep: 0.1
ystep: 1
xticks: {0: "0,0", 0.5: "0,5", 1: "1,0", 1.5: "1,5", 2: "2,0"}
yticks: {0: "0", 5: "5", 10: "10", 15: "15", 20: "20"}
marks: [[0.556, 0.69], [0.625, 1.55], [0.714, 2.66], [0.833, 4.13], [1, 6.2], [1.111, 7.58], [1.25, 9.3], [1.429, 11.51], [1.667, 14.47], [2, 18.6]]
size: [340, 240]
```

A partir de estos datos, la función trabajo de este metal se puede estimar en:

# pistas
1. La ecuación de Einstein dice $K_{\max}=\dfrac{hc}{\lambda}-W$. ¿Qué representa $W$ en la recta?
2. Con $hc\approx1240\ \mathrm{eV\,nm}$, la energía del fotón es $12{,}4\ \mathrm{eV}$ por cada unidad del eje horizontal, $100/\lambda$.
3. Elige un punto fácil de leer, como el de $100/\lambda=1{,}0\ \mathrm{nm^{-1}}$.

# errores

1. Con $W=5{,}1\un{eV}$ la recta pasaría por $7{,}3\un{eV}$ en $1{,}0\un{nm^{-1}}$. En el gráfico pasa por $6{,}2\un{eV}$.
2. Olvida el $100$ del eje horizontal y multiplica $0{,}5$ por $1240$. Una función trabajo es de unos pocos $\un{eV}$.
3. Es la energía de ionización del hidrógeno. La función trabajo se lee del gráfico de este metal.
4. Lee el corte con el eje horizontal, cerca de $0{,}5$, como si fuera una energía. Falta multiplicarlo por $12{,}4\un{eV\,nm}$.

# solución
**La ecuación.** Un fotón entrega toda su energía a un electrón. Para salir del metal, el electrón gasta al menos la función trabajo $W$, y el resto es energía cinética:

$$K_{\max}=\frac{hc}\lambda-W$$

**Qué muestra el gráfico.** El eje horizontal es $u=\frac{100}\lambda$, en $\mathrm{nm^{-1}}$. Entonces $\frac1\lambda=\frac u{100}$, y con $hc=1240\ \mathrm{eV\,nm}$:

$$K_{\max}=(12{,}4\ \mathrm{eV\,nm})\,u-W$$

Es una recta. $W$ sale de cualquier punto: es la energía del fotón menos la energía cinética leída.

**La lectura.** En $u=1{,}0\ \mathrm{nm^{-1}}$ el fotón tiene $12{,}4\ \mathrm{eV}$, y el gráfico da $K_{\max}\approx6{,}2\ \mathrm{eV}$:

$$W\approx12{,}4-6{,}2=6{,}2\ \mathrm{eV}$$

**Comprobación.** En $u=2{,}0\ \mathrm{nm^{-1}}$ el fotón tiene $24{,}8\ \mathrm{eV}$ y el gráfico da $18{,}6\ \mathrm{eV}$: la diferencia es otra vez $6{,}2\ \mathrm{eV}$. Además, la recta corta el eje en $u=0{,}5\ \mathrm{nm^{-1}}$, donde el fotón tiene justo $6{,}2\ \mathrm{eV}$: ahí el electrón sale sin energía cinética.

**Error común.** Tomar el corte con el eje horizontal como la función trabajo. Ese número es $\frac{100}\lambda$, no una energía. Falta multiplicarlo por $12{,}4\ \mathrm{eV\,nm}$.
