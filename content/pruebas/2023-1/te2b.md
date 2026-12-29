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

# errores

1. En el isocórico el gas se enfría sin hacer trabajo, así que cede calor en lugar de absorberlo.
2. En la compresión isotérmica el gas recibe trabajo y su energía no cambia, así que cede calor.
3. Son justo los dos procesos en los que el gas cede calor.
4. El isotérmico es una compresión. El gas recibe trabajo sin cambiar de energía, así que cede calor.

# solución
Hay que hallar el signo del calor $Q$ en cada proceso. $Q>0$ es calor que el gas absorbe, y $Q<0$ es calor que cede.

**Primera ley.** Si $W$ es el trabajo que hace el gas y $U$ su energía interna,

$$Q=\Delta U+W$$

$W$ es positivo si el volumen crece y negativo si baja. En un gas ideal monoatómico $U=\frac32nRT$, así que $\Delta U$ tiene el signo de $\Delta T$.

**Temperaturas.** De $PV=nRT$, la temperatura es proporcional al producto $PV$:

- Inicio: $P_0V_0$, con temperatura $T_0$.
- Tras el proceso isocórico: $\frac{P_0}3V_0$, con temperatura $T_0/3$.
- Tras el isobárico: $\frac{P_0}3\,(3V_0)=P_0V_0$, otra vez $T_0$.

**Signo del calor en cada proceso.**

- **Isocórico:** el volumen no cambia y $W=0$. La temperatura baja de $T_0$ a $T_0/3$. Entonces $Q=\Delta U<0$: cede calor.
- **Isobárico:** la temperatura sube de $T_0/3$ a $T_0$, $\Delta U>0$, y el gas se expande, $W>0$. Los dos términos son positivos, $Q>0$: absorbe calor.
- **Isotérmico:** la temperatura no cambia y $\Delta U=0$. El gas se comprime, $W<0$. Entonces $Q=W<0$: cede calor.

**Quién es quién.** El refrigerador toma calor del interior frío y lo entrega al ambiente. El calor que el gas absorbe viene del interior, y eso ocurre solo en el proceso isobárico.

**Comprobación.** A presión constante $Q_P=\frac52nR\,\Delta T$, y $nR\,\Delta T=P\,\Delta V$. El calor absorbido es

$$Q_P=\frac52\cdot\frac{P_0}{3}\,(3V_0-V_0)=\frac53P_0V_0$$

El gas cede $P_0V_0$ en el isocórico y $P_0V_0\ln3\approx1{,}10\,P_0V_0$ en el isotérmico. En total cede $2{,}10\,P_0V_0$, más de lo que absorbe. La diferencia es el trabajo que recibe, como en todo refrigerador.
