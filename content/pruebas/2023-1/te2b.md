---
title: Calor tomado del interior de un refrigerador
topics: [ciclos, procesos]
paper: false
---
# pt
Considere um refrigerador baseado em um gás ideal monoatômico que opera de acordo com o seguinte ciclo termodinâmico:

- a partir das condições iniciais $P_0$, $V_0$ e $T_0$, o gás sofre um processo isocórico que reduz sua pressão para $P_0/3$;
- o gás passa então por um processo de expansão isobárica até que seu volume seja triplicado;
- finalmente, o gás é comprimido isotermicamente até o ponto inicial.

![Ciclo no plano P-V. De (P0, V0, T0) o gás desce na vertical até P0/3 com volume V0, vai na horizontal até o volume 3V0 e volta ao início por uma curva isotérmica.](te2b-ciclo.svg)

Em termos da primeira lei da termodinâmica, é correto afirmar que, ao longo do ciclo, o refrigerador absorve calor (positivo) do ambiente interno (reservatório frio):

- [x] apenas no processo isobárico.
- [ ] nos processos isobárico e isocórico.
- [ ] apenas no processo isotérmico.
- [ ] nos processos isotérmico e isocórico.
- [ ] nos processos isobárico e isotérmico.

# es
Considera un refrigerador basado en un gas ideal monoatómico que opera según el siguiente ciclo termodinámico:

- a partir de las condiciones iniciales $P_0$, $V_0$ y $T_0$, el gas sufre un proceso isocórico que reduce su presión a $P_0/3$;
- luego el gas pasa por una expansión isobárica hasta triplicar su volumen;
- por último, el gas se comprime isotérmicamente hasta el punto inicial.

![Ciclo en el plano P-V. Desde (P0, V0, T0) el gas baja en vertical hasta P0/3 con volumen V0, va en horizontal hasta el volumen 3V0 y vuelve al inicio por una curva isotérmica.](te2b-ciclo.svg)

En términos de la primera ley de la termodinámica, es correcto afirmar que, a lo largo del ciclo, el refrigerador absorbe calor (positivo) del ambiente interno (reservorio frío):

- [x] solo en el proceso isobárico.
- [ ] en los procesos isobárico e isocórico.
- [ ] solo en el proceso isotérmico.
- [ ] en los procesos isotérmico e isocórico.
- [ ] en los procesos isobárico e isotérmico.

# pistas
1. Busca en qué procesos el gas recibe calor, es decir, en cuáles $Q>0$.
2. Usa $Q=\Delta U+W$, con $W$ el trabajo que hace el gas. En un gas ideal, $U$ depende solo de $T$.
3. Para cada tramo, halla el signo de $\Delta U$ mirando si $PV$ sube o baja, y el signo de $W$ mirando el volumen.

# solución
Con $W$ como el trabajo que hace el gas, $Q=\Delta U+W$. La temperatura sigue al producto $PV$.

- **Isocórico:** el volumen no cambia, $W=0$, y la temperatura baja de $T_0$ a $T_0/3$. Entonces $Q=\Delta U<0$: cede calor.
- **Isobárico:** la temperatura sube de $T_0/3$ a $T_0$ y el gas se expande. $\Delta U>0$ y $W>0$, así que $Q>0$: absorbe calor.
- **Isotérmico:** $\Delta U=0$ y el gas se comprime. $Q=W<0$: cede calor.

Solo absorbe calor en el proceso isobárico.

**Comprobación.** El calor absorbido es

$$Q_P=\frac52\cdot\frac{P_0}{3}\,(3V_0-V_0)=\frac53P_0V_0$$

El gas cede $P_0V_0$ en el isocórico y $P_0V_0\ln3\approx1{,}10\,P_0V_0$ en el isotérmico. En total cede $2{,}10\,P_0V_0$, más de lo que absorbe. La diferencia es el trabajo que recibe, como en todo refrigerador.
