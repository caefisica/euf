---
title: Protón acelerado por un campo eléctrico constante
topics: [relatividad]
paper: true
---
# pt
Um próton de massa $m$ e carga elétrica $e$ está em repouso na origem de um referencial $S$. Em um dado momento aciona-se um campo elétrico constante e uniforme de intensidade $E$. Desprezando perdas por radiação, qual será a energia desse próton um tempo $T$ após o acionamento do campo elétrico, segundo a teoria especial da relatividade de Einstein?

- [x] $\sqrt{1+\left(\dfrac{eE}{mc}T\right)^2}\ mc^2$
- [ ] $\dfrac{mc^2}{1+\left(\frac{eE}{mc}T\right)^2}$
- [ ] $\dfrac{mc^2}{\sqrt{1+\left(\frac{eE}{mc}T\right)^2}}$
- [ ] $mc^2$
- [ ] $\left[1+\left(\dfrac{eE}{mc}T\right)^2\right]mc^2$

# es
Un protón de masa $m$ y carga eléctrica $e$ está en reposo en el origen de un marco de referencia $S$. En cierto momento se enciende un campo eléctrico constante y uniforme de intensidad $E$. Si se desprecian las pérdidas por radiación, ¿cuál será la energía de ese protón un tiempo $T$ después de encender el campo eléctrico, según la teoría especial de la relatividad de Einstein?

# pistas
1. En relatividad sigue valiendo $\dfrac{\dd p}{\dd t}=F$, con $p$ el momento relativista. La fuerza es constante.
2. Halla $p$ en el instante $T$. No necesitas la velocidad.
3. La energía total cumple $\mathcal E^2=(pc)^2+(mc^2)^2$.

# errores

1. La energía bajaría con el tiempo. El campo acelera al protón, así que debe subir.
2. La raíz está en el denominador, y la energía bajaría con el tiempo. El campo acelera al protón, así que debe subir.
3. Es la energía en reposo, la del instante inicial. El campo hace trabajo sobre el protón y le da energía cinética.
4. Olvida la raíz de $\sqrt{(mc^2)^2+(pc)^2}$. Con $T$ pequeño daría el doble de la energía cinética clásica.

# solución
Llamamos $\mathcal E$ a la energía del protón, para no confundirla con el campo $E$.

**Paso 1: el momento.** En relatividad la segunda ley se escribe con el momento relativista $p$: $\dfrac{\dd p}{\dd t}=F$. La fuerza eléctrica $eE$ es constante. El protón parte del reposo, así que $p(0)=0$, y al integrar entre $0$ y $T$ queda

$$p=\int_0^TeE\,\dd t=eET$$

**Paso 2: la energía.** La energía total y el momento cumplen

$$\mathcal E^2=(mc^2)^2+(pc)^2$$

Reemplazamos $p$ y sacamos la raíz:

$$\mathcal E=\sqrt{(mc^2)^2+(eETc)^2}$$

**Paso 3: la forma pedida.** Sacamos el factor $(mc^2)^2$ de la raíz. El segundo término queda dividido entre él:

$$\frac{eETc}{mc^2}=\frac{eE}{mc}T$$

$$\mathcal E=\sqrt{1+\left(\frac{eE}{mc}T\right)^2}\ mc^2$$

**Comprobación.** Para $T$ pequeño usamos $\sqrt{1+s^2}\approx1+\frac12s^2$, con $s=eET/(mc)$:

$$\mathcal E\approx mc^2+\frac12\,\frac{(eET)^2}{m^2c^2}\,mc^2=mc^2+\frac{(eET)^2}{2m}$$

Es la energía de reposo más la energía cinética clásica $p^2/2m$. Para $T$ grande, $\mathcal E\approx pc$, como en una partícula que va casi a la velocidad de la luz.

**Error común.** Olvidar la raíz. La expresión $[1+s^2]\,mc^2$ daría el doble de la energía cinética clásica cuando $T$ es pequeño. Y las expresiones con $1+s^2$ en el denominador harían que la energía baje al acelerar.
