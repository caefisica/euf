---
title: Blume-Capel con campo cristalino débil
topics: [ensembles]
paper: true
---
# pt
O modelo de Blume-Capel é uma extensão do modelo de Ising para spins $S=1$, permitindo o estudo de transições de fase mais complexas do que no modelo de Ising original. Na ausência de campo externo, para dois átomos, seu hamiltoniano é dado por

$$\mathcal H=-Js_1s_2+D(s_1^2+s_2^2),$$

onde $s_i=0,\pm1$, $J>0$ é o acoplamento ferromagnético e $D>0$ é o parâmetro de campo cristalino. Supondo $D<J/2$, o estado fundamental do sistema é:

- [x] $s_1=s_2=\pm1$.
- [ ] $s_1=-s_2$ e $s_2=\pm1$.
- [ ] $s_1=s_2=0$.
- [ ] $s_1=0$ e $s_2=\pm1$.
- [ ] $s_2=0$ e $s_1=\pm1$.

# es
El modelo de Blume-Capel es una extensión del modelo de Ising para espines $S=1$, y permite estudiar transiciones de fase más complejas que las del modelo de Ising original. Sin campo externo y para dos átomos, su hamiltoniano es

$$\mathcal H=-Js_1s_2+D(s_1^2+s_2^2),$$

donde $s_i=0,\pm1$, $J>0$ es el acoplamiento ferromagnético y $D>0$ es el parámetro de campo cristalino. Si $D<J/2$, el estado fundamental del sistema es:

- [x] $s_1=s_2=\pm1$.
- [ ] $s_1=-s_2$ y $s_2=\pm1$.
- [ ] $s_1=s_2=0$.
- [ ] $s_1=0$ y $s_2=\pm1$.
- [ ] $s_2=0$ y $s_1=\pm1$.

# pistas
1. Al estado fundamental le corresponde la energía más baja. Son pocas configuraciones: calcula la energía de cada tipo.
2. El término con $J$ favorece espines iguales y no nulos. El término con $D$ favorece espines nulos.
3. Compara la energía de los dos espines alineados con la de los dos espines nulos.

# errores

1. Con espines opuestos la energía es $J+2D$, la más alta de todas. El acoplamiento con $J>0$ favorece que estén alineados.
2. Su energía es cero. Los espines alineados tienen $2D-J$, que es negativa cuando $D<J/2$. Este es el estado fundamental solo si $D>J/2$.
3. Con un solo espín encendido se paga $D$ y no se gana nada del acoplamiento. Su energía es $D>0$, mayor que la de los dos apagados.
4. Con un solo espín encendido se paga $D$ y no se gana nada del acoplamiento. Es el mismo caso que $s_1=0$ y $s_2=\pm1$, con los átomos intercambiados.

# solución
El estado fundamental es la configuración de menor energía. Cada espín tiene 3 valores, así que hay $3\cdot3=9$ configuraciones, y basta comparar sus energías.

**Energías.** El término de $J$ depende del producto $s_1s_2$, y el de $D$ cuenta cuántos espines son distintos de cero:

- Iguales y no nulos: $s_1s_2=1$ y $s_1^2+s_2^2=2$, así que $\mathcal H=-J+2D$.
- Opuestos y no nulos: $s_1s_2=-1$ y $s_1^2+s_2^2=2$, así que $\mathcal H=J+2D$.
- Los dos nulos: todo se anula y $\mathcal H=0$.
- Uno nulo y otro no: $s_1s_2=0$ y $s_1^2+s_2^2=1$, así que $\mathcal H=D$.

| Configuración | Energía |
|:-:|:-:|
| $s_1=s_2=\pm1$ | $2D-J$ |
| $s_1=-s_2=\pm1$ | $2D+J$ |
| $s_1=s_2=0$ | $0$ |
| uno $0$, otro $\pm1$ | $D$ |

**Descarte.** Como $J$ y $D$ son positivos, $2D+J$ y $D$ son mayores que $0$, que es la energía de $s_1=s_2=0$. Esas configuraciones no pueden ser la fundamental. Solo compiten $2D-J$ y $0$.

**Comparación.** Se multiplica $D<J/2$ por 2: $2D<J$, y entonces $2D-J<0$. La energía más baja es la de $s_1=s_2=\pm1$, y hay dos estados con esa energía.

**Comprobación.** Con $D\to0$ queda el modelo de Ising ferromagnético, donde los espines se alinean.

**Error común.** $D>0$ favorece los espines nulos, pero cuesta solo $2D$ tener los dos encendidos, y el acoplamiento devuelve $J>2D$.
