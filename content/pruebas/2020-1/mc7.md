---
title: Vueltas hasta detenerse por el rozamiento
topics: [newton]
paper: true
---
# pt
Uma massa pontual $M$ executa um movimento circular de raio $R$ sobre uma superfície horizontal em torno de um eixo vertical. A massa está presa ao eixo por um fio inextensível de massa desprezível que se estende horizontalmente. A magnitude da velocidade inicial da massa é $v_0$. Considere que o coeficiente de atrito cinético entre a superfície e a massa é $\mu$.

O **número $n$ de voltas ao redor do eixo** que serão dadas antes da massa cessar seu movimento é de:

- [x] $n=v_0^2/\left(4\pi\mu gR\right)$
- [ ] $n=Rv_0^2/\left(\mu g\right)$
- [ ] $n=v_0^2/\left(4\pi\mu g\right)$
- [ ] $n=v_0^2\left(2\mu g\right)$
- [ ] $n=v_0^2/\left(4\pi gR\right)$

# es
Una masa puntual $M$ describe un movimiento circular de radio $R$ sobre una superficie horizontal alrededor de un eje vertical. La masa está sujeta al eje por un hilo inextensible de masa despreciable que se extiende horizontalmente. La magnitud de la velocidad inicial de la masa es $v_0$. El coeficiente de rozamiento cinético entre la superficie y la masa es $\mu$.

El **número $n$ de vueltas alrededor del eje** que dará la masa antes de detenerse es:

# pistas
1. La tensión del hilo es perpendicular a la velocidad: cambia la dirección, no la rapidez. ¿Qué fuerza frena a la masa?
2. El trabajo del rozamiento a lo largo de un camino de longitud $s$ es $-\mu Mgs$, aunque el camino sea curvo.
3. Cada vuelta mide $2\pi R$, así que $s=2\pi Rn$.

# errores

1. Tiene unidades de área, y un número de vueltas no lleva unidades. $R$ debe dividir: cuanto mayor es el círculo, menos vueltas.
2. Olvida dividir entre $R$. Queda una longitud, y un número de vueltas no lleva unidades.
3. $\mu g$ está en el numerador. Con más rozamiento la masa daría más vueltas, y debe dar menos.
4. Falta $\mu$. Sin rozamiento la masa no se detendría, así que $n$ debe crecer cuando $\mu$ baja.

# solución
**Paso 1: qué fuerza frena a la masa.** Sobre la masa actúan cuatro fuerzas: el peso, la normal, la tensión del hilo y el rozamiento.

- El hilo es horizontal y está siempre sobre un radio. Es perpendicular a la velocidad, así que su trabajo es cero: cambia la dirección del movimiento, no la rapidez.
- El peso y la normal son verticales y tampoco hacen trabajo. Se equilibran, así que $N=Mg$.
- El rozamiento cinético vale $\mu N=\mu Mg$ y apunta siempre en contra de la velocidad.

Solo el rozamiento cambia la energía cinética.

**Paso 2: la distancia recorrida.** El rozamiento tiene magnitud constante y se opone al movimiento en cada tramo del camino. Aunque el camino sea curvo, su trabajo en una longitud $s$ es $-\mu Mgs$. El teorema del trabajo y la energía, desde $v_0$ hasta el reposo, da

$$0-\frac12Mv_0^2=-\mu Mg\,s$$

La masa se cancela:

$$s=\frac{v_0^2}{2\mu g}$$

**Paso 3: el número de vueltas.** Cada vuelta mide $2\pi R$:

$$n=\frac{s}{2\pi R}=\frac{1}{2\pi R}\cdot\frac{v_0^2}{2\mu g}=\frac{v_0^2}{4\pi\mu gR}$$

**Comprobación.** $v_0^2$ y $gR$ tienen las mismas unidades, así que $n$ es un número puro. Si $\mu\to0$, la masa da infinitas vueltas. Si $v_0$ se duplica, la energía y las vueltas se multiplican por cuatro.

**Atajo.** Un número de vueltas no tiene unidades. Solo dos de las expresiones son adimensionales, y una de ellas no depende de $\mu$. Sin rozamiento la masa no se detendría, así que esa no puede ser.
