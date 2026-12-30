---
title: Contacto entre una esfera cargada y una neutra
topics: [electrostatica]
paper: false
---
# pt
Duas esferas idênticas de raio $R$ e perfeitamente condutoras estão localizadas no vácuo, separadas por uma distância muito grande. Inicialmente, uma está neutra e a outra está carregada com carga elétrica $Q$. Elas são colocadas em contato e o equilíbrio elétrico é estabelecido. Em seguida, são levadas de volta para suas posições iniciais.

Qual a variação da energia armazenada no campo elétrico entre a situação inicial e a situação final?

- [x] $-\dfrac{Q^2}{16\pi\epsilon_0R}$
- [ ] $\dfrac{Q^2}{16\pi\epsilon_0R}$
- [ ] $-\dfrac{Q^2}{8\pi\epsilon_0R}$
- [ ] $\dfrac{Q^2}{8\pi\epsilon_0R}$
- [ ] $0$

# es
Dos esferas idénticas de radio $R$ y perfectamente conductoras están en el vacío, separadas por una distancia muy grande. Al inicio, una está neutra y la otra tiene carga eléctrica $Q$. Se ponen en contacto y se establece el equilibrio eléctrico. Luego se llevan de vuelta a sus posiciones iniciales.

¿Cuál es la variación de la energía almacenada en el campo eléctrico entre la situación inicial y la final?

# pistas
1. Las esferas están muy lejos una de la otra. La energía total es la suma de las energías de dos esferas aisladas.
2. Una esfera conductora aislada tiene capacitancia $C=4\pi\epsilon_0R$ y energía $U=\dfrac{q^2}{2C}$.
3. Al tocarse, dos esferas idénticas se reparten la carga total en partes iguales.

# errores

1. El valor es correcto, pero el signo no. La energía baja: al repartirse la carga, parte se pierde en calor y radiación.
2. Es toda la energía inicial. Al final quedan dos esferas con $Q/2$, que todavía guardan la mitad.
3. Es la energía inicial, $\frac{Q^2}{8\pi\epsilon_0R}$, no la variación.
4. Se conserva la carga, no la energía del campo. La energía va con $q^2$, y dos esferas con $Q/2$ guardan la mitad que una con $Q$.

# solución
Las esferas están muy lejos una de la otra, así que cada una se comporta como si estuviera sola. La energía total del campo es la suma de las energías de las dos.

**Energía de una esfera.** Una esfera conductora aislada, con carga $q$, tiene en su superficie el potencial $V=q/4\pi\epsilon_0R$ respecto del infinito. Su capacitancia es entonces

$$C=\frac qV=4\pi\epsilon_0R$$

y la energía que guarda es

$$U=\frac{q^2}{2C}=\frac{q^2}{8\pi\epsilon_0R}$$

**Antes.** Una esfera tiene carga $Q$ y la otra está neutra y no guarda energía:

$$U_i=\frac{Q^2}{8\pi\epsilon_0R}$$

**El contacto.** Al tocarse forman un solo conductor, con el mismo potencial. Como son idénticas, la carga total $Q$ se reparte en partes iguales y cada una se queda con $Q/2$.

**Después.** Cada esfera guarda $\dfrac{(Q/2)^2}{8\pi\epsilon_0R}$, y son dos:

$$U_f=2\cdot\frac{Q^2/4}{8\pi\epsilon_0R}=\frac{Q^2}{16\pi\epsilon_0R}$$

**Variación.** Se escribe $U_i$ con el mismo denominador, $U_i=\dfrac{2Q^2}{16\pi\epsilon_0R}$, y se resta:

$$\Delta U=U_f-U_i=\frac{Q^2-2Q^2}{16\pi\epsilon_0R}=-\frac{Q^2}{16\pi\epsilon_0R}$$

**Comprobación.** La energía baja, como en toda descarga espontánea: la mitad se pierde como calor y radiación cuando la carga pasa de una esfera a la otra. Es el mismo resultado que al conectar un capacitor cargado con otro igual descargado.

**Error común.** Dividir la carga entre dos y pensar que la energía de cada esfera también se divide entre dos. La energía va con $q^2$, así que cada una guarda la cuarta parte.
