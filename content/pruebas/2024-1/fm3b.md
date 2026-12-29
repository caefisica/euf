---
title: Niveles más bajos en un pozo gaussiano profundo
topics: [moleculas]
paper: true
---
# pt
```plot
alt: Gráfico de V(x)/V0 em função de x/d. É um poço simétrico com mínimo −1 em x = 0, que tende a 0 dos dois lados.
x: "*x*/*d*"
y: ""
xs: [-5.2, 5.2]
ys: [-1.05, 0.05]
xticks: {"-4": "−4", "-2": "−2", "0": "0", "2": "2", "4": "4"}
yticks: {"-1.0": "−1,0", "-0.8": "−0,8", "-0.6": "−0,6", "-0.4": "−0,4", "-0.2": "−0,2", "0.0": "0,0"}
vlines: [0]
size: [340, 200]
labels: [{at: [-5, 0.12], text: "*V*(*x*)/*V*_0"}]
curves: [{smooth: true, points: [[-5.0, -0.0], [-4.75, -0.0], [-4.5, -0.0], [-4.25, -0.0], [-4.0, -0.0], [-3.75, -0.001], [-3.5, -0.002], [-3.25, -0.005], [-3.0, -0.011], [-2.75, -0.023], [-2.5, -0.044], [-2.25, -0.08], [-2.0, -0.135], [-1.75, -0.216], [-1.5, -0.325], [-1.25, -0.458], [-1.0, -0.607], [-0.75, -0.755], [-0.5, -0.882], [-0.25, -0.969], [0.0, -1.0], [0.25, -0.969], [0.5, -0.882], [0.75, -0.755], [1.0, -0.607], [1.25, -0.458], [1.5, -0.325], [1.75, -0.216], [2.0, -0.135], [2.25, -0.08], [2.5, -0.044], [2.75, -0.023], [3.0, -0.011], [3.25, -0.005], [3.5, -0.002], [3.75, -0.001], [4.0, -0.0], [4.25, -0.0], [4.5, -0.0], [4.75, -0.0], [5.0, -0.0]]}]
```

Uma partícula de massa $m$ está sujeita ao potencial unidimensional $V(x)=-V_0\exp\left(-\frac{x^2}{2d^2}\right)$ (ilustrado acima), onde $V_0$ e $d$ são constantes positivas. Para $V_0$ suficientemente grande, a diferença de energia entre os dois estados ligados de mais baixa energia é aproximadamente igual a:

- [x] $\dfrac{\hbar}{d}\sqrt{\dfrac{V_0}{m}}$
- [ ] $\dfrac{2\hbar}{d}\sqrt{\dfrac{V_0}{m}}$
- [ ] $\dfrac{\hbar}{2d}\sqrt{\dfrac{V_0}{m}}$
- [ ] $\dfrac{4\hbar}{d}\sqrt{\dfrac{V_0}{m}}$
- [ ] $\dfrac{\hbar}{4d}\sqrt{\dfrac{V_0}{m}}$

# es
```plot
alt: Gráfico de V(x)/V0 en función de x/d. Es un pozo simétrico con mínimo −1 en x = 0, que tiende a 0 a los dos lados.
x: "*x*/*d*"
y: ""
xs: [-5.2, 5.2]
ys: [-1.05, 0.05]
xticks: {"-4": "−4", "-2": "−2", "0": "0", "2": "2", "4": "4"}
yticks: {"-1.0": "−1,0", "-0.8": "−0,8", "-0.6": "−0,6", "-0.4": "−0,4", "-0.2": "−0,2", "0.0": "0,0"}
vlines: [0]
size: [340, 200]
labels: [{at: [-5, 0.12], text: "*V*(*x*)/*V*_0"}]
curves: [{smooth: true, points: [[-5.0, -0.0], [-4.75, -0.0], [-4.5, -0.0], [-4.25, -0.0], [-4.0, -0.0], [-3.75, -0.001], [-3.5, -0.002], [-3.25, -0.005], [-3.0, -0.011], [-2.75, -0.023], [-2.5, -0.044], [-2.25, -0.08], [-2.0, -0.135], [-1.75, -0.216], [-1.5, -0.325], [-1.25, -0.458], [-1.0, -0.607], [-0.75, -0.755], [-0.5, -0.882], [-0.25, -0.969], [0.0, -1.0], [0.25, -0.969], [0.5, -0.882], [0.75, -0.755], [1.0, -0.607], [1.25, -0.458], [1.5, -0.325], [1.75, -0.216], [2.0, -0.135], [2.25, -0.08], [2.5, -0.044], [2.75, -0.023], [3.0, -0.011], [3.25, -0.005], [3.5, -0.002], [3.75, -0.001], [4.0, -0.0], [4.25, -0.0], [4.5, -0.0], [4.75, -0.0], [5.0, -0.0]]}]
```

