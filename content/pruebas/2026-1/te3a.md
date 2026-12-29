---
title: Calor que recibe una máquina de ciclo rectangular (de P₀ a 3P₀)
topics: [ciclos, procesos]
paper: true
---
# pt
Considere um mol de um gás ideal monoatômico (calor específico molar $c_V=3R/2$) realizando um processo cíclico A-B-C-D-A, conforme ilustra a figura. As etapas A-B e C-D são isocóricas, enquanto as etapas B-C e D-A são isobáricas.

![Diagrama de pressão P e volume V. O ciclo é um retângulo de vértices A, em (V0, P0), B, em (V0, 3P0), C, em (3V0, 3P0), e D, em (3V0, P0). Não há setas que indiquem o sentido.](te3a-ciclo.svg)

O sentido do ciclo que permite ao sistema operar como máquina térmica e a quantidade de calor recebida da fonte quente ao longo de um ciclo são, respectivamente:

- [x] horário e $18P_0V_0$.
- [ ] anti-horário e $18P_0V_0$.
- [ ] horário e $6P_0V_0$.
- [ ] anti-horário e $6P_0V_0$.
- [ ] horário e $12P_0V_0$.

# es
Considera un mol de un gas ideal monoatómico (calor específico molar $c_V=3R/2$) que realiza un proceso cíclico A-B-C-D-A, como muestra la figura. Las etapas A-B y C-D son isocóricas, y las etapas B-C y D-A son isobáricas.

![Diagrama de presión P y volumen V. El ciclo es un rectángulo de vértices A, en (V0, P0), B, en (V0, 3P0), C, en (3V0, 3P0), y D, en (3V0, P0). No hay flechas que indiquen el sentido.](te3a-ciclo.svg)

El sentido del ciclo que permite que el sistema funcione como máquina térmica y la cantidad de calor recibida de la fuente caliente a lo largo de un ciclo son, respectivamente:

- [x] horario y $18P_0V_0$.
- [ ] antihorario y $18P_0V_0$.
- [ ] horario y $6P_0V_0$.
- [ ] antihorario y $6P_0V_0$.
- [ ] horario y $12P_0V_0$.

# pistas
1. Una máquina térmica entrega trabajo neto. ¿El gas debe expandirse a presión alta o a presión baja?
2. El gas recibe calor solo en las etapas en que se calienta. Con $PV=RT$, mira dónde crece $PV$.
3. A volumen constante, $Q=c_V\,\Delta T=\frac32V\,\Delta P$. A presión constante, $c_P=\frac52R$ y $Q=\frac52P\,\Delta V$.

# errores
1. En sentido antihorario el trabajo neto es negativo: el sistema funciona como refrigerador, no como máquina térmica.
2. Cuenta solo el trabajo de la etapa B-C, $3P_0\cdot2V_0$. Falta la energía interna que gana el gas en A-B y en B-C, $12P_0V_0$.
3. En sentido antihorario el sistema es un refrigerador. Además, $6P_0V_0$ es solo el trabajo de la etapa B-C.
4. Cuenta solo la variación de energía interna entre A y C. Falta el trabajo que hace el gas en B-C, $6P_0V_0$.

# solución
**Sentido.** Una máquina térmica entrega trabajo neto positivo. En el plano $P$-$V$, el trabajo de cada etapa es el área bajo su curva, positiva en una expansión y negativa en una compresión. El neto es positivo si el gas se expande a la presión alta (B-C) y se comprime a la presión baja (D-A). Eso es recorrer A-B-C-D-A, en sentido horario.

**Dónde entra calor.** Para un mol, $RT=PV$, así que la temperatura sube cuando sube el producto $PV$:

- En A-B sube la presión con $V$ fijo: el gas se calienta.
- En B-C sube el volumen con $P$ fija: el gas se calienta.
- En C-D y D-A el producto $PV$ baja: el gas se enfría y entrega calor.

**Etapa A-B, isocórica.** No hay trabajo y $Q=c_V\Delta T$ con $c_V=3R/2$. Como $V=V_0$, $R\Delta T=V_0\Delta P$:

$$Q_{AB}=\frac32V_0\,(3P_0-P_0)=3P_0V_0$$

**Etapa B-C, isobárica.** El calor es $Q=c_P\Delta T$, con $c_P=c_V+R=5R/2$ para un gas ideal. Como $P=3P_0$, $R\Delta T=3P_0\Delta V$:

$$Q_{BC}=\frac52\,(3P_0)(3V_0-V_0)=15P_0V_0$$

**Calor recibido.** Es la suma de las dos etapas en que entra calor:

$$Q=Q_{AB}+Q_{BC}=18P_0V_0$$

**Comprobación.** El calor entregado es

$$|Q_{CD}|+|Q_{DA}|=9P_0V_0+5P_0V_0=14P_0V_0$$

La diferencia, $4P_0V_0$, es el área del rectángulo, que es el trabajo neto: $(2P_0)(2V_0)$.

**Error común.** Contar solo la variación de energía interna entre A y C da $\frac32(9-1)P_0V_0=12P_0V_0$. Falta el trabajo que el gas hace en B-C, $6P_0V_0$.
