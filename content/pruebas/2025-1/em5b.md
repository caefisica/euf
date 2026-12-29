---
title: Carga dentro de un cubo conductor hueco
topics: [electrostatica]
paper: false
---
# pt
Um cubo condutor maciço possui uma cavidade esférica cujo centro coincide com o centro do cubo. No centro da cavidade há uma carga $q=-12{,}0\ \mu\mathrm C$ (veja a figura). Além da carga no centro da cavidade, o condutor maciço está carregado com uma carga $Q=36{,}0\ \mu\mathrm C$. Pede-se: *i*) a carga $q_C$ na superfície da cavidade esférica; *ii*) a carga $q_F$ em cada uma das faces do cubo.

![Um cubo com uma cavidade esférica no centro. A carga q está no centro da cavidade e o cubo tem carga Q.](cubo.svg)

- [x] $q_C=12{,}0\ \mu\mathrm C;\ \ q_F=4{,}0\ \mu\mathrm C$
- [ ] $q_C=-12{,}0\ \mu\mathrm C;\ \ q_F=4{,}0\ \mu\mathrm C$
- [ ] $q_C=12{,}0\ \mu\mathrm C;\ \ q_F=6{,}0\ \mu\mathrm C$
- [ ] $q_C=-12{,}0\ \mu\mathrm C;\ \ q_F=-4{,}0\ \mu\mathrm C$
- [ ] $q_C=48{,}0\ \mu\mathrm C;\ \ q_F=-2{,}0\ \mu\mathrm C$

# es
Un cubo conductor macizo tiene una cavidad esférica cuyo centro coincide con el centro del cubo. En el centro de la cavidad hay una carga $q=-12{,}0\ \mu\mathrm C$ (mira la figura). Además de la carga en el centro de la cavidad, el conductor macizo está cargado con una carga $Q=36{,}0\ \mu\mathrm C$. Se pide: *i*) la carga $q_C$ en la superficie de la cavidad esférica; *ii*) la carga $q_F$ en cada una de las caras del cubo.

![Un cubo con una cavidad esférica en el centro. La carga q está en el centro de la cavidad y el cubo tiene carga Q.](cubo.svg)

# pistas
1. Dentro del material de un conductor en equilibrio, $\mathbf E=0$. Aplica la ley de Gauss a una superficie que rodee la cavidad por dentro del metal.
2. La carga $Q$ del conductor se reparte entre la superficie de la cavidad y la superficie externa.
3. El metal aísla el exterior de lo que hay en la cavidad, y las seis caras son equivalentes.

# errores

1. La carga de la cavidad tiene el signo de $q$, y debe ser el opuesto. Además, el conductor sumaría $-12+6\cdot4=12\ \mu\mathrm C$ y no $36\ \mu\mathrm C$.
2. Reparte toda la carga $Q$ entre las caras: $36/6=6$. Falta quitar los $12{,}0\ \mu\mathrm C$ que se fueron a la cavidad.
3. Tiene los dos signos cambiados. El conductor sumaría $-36\ \mu\mathrm C$ en lugar de $36\ \mu\mathrm C$.
4. Las cargas suman $36\ \mu\mathrm C$, pero en la cavidad pone $Q-q$. Para anular el campo dentro del conductor debe haber justo $-q=12{,}0\ \mu\mathrm C$.

# solución
En un conductor en equilibrio el campo es cero dentro del metal. Si no lo fuera, las cargas libres se moverían. Con la ley de Gauss, eso dice dónde está cada carga.

**Superficie de la cavidad.** Tomamos una superficie cerrada dentro del metal, alrededor de la cavidad. Ahí $\mathbf E=0$, así que el flujo es cero y la carga total encerrada también. Encierra la carga $q$ y la de la superficie de la cavidad:

$$q+q_C=0\quad\Rightarrow\quad q_C=-q=12{,}0\ \mu\mathrm C$$

**Caras del cubo.** El conductor tiene carga $Q$ en total, y toda está en sus superficies. En la externa queda

$$Q-q_C=36{,}0-12{,}0=24{,}0\ \mu\mathrm C$$

El metal aísla la superficie externa de lo que pasa en la cavidad, y las seis caras del cubo son equivalentes. Esa carga se reparte por igual entre ellas:

$$q_F=\frac{24{,}0\ \mu\mathrm C}{6}=4{,}0\ \mu\mathrm C$$

**Error común.** Dividir $Q$ entre seis olvida que parte de la carga del conductor se fue a la cavidad.
