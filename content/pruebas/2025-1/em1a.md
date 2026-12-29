---
title: Dos espiras con campo nulo en el centro
topics: [magnetostatica]
paper: false
---
# pt
Considere duas espiras circulares, concêntricas e coplanares, de raios $R_1=R$ e $R_2=R/2$. A espira de raio $R_1$ é percorrida por uma corrente elétrica $i_1$, cujo sentido é oposto ao da corrente $i_2$ que percorre a espira de raio $R_2$. Qual é a relação entre $i_1$ e $i_2$ para que o campo magnético $\mathbf B$ no centro das espiras seja nulo?

- [x] $i_1=2\,i_2$
- [ ] $i_1=4\,i_2$
- [ ] $i_1=i_2/2$
- [ ] $i_1=i_2/4$
- [ ] $i_1=i_2\ln 2$

# es
Considera dos espiras circulares, concéntricas y coplanares, de radios $R_1=R$ y $R_2=R/2$. Por la espira de radio $R_1$ circula una corriente eléctrica $i_1$, en sentido opuesto al de la corriente $i_2$ que circula por la espira de radio $R_2$. ¿Qué relación debe haber entre $i_1$ e $i_2$ para que el campo magnético $\mathbf B$ en el centro de las espiras sea nulo?

# pistas
1. Las corrientes van en sentidos opuestos, así que los dos campos se restan en el centro. Basta con que tengan el mismo módulo.
2. Usa la ley de Biot-Savart en el centro de una espira: todos los trozos de corriente están a la misma distancia $R$ y aportan en la misma dirección.

# errores

1. Supone que el campo en el centro cae como $1/R^2$. Cae como $1/R$: la espira grande está más lejos, pero también es más larga.
2. Invierte la razón. La espira grande produce menos campo por ampere, así que necesita más corriente, no menos.
3. Supone que el campo cae como $1/R^2$ y además invierte la razón. La espira grande necesita más corriente, no menos.
4. El campo en el centro de una espira es $\frac{\mu_0i}{2R}$ y no contiene logaritmos. Además, con $\ln2<1$ la espira grande llevaría menos corriente, y necesita más.

# solución
El campo total es la suma de los campos de las dos espiras. Hallamos primero el de una sola.

**Una espira.** La ley de Biot-Savart da el aporte de cada tramo $\dd\boldsymbol\ell$, con $\hat r$ el vector unitario que va del tramo al centro:

$$\dd\mathbf B=\frac{\mu_0i}{4\pi}\,\frac{\dd\boldsymbol\ell\times\hat r}{R^2}$$

Cada tramo es perpendicular a $\hat r$ y está a la misma distancia $R$. Todos los aportes apuntan igual, perpendiculares al plano, así que se suman los módulos. La longitud total es $2\pi R$:

$$B=\frac{\mu_0 i}{4\pi R^2}\,(2\pi R)=\frac{\mu_0 i}{2R}$$

**Las dos espiras.** Las corrientes circulan en sentidos opuestos, así que los dos campos también son opuestos. Se anulan cuando sus módulos coinciden:

$$\frac{\mu_0 i_1}{2R_1}=\frac{\mu_0 i_2}{2R_2}\quad\Rightarrow\quad i_1=\frac{R_1}{R_2}\,i_2$$

Con $R_1=R$ y $R_2=R/2$, el cociente $R_1/R_2$ vale $2$:

$$i_1=2\,i_2$$

**Comprobación.** La espira grande está más lejos del centro, así que necesita más corriente para igualar a la pequeña.

**Error común.** El campo en el centro cae como $1/R$, no como $1/R^2$: la espira más grande está más lejos, pero también tiene más longitud.
