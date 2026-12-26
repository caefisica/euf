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

# solución
El campo es radial, así que solo cuenta el desplazamiento en $r$:

$$W=q\int_r^{3r}\frac{k}{r'}\,\dd r'=kq\ln\frac{3r}{r}=kq\ln3$$

El resultado no depende de $r$: solo importa el cociente de las distancias.

**Comprobación.** La fuerza baja de $kq/r$ a $kq/(3r)$ en un tramo de longitud $2r$. El trabajo tiene que estar entre $\frac23kq$ y $2kq$, y $\ln3\approx1{,}1$ cumple.

**Error común.** Pensar que el desplazamiento es $2r$ y por eso escribir $\ln2$. Dentro del logaritmo va el cociente entre la distancia final y la inicial, que es $3$.
