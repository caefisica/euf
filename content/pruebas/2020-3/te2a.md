---
title: Trabajo, calor y eficiencia de un ciclo de Stirling
topics: [ciclos]
paper: true
---
# en
The Stirling engine is a heat engine based on a thermodynamical cycle composed by two isothermal and two isochoric (i.e. isovolumetric) processes, as the figure below shows. Assume that 1 mol of a monatomic gas goes through the Stirling cycle formed by the following consecutive processes: (1) isothermal compression from the initial volume $V_0$ down to $V_1=V_0/3$ at the temperature $T_0$; (2) heating at constant volume up to twice the initial temperature $T_0$; (3) isothermal expansion up to the initial volume $V_0$; (4) isochoric cooling down to the initial temperature $T_0$.

Using the convention that the work done by the gas and the heat given to the gas are positive quantities, the work done by the gas in the process (3), the heat given to the gas in the process (4) and the efficiency of this engine are, respectively:

![Stirling cycle in the P-V plane: process 1 goes from V₀ to V₁ along the lower isotherm, 2 rises at V₁, 3 returns to V₀ along the upper isotherm and 4 falls at V₀.](te2a-stirling.svg)

- [x] $2RT_0\ln3$, $-\dfrac{3RT_0}{2}$ and $\dfrac{\ln3}{3/2+2\ln3}$
- [ ] $RT_0\ln3$, $\dfrac{3RT_0}{2}$ and $\dfrac{\ln3}{2/3+2\ln3}$
- [ ] $RT_0\ln3$, $-\dfrac{3RT_0}{2}$ and $\dfrac{\ln3}{3/2+2\ln3}$
- [ ] $2RT_0\ln3$, $-\dfrac{3RT_0}{2}$ and $\dfrac{\ln3}{2/3+2\ln3}$
- [ ] $RT_0\ln3$, $\dfrac{3RT_0}{2}$ and $\dfrac{\ln3}{3/2+2\ln3}$

# es
El motor de Stirling es una máquina térmica cuyo ciclo tiene dos procesos isotérmicos y dos isocóricos (a volumen constante), como muestra la figura. Supón que 1 mol de un gas monoatómico recorre el ciclo de Stirling formado por estos procesos consecutivos: (1) compresión isotérmica del volumen inicial $V_0$ hasta $V_1=V_0/3$ a la temperatura $T_0$; (2) calentamiento a volumen constante hasta el doble de la temperatura inicial $T_0$; (3) expansión isotérmica hasta el volumen inicial $V_0$; (4) enfriamiento isocórico hasta la temperatura inicial $T_0$.

Toma como positivos el trabajo que hace el gas y el calor que recibe. El trabajo que hace el gas en el proceso (3), el calor que recibe en el proceso (4) y la eficiencia de este motor son, respectivamente:

![Ciclo de Stirling en el plano P-V: el proceso 1 va de V₀ a V₁ por la isoterma inferior, el 2 sube en V₁, el 3 vuelve a V₀ por la isoterma superior y el 4 baja en V₀.](te2a-stirling.svg)

- [x] $2RT_0\ln3$, $-\dfrac{3RT_0}{2}$ y $\dfrac{\ln3}{3/2+2\ln3}$
- [ ] $RT_0\ln3$, $\dfrac{3RT_0}{2}$ y $\dfrac{\ln3}{2/3+2\ln3}$
- [ ] $RT_0\ln3$, $-\dfrac{3RT_0}{2}$ y $\dfrac{\ln3}{3/2+2\ln3}$
- [ ] $2RT_0\ln3$, $-\dfrac{3RT_0}{2}$ y $\dfrac{\ln3}{2/3+2\ln3}$
- [ ] $RT_0\ln3$, $\dfrac{3RT_0}{2}$ y $\dfrac{\ln3}{3/2+2\ln3}$

# pistas
1. El proceso (3) ocurre a la temperatura $2T_0$.
2. En los procesos isocóricos no hay trabajo: $Q=c_V\Delta T$, con $c_V=\frac32R$.
3. La eficiencia es el trabajo neto dividido entre el calor que entra. El gas recibe calor en (2) y en (3).

# errores
1. El proceso (3) ocurre a $2T_0$, no a $T_0$. Además, en (4) el gas se enfría, así que su calor es negativo.
2. El proceso (3) ocurre a $2T_0$, así que su trabajo es $2RT_0\ln3$.
3. Invierte la fracción en la eficiencia. El calor del proceso (2) es $\frac32RT_0$, no $\frac23RT_0$.
4. El proceso (3) ocurre a $2T_0$ y en (4) el gas cede calor, con signo negativo.

# solución
Calculamos el trabajo y el calor de cada proceso con $c_V=\frac32R$ y 1 mol.

**Proceso (3).** Es isotérmico a $2T_0$, de $V_0/3$ a $V_0$:

$$W_3=R(2T_0)\ln\frac{V_0}{V_0/3}=2RT_0\ln3$$

La energía interna no cambia, así que $Q_3=W_3$.

**Proceso (4).** A volumen constante, de $2T_0$ a $T_0$:

$$Q_4=\tfrac32R(T_0-2T_0)=-\frac{3RT_0}{2}$$

**Trabajo neto.** En la compresión (1), $W_1=-RT_0\ln3$. En (2) y (4) no hay trabajo:

$$W=2RT_0\ln3-RT_0\ln3=RT_0\ln3$$

**Eficiencia.** El gas recibe calor en (2), $Q_2=\frac32RT_0$, y en (3):

$$\eta=\frac{W}{Q_2+Q_3}=\frac{\ln3}{3/2+2\ln3}$$

**Comprobación.** Sale $\eta\approx0{,}30$, menor que la eficiencia de Carnot entre $T_0$ y $2T_0$, que es $0{,}5$. Se llegaría a $0{,}5$ si el calor cedido en (4) se guardara para usarlo en (2).
