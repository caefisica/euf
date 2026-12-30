---
title: Ciclo de tres procesos con V₁ = 8V₀
topics: [procesos, entropia]
paper: true
---
# pt
Um mol de um gás monoatômico ideal é submetido ao ciclo termodinâmico mostrado na figura, onde $V_1=8V_0$.

![Ciclo no plano pressão-volume. De a (V0, p0) a b (V1, p0) a pressão é constante. De b a c (V1, 2p0) o volume é constante. De c o gás volta a a por uma curva.](te3a-ciclo.svg)

O trabalho realizado pelo gás quando vai do estado $a$ para o estado $c$ ao longo da trajetória $a\to b\to c$, a variação da energia interna no processo $b\to c$ e a variação da entropia do gás neste mesmo processo são, respectivamente:

- [x] $7p_0V_0$, $12p_0V_0$ e $3R\ln2/2$
- [ ] $16p_0V_0$, $3p_0V_0$ e $3R\ln2/4$
- [ ] $4p_0V_0$, $8p_0V_0$ e $3R\ln2/4$
- [ ] $8p_0V_0$, $4p_0V_0$ e $6R\ln2/2$
- [ ] $7p_0V_0$, $8p_0V_0$ e $6R\ln2/2$

# es
Un mol de un gas ideal monoatómico recorre el ciclo termodinámico que muestra la figura, donde $V_1=8V_0$.

![Ciclo en el plano presión-volumen. De a (V0, p0) a b (V1, p0) la presión es constante. De b a c (V1, 2p0) el volumen es constante. De c el gas vuelve a a por una curva.](te3a-ciclo.svg)

El trabajo que realiza el gas cuando va del estado $a$ al estado $c$ por el camino $a\to b\to c$, la variación de la energía interna en el proceso $b\to c$ y la variación de la entropía del gas en ese mismo proceso son, respectivamente:

- [x] $7p_0V_0$, $12p_0V_0$  y $3R\ln2/2$
- [ ] $16p_0V_0$, $3p_0V_0$  y $3R\ln2/4$
- [ ] $4p_0V_0$, $8p_0V_0$  y $3R\ln2/4$
- [ ] $8p_0V_0$, $4p_0V_0$  y $6R\ln2/2$
- [ ] $7p_0V_0$, $8p_0V_0$  y $6R\ln2/2$

# pistas
1. El trabajo es el área bajo el camino. ¿Cuánto trabajo hay cuando el volumen no cambia?
2. Para un mol de gas monoatómico $U=\frac32RT=\frac32pV$. No necesitas hallar las temperaturas.
3. A volumen constante $\dd S=C_V\dfrac{\dd T}{T}$, y $T$ es proporcional a $p$.

# errores

1. Calcula el trabajo como $2p_0\cdot8V_0$, con la presión final y sin restar $V_0$. La energía es la cuarta parte de lo correcto, y la entropía, la mitad.
2. El trabajo es $p_0(8V_0-V_0)=7p_0V_0$, no $4p_0V_0$. A $\Delta U$ le falta el $\frac32$ de un gas monoatómico, y la entropía es la mitad.
3. Calcula el trabajo como $p_0V_1$, sin restar $V_0$. Además, $\Delta U$ es $\frac32\cdot8p_0V_0=12p_0V_0$, y la entropía es la mitad de la que da.
4. El trabajo es correcto, pero $\Delta U$ es solo $V_1\Delta p$: falta el $\frac32$ de un gas monoatómico. La entropía es el doble de $\frac32R\ln2$.

# solución
**El trabajo de $a\to b\to c$.** El trabajo que realiza el gas es $W=\int p\,\dd V$, el área bajo el camino. En $a\to b$ la presión es constante e igual a $p_0$:

$$W_{ab}=p_0(V_1-V_0)=p_0(8V_0-V_0)=7p_0V_0$$

En $b\to c$ el volumen no cambia, $\dd V=0$ y $W_{bc}=0$. El total es

$$W=7p_0V_0$$

**La energía interna en $b\to c$.** Un mol de gas monoatómico ideal tiene $U=\frac32RT$. Con la ecuación de estado, $pV=RT$, queda

$$U=\frac32pV$$

Entre $b$ y $c$ el volumen es $V_1$ y la presión pasa de $p_0$ a $2p_0$:

$$\Delta U_{bc}=\frac32(2p_0V_1-p_0V_1)=\frac32p_0V_1$$

$$\Delta U_{bc}=\frac32p_0(8V_0)=12p_0V_0$$

**La entropía en $b\to c$.** La entropía es función de estado, así que se calcula con un camino reversible a volumen constante. Ahí no hay trabajo y $\delta Q=\dd U=C_V\,\dd T$, con $C_V=\frac32R$:

$$\Delta S_{bc}=\int_{T_b}^{T_c}\frac{C_V\,\dd T}{T}=C_V\ln\frac{T_c}{T_b}$$

A volumen fijo, $T=\frac{pV_1}{R}$ es proporcional a la presión:

$$\frac{T_c}{T_b}=\frac{2p_0}{p_0}=2\quad\Rightarrow\quad\Delta S_{bc}=\frac32R\ln2$$

**Comprobación.** Todo el calor de $b\to c$ va a la energía interna: $Q=C_V(T_c-T_b)=\frac32(2p_0V_1-p_0V_1)$, el mismo valor. Es positivo, igual que $\Delta S_{bc}$: el gas se calienta.

**Error común.** Calcular el trabajo como $p_0V_1=8p_0V_0$, sin restar $V_0$. El área bajo $a\to b$ empieza en $V_0$, no en cero.
