---
title: Corteza cargada que deja uniforme el módulo del campo
topics: [electrostatica]
paper: true
---
# pt
Uma carga puntiforme $Q>0$ está fixa na origem de um sistema de coordenadas. Concêntrica a essa carga, encontra-se uma casca esférica não condutora, de raio interno $a$ e raio externo $b$, cuja densidade volumétrica de carga é dada por

$$\rho(r)=\frac Ar,\qquad a<r<b,$$

onde $r$ é a distância à origem. Qual deve ser o valor da constante $A$ para que o módulo do campo elétrico $E(r)$ seja independente de $r$ em toda a região $a<r<b$?

- [x] $A=\dfrac{Q}{2\pi a^2}$
- [ ] $A=\dfrac{Q}{4\pi a^2}$
- [ ] $A=\dfrac{Q}{4\pi b^2}$
- [ ] $A=\dfrac{Q}{2\pi ab}$
- [ ] $A=\dfrac{Q}{\pi(b^2-a^2)}$

# es
Una carga puntual $Q>0$ está fija en el origen de un sistema de coordenadas. Concéntrica con esa carga hay una corteza esférica no conductora, de radio interno $a$ y radio externo $b$, cuya densidad volumétrica de carga es

$$\rho(r)=\frac Ar,\qquad a<r<b,$$

donde $r$ es la distancia al origen. ¿Cuál debe ser el valor de la constante $A$ para que el módulo del campo eléctrico $E(r)$ no dependa de $r$ en toda la región $a<r<b$?

# pistas
1. Hay simetría esférica: usa la ley de Gauss con una esfera de radio $r$ entre $a$ y $b$.
2. La carga encerrada es $Q$ más la de la corteza entre $a$ y $r$. El elemento de volumen es $4\pi r'^2\,\dd r'$.
3. El campo es la carga encerrada entre $r^2$. ¿Qué forma tiene que tener esa carga para que $r^2$ se cancele?

# errores
1. Pierde el factor $\frac12$ de $\int r'\,\dd r'=\frac12r'^2$. Con este valor el término en $1/r^2$ no se cancela del todo.
2. Usa el radio externo y pierde el factor $\frac12$. Lo que hay más allá de $r$ no influye en el campo, así que $b$ no puede aparecer.
3. Mezcla los dos radios. El campo en $r$ solo depende de la carga encerrada, que empieza en $a$ y no sabe dónde termina la corteza.
4. Impone una condición sobre la carga total de la corteza. La condición tiene que cumplirse en cada $r$, y ahí $b$ no interviene.

# solución
La carga tiene simetría esférica, así que el campo es radial y solo depende de $r$. La ley de Gauss sobre una esfera de radio $r$, con $a<r<b$, dice

$$E(r)\,4\pi r^2=\frac{q(r)}{\varepsilon_0}$$

donde $q(r)$ es la carga encerrada.

**Carga encerrada.** Es la puntual más la de la corteza entre $a$ y $r$. Una capa de radio $r'$ y espesor $\dd r'$ tiene volumen $4\pi r'^2\,\dd r'$:

$$q(r)=Q+\int_a^r\frac A{r'}\,4\pi r'^2\,\dd r'=Q+4\pi A\int_a^rr'\,\dd r'$$

La integral vale $\frac12(r^2-a^2)$:

$$q(r)=Q+2\pi A\,(r^2-a^2)$$

**Campo.** Dividimos entre $4\pi\varepsilon_0r^2$ y separamos lo que depende de $r$:

$$E(r)=\frac{1}{4\pi\varepsilon_0}\left(2\pi A+\frac{Q-2\pi Aa^2}{r^2}\right)$$

**Condición.** El primer término es constante. Para que $E$ no dependa de $r$, el segundo tiene que ser cero:

$$Q-2\pi Aa^2=0\quad\Rightarrow\quad A=\frac{Q}{2\pi a^2}$$

**Comprobación.** Con ese valor, $E=\dfrac{A}{2\varepsilon_0}=\dfrac{Q}{4\pi\varepsilon_0a^2}$. Es justo el campo de la carga puntual en $r=a$, como tiene que ser al entrar en la corteza.
