---
title: Fuerza constante con rozamiento proporcional a la velocidad
topics: [newton]
paper: false
---
# pt
Uma partícula de massa $m$ se movimenta em uma dimensão sob a ação de uma força constante $\mathbf F=mb\hat x$ e de uma força *dissipativa* $\mathbf F_R$ cuja magnitude é $F_R=mkv$, onde $v$ é a velocidade da partícula e $b$ e $k$ são constantes positivas. Considere que no instante inicial a partícula estava em repouso na origem do sistema de coordenadas.

A velocidade $v(t)$ da partícula em função do tempo é:

- [x] $v(t)=\dfrac bk\left(1-e^{-kt}\right)$
- [ ] $v(t)=\dfrac bk\left(1-e^{kt}\right)$
- [ ] $v(t)=\dfrac{2b}{k}\left(1-e^{-kt}\right)$
- [ ] $v(t)=\dfrac{2b}{k}\left(1-e^{kt}\right)$
- [ ] $v(t)=\dfrac{b}{2k}\left(1-e^{-kt}\right)$

# es
Una partícula de masa $m$ se mueve en una dimensión bajo la acción de una fuerza constante $\mathbf F=mb\hat x$ y de una fuerza *disipativa* $\mathbf F_R$ de magnitud $F_R=mkv$, donde $v$ es la velocidad de la partícula y $b$ y $k$ son constantes positivas. En el instante inicial la partícula estaba en reposo en el origen del sistema de coordenadas.

La velocidad $v(t)$ de la partícula en función del tiempo es:

# pistas
1. La fuerza disipativa se opone a la velocidad. Escribe la segunda ley de Newton y simplifica la masa.
2. Después de mucho tiempo las dos fuerzas se equilibran. ¿Qué velocidad hace falta para eso?
3. Al arrancar, $v=0$ y solo actúa la fuerza constante. Úsalo para comprobar la pendiente inicial.

# errores

1. Con $e^{kt}$ la velocidad es negativa y crece sin límite. El rozamiento debe frenar a la partícula hasta una velocidad límite.
2. La velocidad límite es el doble. Cuando $b=kv$ la aceleración es cero, y $v=\frac bk$.
3. Con $e^{kt}$ la velocidad es negativa y crece sin límite. Además, sobra el $2$: la velocidad límite es $\frac bk$.
4. La velocidad límite es la mitad. Cuando $b=kv$ la aceleración es cero, y $v=\frac bk$.

# solución
**Paso 1: la ecuación de movimiento.** Actúan dos fuerzas en la dirección $x$. La constante vale $+mb$. La disipativa se opone a la velocidad: como la partícula sale del reposo hacia $+x$, vale $-mkv$. La segunda ley de Newton es

$$m\frac{\dd v}{\dd t}=mb-mkv$$

La masa se cancela:

$$\frac{\dd v}{\dd t}=b-kv$$

**Paso 2: separar variables.** Pasamos todo lo que tiene $v$ a un lado y lo que tiene $t$ al otro, e integramos desde el inicio, donde $v=0$ y $t=0$:

$$\int_0^v\frac{\dd v'}{b-kv'}=\int_0^t\dd t'$$

La integral de la izquierda se hace con el cambio $s=b-kv'$, que da $\dd v'=-\dd s/k$:

$$-\frac1k\int_b^{b-kv}\frac{\dd s}{s}=-\frac1k\ln\frac{b-kv}{b}$$

La de la derecha es $t$. Entonces

$$-\frac1k\ln\frac{b-kv}{b}=t$$

**Paso 3: despejar $v$.** Multiplicamos por $-k$ y tomamos la exponencial:

$$\frac{b-kv}{b}=e^{-kt}$$

$$b-kv=b\,e^{-kt}$$

$$v(t)=\frac bk\left(1-e^{-kt}\right)$$

**Comprobación.** Al derivar sale $\dot v=b\,e^{-kt}$, y también $b-kv=b\,e^{-kt}$: la ecuación se cumple. Al principio $v\approx bt$, porque todavía no hay rozamiento. Después de mucho tiempo $v\to b/k$, y a esa velocidad las dos fuerzas se anulan: $mb=mk\cdot b/k$.

**Error común.** Con $e^{kt}$ la velocidad sería negativa y crecería sin límite, como si el rozamiento empujara a la partícula. Con $2b/k$ o $b/2k$ la aceleración inicial no sería $b$.
