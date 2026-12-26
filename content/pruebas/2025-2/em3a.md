---
title: Trabajo en un campo que decae como 1/r, hasta el doble de distancia
topics: [electrostatica]
paper: false
---
# pt
Considere um campo elétrico dado por $\mathbf E=(k/r)\hat r$, onde $k$ é constante. Qual é o trabalho $W$ realizado pelo campo elétrico para mover uma carga pontual $q$ de um ponto $r$ até um ponto $2r$?

- [x] $W=kq\ln2$
- [ ] $W=2\pi kq\ln2$
- [ ] $W=kq$
- [ ] $W=2\pi kq$
- [ ] $W=kq/2$

# es
Considera un campo eléctrico dado por $\mathbf E=(k/r)\hat r$, donde $k$ es constante. ¿Cuál es el trabajo $W$ que realiza el campo eléctrico para mover una carga puntual $q$ desde un punto $r$ hasta un punto $2r$?

# pistas
1. La fuerza cambia con la distancia. No basta con multiplicar fuerza por desplazamiento.
2. El campo es radial. Solo cuenta el desplazamiento radial: $W=q\displaystyle\int E\,\dd r'$.
3. ¿Qué función tiene como derivada $1/r'$?

# solución
El campo es radial, así que solo cuenta el desplazamiento en $r$:

$$W=q\int_r^{2r}\frac{k}{r'}\,\dd r'=kq\ln\frac{2r}{r}=kq\ln2$$

El resultado no depende de $r$: solo importa el cociente de las distancias.

**Comprobación.** La fuerza baja de $kq/r$ a $kq/(2r)$ en un tramo de longitud $r$. El trabajo tiene que estar entre $kq/2$ y $kq$, y $\ln2\approx0{,}69$ cumple.

**Error común.** Tomar la fuerza constante e igual a la inicial. Eso da $kq$, que es demasiado.
