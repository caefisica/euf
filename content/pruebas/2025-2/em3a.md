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

# errores

1. Le sobra un $2\pi$. El trabajo es la integral de $qE$ a lo largo de una línea radial, no sobre una circunferencia.
2. Toma la fuerza constante e igual a la inicial, $kq/r$, por la distancia $r$. La fuerza baja mientras la carga se aleja.
3. Multiplica la fuerza inicial, $kq/r$, por la circunferencia $2\pi r$. La carga se mueve en línea radial, y el campo no trabaja sobre una circunferencia.
4. Toma la fuerza constante e igual a la final, $kq/2r$, por la distancia $r$. Es demasiado poco: antes de llegar la fuerza era mayor.

# solución
El trabajo es la integral de la fuerza $q\mathbf E$ a lo largo del camino:

$$W=q\int\mathbf E\cdot\dd\boldsymbol\ell$$

**El desplazamiento.** El campo es radial, así que $\mathbf E\cdot\dd\boldsymbol\ell=E\,\dd r'$. Solo cuenta lo que la carga se aleja del origen. El trabajo es el mismo por cualquier camino entre los dos puntos.

**La integral.** El campo cambia con la distancia y no puede salir de la integral. Usamos $r'$ para la distancia que varía. La primitiva de $1/r'$ es $\ln r'$:

$$W=q\int_r^{2r}\frac{k}{r'}\,\dd r'=kq\left(\ln2r-\ln r\right)$$

La resta de logaritmos es el logaritmo del cociente:

$$W=kq\ln\frac{2r}{r}=kq\ln2$$

El resultado no depende de $r$: solo importa el cociente de las distancias.

**Comprobación.** La fuerza baja de $kq/r$ a $kq/(2r)$ en un tramo de longitud $r$. El trabajo tiene que estar entre $kq/2$ y $kq$, y $\ln2\approx0{,}69$ cumple.

**Error común.** Tomar la fuerza constante e igual a la inicial. Eso da $kq$, que es demasiado.
