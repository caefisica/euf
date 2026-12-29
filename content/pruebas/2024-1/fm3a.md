---
title: Niveles más bajos en un pozo de tanh² profundo
topics: [moleculas]
paper: true
---
# pt
```plot
alt: Gráfico de V(x)/V0 em função de x/d. É um poço simétrico com mínimo 0 em x = 0, que tende a 1 dos dois lados.
x: "*x*/*d*"
y: ""
xs: [-5.2, 5.2]
ys: [-0.05, 1.05]
xticks: {"-4": "−4", "-2": "−2", "0": "0", "2": "2", "4": "4"}
yticks: {"0.0": "0,0", "0.2": "0,2", "0.4": "0,4", "0.6": "0,6", "0.8": "0,8", "1.0": "1,0"}
vlines: [0]
size: [340, 200]
labels: [{at: [-5, 1.12], text: "*V*(*x*)/*V*_0"}]
curves: [{smooth: true, points: [[-5.0, 1.0], [-4.75, 1.0], [-4.5, 1.0], [-4.25, 0.999], [-4.0, 0.999], [-3.75, 0.998], [-3.5, 0.996], [-3.25, 0.994], [-3.0, 0.99], [-2.75, 0.984], [-2.5, 0.973], [-2.25, 0.957], [-2.0, 0.929], [-1.75, 0.886], [-1.5, 0.819], [-1.25, 0.72], [-1.0, 0.58], [-0.75, 0.403], [-0.5, 0.214], [-0.25, 0.06], [0.0, 0.0], [0.25, 0.06], [0.5, 0.214], [0.75, 0.403], [1.0, 0.58], [1.25, 0.72], [1.5, 0.819], [1.75, 0.886], [2.0, 0.929], [2.25, 0.957], [2.5, 0.973], [2.75, 0.984], [3.0, 0.99], [3.25, 0.994], [3.5, 0.996], [3.75, 0.998], [4.0, 0.999], [4.25, 0.999], [4.5, 1.0], [4.75, 1.0], [5.0, 1.0]]}]
```

Uma partícula de massa $m$ está sujeita ao potencial unidimensional $V(x)=V_0\tanh^2(x/d)$ (ilustrado acima), onde $V_0$ e $d$ são constantes positivas. Para $V_0$ suficientemente grande, a diferença de energia entre os dois estados ligados de mais baixa energia é aproximadamente igual a:

- [x] $\dfrac{\hbar}{d}\sqrt{\dfrac{2V_0}{m}}$
- [ ] $\dfrac{\hbar}{d}\sqrt{\dfrac{V_0}{m}}$
- [ ] $\dfrac{\hbar}{d}\sqrt{\dfrac{V_0}{2m}}$
- [ ] $\dfrac{2\hbar}{d}\sqrt{\dfrac{V_0}{m}}$
- [ ] $\dfrac{\hbar}{2d}\sqrt{\dfrac{V_0}{m}}$

# es
```plot
alt: Gráfico de V(x)/V0 en función de x/d. Es un pozo simétrico con mínimo 0 en x = 0, que tiende a 1 a los dos lados.
x: "*x*/*d*"
y: ""
xs: [-5.2, 5.2]
ys: [-0.05, 1.05]
xticks: {"-4": "−4", "-2": "−2", "0": "0", "2": "2", "4": "4"}
yticks: {"0.0": "0,0", "0.2": "0,2", "0.4": "0,4", "0.6": "0,6", "0.8": "0,8", "1.0": "1,0"}
vlines: [0]
size: [340, 200]
labels: [{at: [-5, 1.12], text: "*V*(*x*)/*V*_0"}]
curves: [{smooth: true, points: [[-5.0, 1.0], [-4.75, 1.0], [-4.5, 1.0], [-4.25, 0.999], [-4.0, 0.999], [-3.75, 0.998], [-3.5, 0.996], [-3.25, 0.994], [-3.0, 0.99], [-2.75, 0.984], [-2.5, 0.973], [-2.25, 0.957], [-2.0, 0.929], [-1.75, 0.886], [-1.5, 0.819], [-1.25, 0.72], [-1.0, 0.58], [-0.75, 0.403], [-0.5, 0.214], [-0.25, 0.06], [0.0, 0.0], [0.25, 0.06], [0.5, 0.214], [0.75, 0.403], [1.0, 0.58], [1.25, 0.72], [1.5, 0.819], [1.75, 0.886], [2.0, 0.929], [2.25, 0.957], [2.5, 0.973], [2.75, 0.984], [3.0, 0.99], [3.25, 0.994], [3.5, 0.996], [3.75, 0.998], [4.0, 0.999], [4.25, 0.999], [4.5, 1.0], [4.75, 1.0], [5.0, 1.0]]}]
```

Una partícula de masa $m$ está sometida al potencial unidimensional $V(x)=V_0\tanh^2(x/d)$ (ilustrado arriba), donde $V_0$ y $d$ son constantes positivas. Para $V_0$ suficientemente grande, la diferencia de energía entre los dos estados ligados de menor energía es aproximadamente igual a:

# pistas
1. Si el pozo es muy profundo, los estados más bajos quedan muy cerca del mínimo. ¿A qué se parece ahí el potencial?
2. Desarrolla $V(x)$ hasta el orden $x^2$. Usa $\tanh u\approx u$ para $u$ pequeño.
3. Compara con $\frac12m\omega^2x^2$. ¿Cuánto separa dos niveles vecinos de un oscilador?

# errores

1. Olvida el $\frac12$ de la energía potencial del oscilador y toma $m\omega^2=V_0/d^2$ en vez de $2V_0/d^2$.
2. Es $\hbar\omega/2$, la energía del estado fundamental medida desde el fondo del pozo, no la separación entre los dos niveles.
3. Necesita $m\omega^2=4V_0/d^2$, el doble de la curvatura que tiene el pozo en $x=0$.
4. Junta dos errores: toma $m\omega^2=V_0/d^2$ y da $\hbar\omega/2$ en vez de $\hbar\omega$.

# solución
Cerca de su mínimo, un potencial suave se parece a una parábola, que es el potencial de un oscilador armónico. Con $V_0$ grande el pozo es profundo, y los estados de menor energía quedan concentrados cerca de $x=0$, donde ese parecido vale.

**El potencial cerca del mínimo.** Para $u$ pequeño, $\tanh u\approx u$. Con $u=x/d$:

$$V(x)=V_0\tanh^2\frac xd\approx V_0\frac{x^2}{d^2}$$

**La frecuencia.** El potencial de un oscilador es $\frac12m\omega^2x^2$. Igualamos los coeficientes de $x^2$:

$$\frac12m\omega^2=\frac{V_0}{d^2}$$

$$\omega^2=\frac{2V_0}{md^2}\quad\Rightarrow\quad\omega=\frac1d\sqrt{\frac{2V_0}{m}}$$

**La diferencia de energía.** Los niveles del oscilador son $E_n=\hbar\omega\left(n+\frac12\right)$. Los niveles vecinos de un oscilador están separados por $\hbar\omega$:

$$E_1-E_0\approx\hbar\omega=\frac{\hbar}{d}\sqrt{\frac{2V_0}{m}}$$

**Comprobación.** El ancho del estado fundamental cumple $x_0^2\sim\hbar/(m\omega)$, que disminuye como $1/\sqrt{V_0}$. Para $V_0$ grande, $x_0\ll d$ y la aproximación es buena.

**Error común.** Tomar $m\omega^2=V_0/d^2$ y olvidar el $\frac12$ de la energía potencial del oscilador.
