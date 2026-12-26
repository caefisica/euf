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

# solución
**Sentido.** El trabajo neto es positivo si el gas se expande a la presión alta y se comprime a la presión baja. Eso es recorrer A-B-C-D-A, en sentido horario.

**Calor recibido.** El gas se calienta en A-B y en B-C. Con $RT=PV$ para un mol:

$$Q_{AB}=\frac32V_0\,(3P_0-P_0)=3P_0V_0$$

$$Q_{BC}=\frac52\,(3P_0)(3V_0-V_0)=15P_0V_0$$

En C-D y D-A el gas se enfría y entrega calor. El calor recibido es

$$Q=Q_{AB}+Q_{BC}=18P_0V_0$$

**Comprobación.** El calor entregado es

$$|Q_{CD}|+|Q_{DA}|=9P_0V_0+5P_0V_0=14P_0V_0$$

La diferencia, $4P_0V_0$, es el área del rectángulo, que es el trabajo neto: $(2P_0)(2V_0)$.

**Error común.** Contar solo la variación de energía interna entre A y C da $\frac32(9-1)P_0V_0=12P_0V_0$. Falta el trabajo que el gas hace en B-C, $6P_0V_0$.
