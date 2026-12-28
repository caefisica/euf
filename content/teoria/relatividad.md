---
notes:
  Fundamentos de relatividad: relatividad-especial/1-fundamentos
  Relatividad especial: mecánica-analítica/10-relatividad-especial
proofs:
  Transformaciones de Lorentz y suma de velocidades: AnalyticalMechanics/LorentzTransformation
---
## Ideas

- Las leyes de la física y la velocidad de la luz son las mismas en todo marco inercial. El experimento de Michelson y Morley no encontró ningún cambio en la velocidad de la luz por el movimiento de la Tierra.
- Dos sucesos simultáneos en un marco no lo son en otro si ocurren en lugares distintos.
- La energía y el momento se conservan siempre. La masa total de las partículas no.

## Fórmulas

$$\beta=\frac vc,\qquad\gamma=\frac1{\sqrt{1-\beta^2}}$$

Marco $S'$ que avanza con $v$ en $x$:

$$x'=\gamma(x-vt),\qquad t'=\gamma\left(t-\frac{vx}{c^2}\right)$$

Para pasar de $S'$ a $S$, cambia el signo de $v$.

Tiempo y longitud, con $\Delta\tau$ y $L_0$ medidos en el marco propio:

$$\Delta t=\gamma\,\Delta\tau,\qquad L=\frac{L_0}\gamma$$

Velocidades:

$$u_x=\frac{u_x'+v}{1+u_x'v/c^2}$$

$$u_y=\frac{u_y'}{\gamma(1+u_x'v/c^2)}$$

Intervalo, igual en todos los marcos:

$$s^2=c^2\Delta t^2-\Delta x^2-\Delta y^2-\Delta z^2$$

Si $s^2>0$, un suceso puede causar el otro y su orden es el mismo para todos. Si $s^2<0$, no hay relación de causa y el orden depende del marco.

Energía y momento:

$$E=\gamma mc^2,\qquad\vec p=\gamma m\vec v$$

$$E^2=(pc)^2+(mc^2)^2$$

$$K=(\gamma-1)mc^2,\qquad\vec v=\frac{c^2\vec p}E$$

Efecto Doppler, cuando la fuente se acerca:

$$f=f_0\sqrt{\frac{1+\beta}{1-\beta}}$$

Si se aleja, cambia el signo de $\beta$. Con la fuente pasando de costado, $f=f_0/\gamma$.

Campos al cambiar de marco: la componente paralela a $\vec v$ no cambia, y

$$\vec E_\perp'=\gamma(\vec E+\vec v\times\vec B)_\perp$$

$$\vec B_\perp'=\gamma\left(\vec B-\frac{\vec v\times\vec E}{c^2}\right)_\perp$$

Son iguales en todos los marcos $\vec E\cdot\vec B$ y $E^2-c^2B^2$.

## Cómo atacar un problema

1. Nombra los dos sucesos y anota sus coordenadas en un marco. Con las transformaciones de Lorentz no hay que decidir quién se contrae.
2. En decaimientos y choques, usa que $E_{\mathrm{tot}}^2-(p_{\mathrm{tot}}c)^2$ se conserva y vale lo mismo en todos los marcos.
3. La energía umbral es la que deja todos los productos en reposo en el marco del centro de momento.
4. Para un fotón, $E=pc$.

## Cuidado

- El tiempo propio lo mide un solo reloj que está presente en los dos sucesos.
- La longitud solo se contrae en la dirección del movimiento.
- $K=\frac12mv^2$ y $K=p^2/2m$ solo valen si $v\ll c$. Si $K$ se parece a $mc^2$, usa las fórmulas relativistas.
