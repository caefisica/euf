---
title: Razón carga-masa a partir de un gráfico
topics: [magnetostatica, electrostatica]
paper: true
---
# pt
Partículas de carga $q$ e massa $m$ são aceleradas a partir do repouso ($v_i=0$) por uma diferença de potencial $\phi$. Em seguida, as partículas entram numa região de campo magnético perpendicular à velocidade das mesmas, e passam a descrever uma trajetória circular de raio $r$ (veja a figura). O módulo do campo magnético é $B=0{,}5\ \mathrm T$. O gráfico apresenta os resultados para os valores de $r^2$ obtidos com a repetição do experimento, para o mesmo tipo de partícula, variando-se a diferença de potencial $\phi$. Qual é o valor da razão $q/m$ dessas partículas?

![A partícula parte do repouso, atravessa a diferença de potencial φ em linha reta e entra no campo B, que aponta para dentro da página. Ali descreve meia circunferência e sai à distância 2r da entrada.](trayectoria.svg)

```plot
alt: "r² em função de φ: os pontos medidos seguem uma reta que passa pela origem e chega a 0,4 m² em 10 × 10⁴ V."
x: "𝜙"
xunit: "10^4 V"
y: "*r*^2"
yunit: "m^2"
xs: [0, 10]
ys: [0, 0.4]
xstep: 2
ystep: 0.1
grid: true
xticks: {0: "0", 2: "2,0", 4: "4,0", 6: "6,0", 8: "8,0", 10: "10,0"}
yticks: {0.1: "0,1", 0.2: "0,2", 0.3: "0,3", 0.4: "0,4"}
marks: [[1, 0.04], [2, 0.08], [3, 0.11], [4, 0.165], [5, 0.2], [6, 0.23], [7, 0.29], [8, 0.31], [9, 0.355]]
curves: [{points: [[0, 0], [10, 0.4]]}]
```

- [x] $q/m=2{,}0\times10^{6}\ \mathrm{C/kg}$
- [ ] $q/m=5{,}0\times10^{-7}\ \mathrm{C/kg}$
- [ ] $q/m=1{,}0\times10^{6}\ \mathrm{C/kg}$
- [ ] $q/m=2{,}0\times10^{2}\ \mathrm{C/kg}$
- [ ] $q/m=1{,}0\times10^{2}\ \mathrm{C/kg}$

# es
Unas partículas de carga $q$ y masa $m$ se aceleran desde el reposo ($v_i=0$) con una diferencia de potencial $\phi$. Luego entran en una región con campo magnético perpendicular a su velocidad y describen una trayectoria circular de radio $r$ (mira la figura). El módulo del campo magnético es $B=0{,}5\ \mathrm T$. El gráfico muestra los valores de $r^2$ que se obtienen al repetir el experimento con el mismo tipo de partícula y distintas diferencias de potencial $\phi$. ¿Cuánto vale la razón $q/m$ de estas partículas?

![La partícula parte del reposo, atraviesa la diferencia de potencial φ en línea recta y entra en el campo B, que apunta hacia dentro de la página. Ahí describe media circunferencia y sale a una distancia 2r de la entrada.](trayectoria.svg)

```plot
alt: "r² en función de φ: los puntos medidos siguen una recta que pasa por el origen y llega a 0,4 m² en 10 × 10⁴ V."
x: "𝜙"
xunit: "10^4 V"
y: "*r*^2"
yunit: "m^2"
xs: [0, 10]
ys: [0, 0.4]
xstep: 2
ystep: 0.1
grid: true
xticks: {0: "0", 2: "2,0", 4: "4,0", 6: "6,0", 8: "8,0", 10: "10,0"}
yticks: {0.1: "0,1", 0.2: "0,2", 0.3: "0,3", 0.4: "0,4"}
marks: [[1, 0.04], [2, 0.08], [3, 0.11], [4, 0.165], [5, 0.2], [6, 0.23], [7, 0.29], [8, 0.31], [9, 0.355]]
curves: [{points: [[0, 0], [10, 0.4]]}]
```

# pistas
1. La energía cinética al entrar en el campo es $q\phi$.
2. En el campo, la fuerza magnética hace de fuerza centrípeta: $qvB=mv^2/r$.
3. Elimina $v$ para escribir $r^2$ como función de $\phi$. Luego usa un punto de la recta, no un punto medido.

# errores

1. Es la razón inversa, $m/q$, en $\mathrm{kg/C}$.
2. Pierde un factor 2. La energía cinética es $\frac12mv^2=q\phi$, y de ahí sale $v^2=\frac{2q\phi}m$.
3. Olvida que el eje horizontal está en unidades de $10^4\ \mathrm V$.
4. Olvida que el eje horizontal está en unidades de $10^4\ \mathrm V$ y además pierde el factor 2 de la energía cinética.

# solución
Buscamos cómo depende $r^2$ de $\phi$ y comparamos con la recta del gráfico.

**La aceleración.** La partícula parte del reposo, y el campo eléctrico hace sobre ella un trabajo $q\phi$. Ese trabajo es la energía cinética que gana:

$$\frac12mv^2=q\phi\quad\Rightarrow\quad v^2=\frac{2q\phi}{m}$$

**La trayectoria circular.** La fuerza magnética $qvB$ es perpendicular a la velocidad y hace de fuerza centrípeta:

$$qvB=\frac{mv^2}{r}\quad\Rightarrow\quad r=\frac{mv}{qB}$$

**La recta.** Elevamos al cuadrado y reemplazamos $v^2$:

$$r^2=\frac{m^2}{q^2B^2}\,\frac{2q\phi}{m}=\frac{2}{B^2}\,\frac{m}{q}\,\phi$$

Es una recta que pasa por el origen, como en el gráfico.

**La lectura.** Despejamos $q/m$:

$$\frac qm=\frac{2\phi}{B^2r^2}$$

El extremo de la recta está en $r^2=0{,}4\ \mathrm{m^2}$ con $\phi=10\times10^4\ \mathrm V=1{,}0\times10^5\ \mathrm V$, y $B^2=0{,}25\ \mathrm{T^2}$:

$$\frac qm=\frac{2\,(1{,}0\times10^{5})}{(0{,}25)(0{,}4)}=2{,}0\times10^{6}\ \mathrm{C/kg}$$

**Error común.** El eje horizontal está en unidades de $10^4\ \mathrm V$. Si olvidas ese factor, obtienes $2{,}0\times10^2$.
