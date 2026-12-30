---
title: Contacto entre esferas con cargas Q y −Q
topics: [electrostatica]
paper: false
---
# pt
Duas esferas idênticas de raio $R$ e perfeitamente condutoras estão localizadas no vácuo, separadas por uma distância muito grande. Inicialmente, uma está com carga elétrica $Q$ e a outra está com carga $-Q$. Elas são colocadas em contato e o equilíbrio elétrico é estabelecido. Em seguida, são levadas de volta para suas posições iniciais.

Qual a variação da energia armazenada no campo elétrico entre a situação inicial e a situação final?

- [x] $-\dfrac{Q^2}{4\pi\epsilon_0R}$
- [ ] $\dfrac{Q^2}{4\pi\epsilon_0R}$
- [ ] $\dfrac{Q^2}{8\pi\epsilon_0R}$
- [ ] $-\dfrac{Q^2}{8\pi\epsilon_0R}$
- [ ] $0$

# es
Dos esferas idénticas de radio $R$ y perfectamente conductoras están en el vacío, separadas por una distancia muy grande. Al inicio, una tiene carga eléctrica $Q$ y la otra tiene carga $-Q$. Se ponen en contacto y se establece el equilibrio eléctrico. Luego se llevan de vuelta a sus posiciones iniciales.

¿Cuál es la variación de la energía almacenada en el campo eléctrico entre la situación inicial y la final?

# pistas
1. Las esferas están muy lejos una de la otra. La energía total es la suma de las energías de dos esferas aisladas.
2. Una esfera conductora aislada tiene capacitancia $C=4\pi\epsilon_0R$ y energía $U=\dfrac{q^2}{2C}$.
3. Al tocarse, dos esferas idénticas se reparten la carga total en partes iguales.

# errores

1. El valor es correcto, pero el signo no. Al final las esferas quedan neutras y sin campo, así que la energía baja.
2. Cuenta la energía de una sola esfera y además invierte el signo. Las dos guardan energía al inicio, y al final ninguna.
3. Cuenta la energía de una sola esfera. La de carga $-Q$ guarda la misma energía que la de carga $Q$.
4. Supone que las energías de $Q$ y $-Q$ se cancelan. La energía va con $q^2$, así que las dos son positivas y se suman.

# solución
Las esferas están muy lejos una de la otra, así que cada una se comporta como si estuviera sola. La energía total del campo es la suma de las energías de las dos.

**Energía de una esfera.** Una esfera conductora aislada, con carga $q$, tiene en su superficie el potencial $V=q/4\pi\epsilon_0R$ respecto del infinito. Su capacitancia es entonces

$$C=\frac qV=4\pi\epsilon_0R$$

y la energía que guarda es

$$U=\frac{q^2}{2C}=\frac{q^2}{8\pi\epsilon_0R}$$

**Antes.** Una esfera tiene carga $Q$ y la otra $-Q$. Como $(-Q)^2=Q^2$, las dos guardan la misma energía:

$$U_i=2\cdot\frac{Q^2}{8\pi\epsilon_0R}=\frac{Q^2}{4\pi\epsilon_0R}$$

**El contacto.** Al tocarse forman un solo conductor, con el mismo potencial. Como son idénticas, la carga total se reparte en partes iguales. Esa carga es $Q+(-Q)=0$, así que cada esfera queda neutra.

**Después.** Sin carga no hay campo ni energía: $U_f=0$.

**Variación.**

$$\Delta U=U_f-U_i=0-\frac{Q^2}{4\pi\epsilon_0R}=-\frac{Q^2}{4\pi\epsilon_0R}$$

**Comprobación.** La densidad de energía es $\epsilon_0E^2/2$, que nunca es negativa. Si al final no hay campo y al inicio sí había, la energía solo pudo bajar.

**Error común.** Contar una sola esfera da la mitad del resultado. Pensar que las energías de $Q$ y $-Q$ se cancelan da cero: la energía de cada una va con $q^2$ y las dos se suman.
