---
title: Campos entre las placas de un capacitor con voltaje alterno
topics: [maxwell, induccion]
paper: true
---
# pt
Considere um capacitor de placas paralelas composto por placas circulares de raio $R$ separadas por uma distância $d$. O capacitor tem suas placas perpendiculares à direção $z$ e um potencial elétrico entre elas dado por $V=V_0\cos(\omega t)$. Sendo $r$ a menor distância ao segmento de reta que liga os centros das placas, $R\gg d$ e no limite quasi-estático $\omega R\ll c$, os campos elétrico e magnético entre as placas serão, respectivamente:

- [x] $\vec E=-\dfrac{V_0}{d}\cos(\omega t)\hat z$ e $\vec B=\dfrac12\dfrac rd\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=\dfrac12\dfrac{V_0}{r}\sen(\omega t)\hat z$ e $\vec B=-\dfrac dr\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=\dfrac12\dfrac{V_0}{r}\cos(\omega t)\hat z$ e $\vec B=-\dfrac dr\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=-\dfrac12\dfrac{V_0}{r}\cos(\omega t)\hat z$ e $\vec B=\dfrac dr\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=-\dfrac{V_0}{d}\cos(\omega t)\hat z$ e $\vec B=-\dfrac12\dfrac rd\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.

# es
Un capacitor de placas paralelas está formado por placas circulares de radio $R$ separadas por una distancia $d$. Las placas son perpendiculares a la dirección $z$ y el potencial eléctrico entre ellas es $V=V_0\cos(\omega t)$. Si $r$ es la menor distancia al segmento de recta que une los centros de las placas, $R\gg d$ y se está en el límite cuasiestático $\omega R\ll c$, los campos eléctrico y magnético entre las placas son, respectivamente:

- [x] $\vec E=-\dfrac{V_0}{d}\cos(\omega t)\hat z$ y $\vec B=\dfrac12\dfrac rd\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=\dfrac12\dfrac{V_0}{r}\sen(\omega t)\hat z$ y $\vec B=-\dfrac dr\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=\dfrac12\dfrac{V_0}{r}\cos(\omega t)\hat z$ y $\vec B=-\dfrac dr\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=-\dfrac12\dfrac{V_0}{r}\cos(\omega t)\hat z$ y $\vec B=\dfrac dr\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.
- [ ] $\vec E=-\dfrac{V_0}{d}\cos(\omega t)\hat z$ y $\vec B=-\dfrac12\dfrac rd\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$.

# pistas
1. Con $R\gg d$ y variación lenta, el campo eléctrico es uniforme entre las placas, como en un capacitor estático.
2. Entre las placas no hay corriente de conducción. El campo magnético viene de la corriente de desplazamiento: $\nabla\times\vec B=\mu_0\epsilon_0\dfrac{\partial\vec E}{\partial t}$.
3. Aplica esa ley a una circunferencia de radio $r$ centrada en el eje. Al derivar el coseno aparece un signo: compáralo con el de $\vec E$.

# errores

1. El campo eléctrico entre placas grandes es uniforme, $\frac{V_0}d$, y no depende de $r$. Además, sigue al coseno del potencial, no al seno.
2. El campo eléctrico entre placas grandes es uniforme y no depende de $r$. Y el magnético va con $\frac dr$, que en el eje se hace infinito.
3. El campo eléctrico entre placas grandes es uniforme y no depende de $r$. Y el magnético debe crecer con $r$ y anularse en el eje.
4. El signo de $\vec B$ es incorrecto. El signo menos de $\vec E$ y el que sale al derivar el coseno se cancelan.

# solución
**Paso 1: el campo eléctrico.** Como $R\gg d$, el campo es uniforme entre las placas, igual que en un capacitor estático. La variación es lenta ($\omega R\ll c$), así que en cada instante vale la relación estática entre campo y potencial, $E_z=-\dfrac{\partial V}{\partial z}$. Si el potencial sube $V$ en la distancia $d$ en el sentido de $+z$,

$$\vec E=-\frac Vd\hat z=-\frac{V_0}{d}\cos(\omega t)\hat z$$

**Paso 2: el campo magnético.** Entre las placas no hay corriente de conducción. El campo magnético viene del campo eléctrico que cambia. La ley de Ampère-Maxwell es

$$\oint\vec B\cdot\dd\vec l=\mu_0\epsilon_0\frac{\dd}{\dd t}\int\vec E\cdot\dd\vec A$$

La aplicamos a una circunferencia de radio $r<R$ centrada en el eje. Por la simetría, $\vec B=B\hat\phi$ tiene la misma magnitud en toda ella. El campo eléctrico es uniforme en el círculo, de área $\pi r^2$:

$$B\,(2\pi r)=\mu_0\epsilon_0\,\pi r^2\,\frac{\partial E_z}{\partial t}$$

$$B=\frac12\mu_0\epsilon_0\,r\,\frac{\partial E_z}{\partial t}$$

**Paso 3: la derivada.** La derivada de $\cos(\omega t)$ es $-\omega\sen(\omega t)$. Los dos signos menos se cancelan:

$$\frac{\partial E_z}{\partial t}=-\frac{V_0}{d}\left[-\omega\sen(\omega t)\right]=\frac{V_0\omega}{d}\sen(\omega t)$$

Reemplazamos:

$$\vec B=\frac12\frac rd\mu_0\epsilon_0V_0\omega\sen(\omega t)\hat\phi$$

**Comprobación.** En el eje, $r=0$, el campo magnético es cero, como pide la simetría. Las opciones con $d/r$ darían ahí un campo infinito. Además, como $\mu_0\epsilon_0=1/c^2$, la razón entre las amplitudes es $cB/E=\omega r/(2c)\ll1$. Eso justifica la aproximación: el campo magnético es muy débil y no cambia a $\vec E$.

**Error común.** Perder un signo. El de $\vec E$ y el que sale de derivar el coseno se cancelan, y $\vec B$ queda positivo en $\hat\phi$. Si las placas se conectan al revés cambian los dos campos a la vez, así que el signo de uno respecto del otro es siempre este.