Una partícula de masa $m$ está sometida al potencial unidimensional $V(x)=-V_0\exp\left(-\frac{x^2}{2d^2}\right)$ (ilustrado arriba), donde $V_0$ y $d$ son constantes positivas. Para $V_0$ suficientemente grande, la diferencia de energía entre los dos estados ligados de menor energía es aproximadamente igual a:

# pistas
1. Si el pozo es muy profundo, los estados más bajos quedan muy cerca del mínimo. ¿A qué se parece ahí el potencial?
2. Desarrolla $V(x)$ hasta el orden $x^2$. Usa $\ee^{-u}\approx1-u$ para $u$ pequeño.
3. Compara con $\frac12m\omega^2x^2$. ¿Cuánto separa dos niveles vecinos de un oscilador?

# errores

1. Es $2\hbar\omega$, la separación entre el primer nivel y el tercero, no entre los dos primeros.
2. Es $\hbar\omega/2$, la energía del estado fundamental medida desde el fondo del pozo, no la separación entre los dos niveles.
3. Necesita $m\omega^2=16V_0/d^2$, y la curvatura del pozo en $x=0$ es $V_0/d^2$.
4. Necesita $m\omega^2=V_0/(16d^2)$, y la curvatura del pozo en $x=0$ es $V_0/d^2$.

# solución
Cerca de su mínimo, un potencial suave se parece a una parábola, que es el potencial de un oscilador armónico. Con $V_0$ grande el pozo es profundo, y los estados de menor energía quedan concentrados cerca de $x=0$, donde ese parecido vale.

**El potencial cerca del mínimo.** Para $u$ pequeño, $e^{-u}\approx1-u$. Con $u=x^2/2d^2$:

$$V(x)\approx-V_0\left(1-\frac{x^2}{2d^2}\right)=-V_0+\frac{V_0}{2d^2}x^2$$

La constante $-V_0$ baja todos los niveles por igual y no cambia sus diferencias.

**La frecuencia.** El potencial de un oscilador es $\frac12m\omega^2x^2$. Igualamos los coeficientes de $x^2$:

$$\frac12m\omega^2=\frac{V_0}{2d^2}$$

$$\omega^2=\frac{V_0}{md^2}\quad\Rightarrow\quad\omega=\frac1d\sqrt{\frac{V_0}{m}}$$

**La diferencia de energía.** Los niveles del oscilador son $E_n=\hbar\omega\left(n+\frac12\right)$. Los niveles vecinos de un oscilador están separados por $\hbar\omega$:

$$E_1-E_0\approx\hbar\omega=\frac{\hbar}{d}\sqrt{\frac{V_0}{m}}$$

**Comprobación.** El ancho del estado fundamental cumple $x_0^2\sim\hbar/(m\omega)$, que disminuye como $1/\sqrt{V_0}$. Para $V_0$ grande, $x_0\ll d$ y la aproximación es buena.

**Error común.** Tomar la energía del estado fundamental, $\hbar\omega/2$, en lugar de la separación entre niveles.
