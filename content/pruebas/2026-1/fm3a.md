---
title: Calor específico de un gas y sus niveles (rotación cerca de 10 K)
topics: [moleculas]
paper: false
---
# pt
O gráfico abaixo é a medida do calor específico molar a volume constante de um gás ideal quântico como função da temperatura. Considere as afirmações a seguir, sendo $k_B$ a constante de Boltzmann.

```plot
alt: "C_V/R em função de T, em escala logarítmica, de 0,1 a 5000 K. Vale 3/2 até perto de 2 K, sobe, passa por um pequeno máximo perto de 8 K e fica em 5/2 até perto de 100 K. Depois sobe e se aproxima de 7/2 acima de 1000 K."
x: "*T*"
xunit: "K"
y: ""
xs: [-1, 4]
ys: [1.5, 3.8]
xstep: 1
ystep: 0.5
grid: true
size: [340, 230]
xticks: {-1: "10^{−1}", 0: "10^0", 1: "10^1", 2: "10^2", 3: "10^3", 4: "10^4"}
yticks: {1.5: "3/2", 2: "2", 2.5: "5/2", 3: "3", 3.5: "7/2"}
labels: [{at: [-0.88, 3.72], text: "*C*_*V*/*R*", anchor: start}]
curves: [{smooth: true, points: [[-1.00, 1.500], [-0.94, 1.500], [-0.88, 1.500], [-0.82, 1.500], [-0.76, 1.500], [-0.70, 1.500], [-0.64, 1.500], [-0.58, 1.500], [-0.52, 1.500], [-0.46, 1.500], [-0.40, 1.500], [-0.34, 1.500], [-0.28, 1.500], [-0.22, 1.500], [-0.16, 1.500], [-0.10, 1.500], [-0.04, 1.500], [0.02, 1.500], [0.08, 1.500], [0.14, 1.500], [0.20, 1.502], [0.26, 1.506], [0.32, 1.519], [0.38, 1.550], [0.44, 1.611], [0.50, 1.713], [0.56, 1.860], [0.62, 2.043], [0.68, 2.236], [0.74, 2.406], [0.80, 2.526], [0.86, 2.586], [0.92, 2.597], [0.98, 2.581], [1.04, 2.557], [1.10, 2.537], [1.16, 2.524], [1.22, 2.515], [1.28, 2.510], [1.34, 2.507], [1.40, 2.505], [1.46, 2.504], [1.52, 2.503], [1.58, 2.502], [1.64, 2.501], [1.70, 2.501], [1.76, 2.501], [1.82, 2.501], [1.88, 2.501], [1.94, 2.502], [2.00, 2.505], [2.06, 2.513], [2.12, 2.529], [2.18, 2.559], [2.24, 2.606], [2.30, 2.670], [2.36, 2.749], [2.42, 2.838], [2.48, 2.931], [2.54, 3.022], [2.60, 3.106], [2.66, 3.181], [2.72, 3.245], [2.78, 3.299], [2.84, 3.343], [2.90, 3.378], [2.96, 3.406], [3.02, 3.427], [3.08, 3.444], [3.14, 3.457], [3.20, 3.467], [3.26, 3.475], [3.32, 3.481], [3.38, 3.486], [3.44, 3.489], [3.50, 3.492], [3.56, 3.494], [3.62, 3.495], [3.68, 3.496]]}]
```

I. Entre 20 K e 100 K, o gás pode ser considerado como constituído por moléculas diatômicas rígidas.
II. Os níveis energéticos de rotação de uma molécula desse gás são $E_{\mathrm{r}}\ell(\ell+1)$, com $\ell=0,1,2,\ldots$ e $E_{\mathrm{r}}/k_B\sim10\un{K}$.
III. Os níveis energéticos de vibração de uma molécula desse gás são $E_{\mathrm{v}}\left(n+\frac12\right)$, com $n=0,1,2,\ldots$ e $E_{\mathrm{v}}/k_B\sim10^3\un{K}$.

Qual das alternativas abaixo é a correta?

- [x] As afirmações I, II e III são verdadeiras.
- [ ] Nenhuma das outras alternativas.
- [ ] Apenas as afirmações II e III são verdadeiras.
- [ ] Apenas as afirmações I e III são verdadeiras.
- [ ] Apenas as afirmações I e II são verdadeiras.

# es
El gráfico de abajo es la medida del calor específico molar a volumen constante de un gas ideal cuántico en función de la temperatura. Considera las siguientes afirmaciones, donde $k_B$ es la constante de Boltzmann.

