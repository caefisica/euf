---
title: Calor hacia el ambiente en un refrigerador
topics: [ciclos, procesos]
paper: false
---
# pt
Considere um refrigerador baseado em um gás ideal monoatômico que opera de acordo com o seguinte ciclo termodinâmico:

- a partir das condições iniciais $P_0$, $V_0$ e $T_0$, o gás sofre um processo isocórico que reduz sua pressão para $P_0/3$;
- o gás passa então por um processo de expansão isobárica até que seu volume seja triplicado;
- finalmente, o gás é comprimido isotermicamente até o ponto inicial.

![Ciclo no plano P-V. De (P0, V0, T0) o gás desce na vertical até P0/3 com volume V0, vai na horizontal até o volume 3V0 e volta ao início por uma curva isotérmica.](te2a-ciclo.svg)

Em termos da primeira lei da termodinâmica, é correto afirmar que, ao longo do ciclo, o refrigerador transfere calor (positivo) para o ambiente externo (reservatório quente):

- [x] nos processos isotérmico e isocórico.
- [ ] nos processos isobárico e isocórico.
- [ ] apenas no processo isotérmico.
- [ ] apenas no processo isobárico.
- [ ] nos processos isobárico e isotérmico.

# es
Considera un refrigerador basado en un gas ideal monoatómico que opera según el siguiente ciclo termodinámico:

- a partir de las condiciones iniciales $P_0$, $V_0$ y $T_0$, el gas sufre un proceso isocórico que reduce su presión a $P_0/3$;
- luego el gas pasa por una expansión isobárica hasta triplicar su volumen;
- por último, el gas se comprime isotérmicamente hasta el punto inicial.

![Ciclo en el plano P-V. Desde (P0, V0, T0) el gas baja en vertical hasta P0/3 con volumen V0, va en horizontal hasta el volumen 3V0 y vuelve al inicio por una curva isotérmica.](te2a-ciclo.svg)

En términos de la primera ley de la termodinámica, es correcto afirmar que, a lo largo del ciclo, el refrigerador transfiere calor (positivo) al ambiente externo (reservorio caliente):

- [x] en los procesos isotérmico e isocórico.
- [ ] en los procesos isobárico e isocórico.
- [ ] solo en el proceso isotérmico.
- [ ] solo en el proceso isobárico.
- [ ] en los procesos isobárico e isotérmico.

# pistas
1. Busca en qué procesos el gas cede calor, es decir, en cuáles $Q<0$.
2. Usa $Q=\Delta U+W$, con $W$ el trabajo que hace el gas. En un gas ideal, $U$ depende solo de $T$.
3. En cada tramo pregunta dos cosas: ¿sube o baja $PV$? ¿Aumenta o disminuye el volumen?

# solución
Con $W$ como el trabajo que hace el gas, $Q=\Delta U+W$. La temperatura sigue al producto $PV$.

- **Isocórico:** $W=0$ y la presión baja, así que $T$ baja a $T_0/3$. Entonces $Q=\Delta U<0$: el gas cede calor.
- **Isobárico:** el gas se expande y se calienta de $T_0/3$ a $T_0$. Los dos términos son positivos, $Q>0$: absorbe calor.
- **Isotérmico:** $\Delta U=0$ y el gas se comprime, $W<0$. Entonces $Q=W<0$: cede calor.

El gas entrega calor en los procesos isotérmico e isocórico.

**Comprobación.** En unidades de $P_0V_0$ los calores son

$$Q_V=\frac32\left(\frac13-1\right)=-1$$

$$Q_P=\frac52\cdot\frac13\,(3-1)=\frac53$$

$$Q_T=-\ln3\approx-1{,}10$$

La suma es $-0{,}43$. Es negativa, como debe ser en un refrigerador: el gas entrega más calor del que absorbe, y la diferencia es el trabajo recibido.
