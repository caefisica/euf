---
title: Trabajo en un campo que decae como 1/r, hasta el triple de distancia
topics: [electrostatica]
paper: false
---
# pt
Considere um campo elétrico dado por $\mathbf E=(k/r)\hat r$, onde $k$ é constante. Qual é o trabalho $W$ realizado pelo campo elétrico para mover uma carga pontual $q$ de um ponto $r$ até um ponto $3r$?

- [x] $W=kq\ln3$
- [ ] $W=kq\ln2$
- [ ] $W=3kq$
- [ ] $W=6\pi kq$
- [ ] $W=kq/3$

# es
Considera un campo eléctrico dado por $\mathbf E=(k/r)\hat r$, donde $k$ es constante. ¿Cuál es el trabajo $W$ que realiza el campo eléctrico para mover una carga puntual $q$ desde un punto $r$ hasta un punto $3r$?

# pistas
1. La fuerza cambia con la distancia. No basta con multiplicar fuerza por desplazamiento.
2. El campo es radial. Solo cuenta el desplazamiento radial: $W=q\displaystyle\int E\,\dd r'$.
3. ¿Qué función tiene como derivada $1/r'$?

# errores

1. Pone en el logaritmo el desplazamiento, $2r$. Ahí va el cociente entre la distancia final y la inicial, que es 3.
2. Multiplica la fuerza inicial, $kq/r$, por $3r$. La fuerza baja mientras la carga se aleja y, además, la carga solo recorre $2r$.
3. Multiplica la fuerza inicial, $kq/r$, por la circunferencia $2\pi\cdot3r$. La carga se mueve en línea radial.
4. Es la fuerza final, $kq/3r$, por una distancia $r$. La carga recorre $2r$, y antes de llegar la fuerza era mayor.

# solución
El trabajo es la integral de la fuerza $q\mathbf E$ a lo largo del camino:

$$W=q\int\mathbf E\cdot\dd\boldsymbol\ell$$

**El desplazamiento.** El campo es radial, así que $\mathbf E\cdot\dd\boldsymbol\ell=E\,\dd r'$. Solo cuenta lo que la carga se aleja del origen. El trabajo es el mismo por cualquier camino entre los dos puntos.

**La integral.** El campo cambia con la distancia y no puede salir de la integral. Usamos $r'$ para la distancia que varía. La primitiva de $1/r'$ es $\ln r'$:

$$W=q\int_r^{3r}\frac{k}{r'}\,\dd r'=kq\left(\ln3r-\ln r\right)$$

La resta de logaritmos es el logaritmo del cociente:

$$W=kq\ln\frac{3r}{r}=kq\ln3$$

El resultado no depende de $r$: solo importa el cociente de las distancias.

**Comprobación.** La fuerza baja de $kq/r$ a $kq/(3r)$ en un tramo de longitud $2r$. El trabajo tiene que estar entre $\frac23kq$ y $2kq$, y $\ln3\approx1{,}1$ cumple.

**Error común.** Pensar que el desplazamiento es $2r$ y por eso escribir $\ln2$. Dentro del logaritmo va el cociente entre la distancia final y la inicial, que es $3$.