```plot
alt: "C_V/R en función de T, en escala logarítmica, de 0,1 a 5000 K. Vale 3/2 hasta cerca de 2 K, sube, pasa por un pequeño máximo cerca de 8 K y se queda en 5/2 hasta cerca de 100 K. Después sube y se acerca a 7/2 por encima de 1000 K."
x: "*T*"
xunit: "K"
y: ""
xs: [-1, 4]
ys: [1.5, 3.8]
xstep: 1
ystep: 0.5
grid: true
size: [340, 230]
xticks: {-1: "10^{−1}", 0: "10^0", 1: "10^1", 2: "10^2", 3: "10^3", 4: "10^4"}
yticks: {1.5: "3/2", 2: "2", 2.5: "5/2", 3: "3", 3.5: "7/2"}
labels: [{at: [-0.88, 3.72], text: "*C*_*V*/*R*", anchor: start}]
curves: [{smooth: true, points: [[-1.00, 1.500], [-0.94, 1.500], [-0.88, 1.500], [-0.82, 1.500], [-0.76, 1.500], [-0.70, 1.500], [-0.64, 1.500], [-0.58, 1.500], [-0.52, 1.500], [-0.46, 1.500], [-0.40, 1.500], [-0.34, 1.500], [-0.28, 1.500], [-0.22, 1.500], [-0.16, 1.500], [-0.10, 1.500], [-0.04, 1.500], [0.02, 1.500], [0.08, 1.500], [0.14, 1.500], [0.20, 1.502], [0.26, 1.506], [0.32, 1.519], [0.38, 1.550], [0.44, 1.611], [0.50, 1.713], [0.56, 1.860], [0.62, 2.043], [0.68, 2.236], [0.74, 2.406], [0.80, 2.526], [0.86, 2.586], [0.92, 2.597], [0.98, 2.581], [1.04, 2.557], [1.10, 2.537], [1.16, 2.524], [1.22, 2.515], [1.28, 2.510], [1.34, 2.507], [1.40, 2.505], [1.46, 2.504], [1.52, 2.503], [1.58, 2.502], [1.64, 2.501], [1.70, 2.501], [1.76, 2.501], [1.82, 2.501], [1.88, 2.501], [1.94, 2.502], [2.00, 2.505], [2.06, 2.513], [2.12, 2.529], [2.18, 2.559], [2.24, 2.606], [2.30, 2.670], [2.36, 2.749], [2.42, 2.838], [2.48, 2.931], [2.54, 3.022], [2.60, 3.106], [2.66, 3.181], [2.72, 3.245], [2.78, 3.299], [2.84, 3.343], [2.90, 3.378], [2.96, 3.406], [3.02, 3.427], [3.08, 3.444], [3.14, 3.457], [3.20, 3.467], [3.26, 3.475], [3.32, 3.481], [3.38, 3.486], [3.44, 3.489], [3.50, 3.492], [3.56, 3.494], [3.62, 3.495], [3.68, 3.496]]}]
```

I. Entre 20 K y 100 K, se puede considerar que el gas está formado por moléculas diatómicas rígidas.
II. Los niveles de energía de rotación de una molécula de este gas son $E_{\mathrm{r}}\ell(\ell+1)$, con $\ell=0,1,2,\ldots$ y $E_{\mathrm{r}}/k_B\sim10\un{K}$.
III. Los niveles de energía de vibración de una molécula de este gas son $E_{\mathrm{v}}\left(n+\frac12\right)$, con $n=0,1,2,\ldots$ y $E_{\mathrm{v}}/k_B\sim10^3\un{K}$.

¿Cuál de las siguientes alternativas es la correcta?

- [x] Las afirmaciones I, II y III son verdaderas.
- [ ] Ninguna de las otras alternativas.
- [ ] Solo las afirmaciones II y III son verdaderas.
- [ ] Solo las afirmaciones I y III son verdaderas.
- [ ] Solo las afirmaciones I y II son verdaderas.

# pistas
1. Cada meseta cuenta los movimientos activos. La traslación aporta $\frac32R$. ¿Cuánto aportan la rotación y la vibración de una molécula diatómica?
2. Un movimiento está congelado mientras $\kB T$ es mucho menor que la separación entre sus niveles.
3. Cada subida de la curva marca una temperatura característica. Lee en el gráfico, con la escala logarítmica, en qué potencia de 10 ocurre cada una.

# errores
1. Las tres afirmaciones se leen en el gráfico: el valor $\frac52$ entre 20 K y 100 K, y las subidas cerca de 10 K y cerca de $10^3$ K.
2. Descarta I, que es cierta. Entre 20 K y 100 K se lee $C_V=\frac52R$: tres grados de traslación y dos de rotación, sin vibración.
3. Descarta II, que es cierta. La rotación se activa donde $C_V$ sube de $\frac32R$ a $\frac52R$, a unos pocos kelvin, y eso da $E_{\mathrm r}/k_B\sim10\un{K}$.
4. Descarta III, que es cierta. La vibración se activa donde $C_V$ sube de $\frac52R$ a $\frac72R$, a cientos de kelvin, y eso da $E_{\mathrm v}/k_B\sim10^3\un{K}$.

# solución
Las mesetas dicen qué movimientos están activos:

- $C_V=\frac32R$: solo traslación.
- $C_V=\frac52R$: traslación y rotación (dos grados de libertad más).
- $C_V=\frac72R$: también vibración, que aporta $R$ entre energía cinética y potencial.

**I es verdadera.** Entre 20 K y 100 K la curva está en la meseta de $\frac52R$. Las moléculas se trasladan y rotan, pero no vibran: se comportan como diatómicas rígidas.

**II es verdadera.** Los niveles de un rotor rígido son $E_{\mathrm r}\ell(\ell+1)$. La rotación se activa cuando $\kB T$ se acerca a $E_{\mathrm r}$. En el gráfico eso ocurre entre 2 K y 10 K, así que $E_{\mathrm r}/k_B\sim10\un{K}$.

**III es verdadera.** Los niveles de un oscilador armónico son $E_{\mathrm v}\left(n+\frac12\right)$. La vibración se activa entre $10^2$ K y $10^3$ K, así que $E_{\mathrm v}/k_B\sim10^3\un{K}$.

**Comprobación.** Para un oscilador, $C_V$ llega a la mitad de su aporte cuando $\kB T\approx E_{\mathrm v}/3$. En el gráfico $C_V=3R$ cerca de 330 K, y eso da $E_{\mathrm v}/k_B\approx1000\un{K}$.
