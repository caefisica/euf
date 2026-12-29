---
title: Proyectil impulsado por una fuerza que se apaga
topics: [newton]
paper: true
---
# pt
Quando um projétil é disparado em uma arma no instante $t=0$, a força devido à explosão atua sobre ele por um período muito curto de tempo. Suponha que o módulo da força seja dado, para $t\ge0$, por

$$F(t)=k_1-k_2t^2$$

e que ela atue até o instante $t=t_f$ em que a força se anula, $F(t_f)=0$. Aqui $k_1$ e $k_2$ são constantes. Se o projétil tem massa $m$, sua velocidade imediatamente após $t_f$ é:

- [x] $\dfrac{2k_1}{3m}\left(\dfrac{k_1}{k_2}\right)^{1/2}$
- [ ] $\dfrac{k_1}{3m}\left(\dfrac{k_1}{k_2}\right)^{1/3}$
- [ ] $\dfrac{k_1}{m}\left(\dfrac{k_1}{k_2}\right)^{1/2}$
- [ ] $\dfrac{k_1}{4m}\left(\dfrac{k_1}{k_2}\right)^{1/2}$
- [ ] $3\dfrac{k_1}{m}\left(\dfrac{k_1}{k_2}\right)^{1/2}$

# es
Cuando un arma dispara un proyectil en el instante $t=0$, la fuerza debida a la explosión actúa sobre él durante un tiempo muy corto. Supón que el módulo de la fuerza, para $t\ge0$, es

$$F(t)=k_1-k_2t^2$$

y que actúa hasta el instante $t=t_f$ en que se anula, $F(t_f)=0$. Aquí $k_1$ y $k_2$ son constantes. Si el proyectil tiene masa $m$, su velocidad inmediatamente después de $t_f$ es:

# pistas
1. La fuerza cambia con el tiempo. ¿Qué magnitud relaciona su integral en el tiempo con la velocidad final?
2. Primero halla $t_f$ con la condición $F(t_f)=0$.
3. Integra $F(t)$ entre $0$ y $t_f$, y usa $k_2t_f^2=k_1$ para simplificar.

# errores

1. No tiene unidades de velocidad. Como $k_1/k_2$ es un tiempo al cuadrado, $t_f$ es su raíz cuadrada, no su raíz cúbica.
2. Supone que la fuerza conserva su valor inicial $k_1$ hasta $t_f$. La fuerza baja hasta cero, y hay que restar la integral de $k_2t^2$.
3. Equivale a una fuerza media de $k_1/4$. La fuerza baja despacio al principio y su media queda por encima de $k_1/2$.
4. Equivale a una fuerza media de $3k_1$, pero la fuerza nunca pasa de $k_1$.

# solución
La segunda ley de Newton, $F=\dd(mv)/\dd t$, dice que el cambio del momento lineal es la integral de la fuerza en el tiempo: el impulso.

**Duración.** La fuerza se anula en $t_f$:

$$k_1-k_2t_f^2=0\quad\Rightarrow\quad t_f=\left(\frac{k_1}{k_2}\right)^{1/2}$$

**Impulso.** El proyectil parte del reposo, así que todo su momento final viene del impulso:

$$mv=\int_0^{t_f}\left(k_1-k_2t^2\right)\dd t$$

La primitiva es $k_1t-k_2t^3/3$, que vale cero en $t=0$:

$$mv=k_1t_f-\frac{k_2t_f^3}3$$

**Simplificación.** De la primera condición, $k_2t_f^2=k_1$. Entonces $k_2t_f^3=(k_2t_f^2)\,t_f=k_1t_f$ y queda

$$mv=k_1t_f\left(1-\frac13\right)=\frac23k_1t_f$$

**Velocidad.** Se divide entre $m$ y se reemplaza $t_f$:

$$v=\frac{2k_1}{3m}\left(\frac{k_1}{k_2}\right)^{1/2}$$

**Comprobación.** $k_1$ es una fuerza y $(k_1/k_2)^{1/2}$ es un tiempo. Su producto dividido entre $m$ es una velocidad. Además, la fuerza nunca pasa de $k_1$, así que $v$ debe ser menor que $k_1t_f/m$.

**Error común.** El valor $k_1t_f/m$ supone que la fuerza se mantiene en su valor inicial durante todo el disparo.
