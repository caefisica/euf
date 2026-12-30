---
title: Cuándo entra y cuándo sale calor
topics: [entropia, procesos]
paper: false
---
# pt
O gráfico abaixo mostra como a variação da entropia $\Delta S$ de um sistema termodinâmico $A$ evolui no tempo, devido à troca de calor com o ambiente. A escala de tempo do experimento, que inicia no tempo $t=0\ \mathrm h$, é tal que todas as mudanças do estado termodinâmico de $A$ são consideradas reversíveis e quase-estáticas. Não há produção de entropia no universo formado por $A$ e o ambiente com o qual está em contato térmico.

```plot
alt: "ΔS em função do tempo: sobe de 0 a 7 J/K entre 0 e 1 h, fica em 7 J/K até 3 h, desce até −7 J/K em 4 h, passando por zero em 3,5 h, e fica em −7 J/K até 8 h."
x: "*t*"
xunit: "h"
y: "Δ*S*"
yunit: "J/K"
xs: [0, 8]
ys: [-8, 8]
xstep: 1
ystep: 1
hlines: [0]
xticks: {0: "0", 2: "2", 4: "4", 6: "6", 8: "8"}
yticks: {-8: "−8", -4: "−4", 0: "0", 4: "4", 8: "8"}
curves: [{points: [[0, 0], [1, 7], [3, 7], [4, -7], [8, -7]]}]
size: [340, 240]
```

A respeito da situação experimental descrita e com base no gráfico apresentado, considere as seguintes afirmativas:

I. Entre os tempos $t=1\ \mathrm h$ e $t=3\ \mathrm h$ o sistema $A$ sofreu um processo endotérmico.
II. No período de tempo entre $t=4\ \mathrm h$ e $t=8\ \mathrm h$ a quantidade de energia térmica que o sistema $A$ trocou com o ambiente foi certamente menor do que a quantidade de calor trocada com o ambiente no período de tempo entre $t=1\ \mathrm h$ e $t=3\ \mathrm h$.
III. Entre os tempos $t=0$ e $t=3\ \mathrm h$ o sistema $A$ recebe calor do ambiente, enquanto que entre os tempos $t=4\ \mathrm h$ e $t=8\ \mathrm h$ o sistema $A$ cede calor ao ambiente.
IV. No instante $t=3{,}5\ \mathrm h$ há troca líquida de calor entre o sistema $A$ e o ambiente.

Sobre as afirmativas I a IV, acima, pode-se afirmar que são, respectivamente ("V" = "Verdadeira", "F" = "Falsa"):

Nota: considere a energia térmica mencionada em II como sendo "calor".

- [x] V, F, V, F
- [ ] V, F, F, V
- [ ] F, V, F, F
- [ ] F, F, F, F
- [ ] F, V, V, F

# es
El gráfico de abajo muestra cómo evoluciona en el tiempo la variación de entropía $\Delta S$ de un sistema termodinámico $A$, debido al intercambio de calor con el ambiente. La escala de tiempo del experimento, que empieza en $t=0\ \mathrm h$, es tal que todos los cambios del estado termodinámico de $A$ se consideran reversibles y cuasiestáticos. No se produce entropía en el universo formado por $A$ y el ambiente con el que está en contacto térmico.

```plot
alt: "ΔS en función del tiempo: sube de 0 a 7 J/K entre 0 y 1 h, se queda en 7 J/K hasta 3 h, baja hasta −7 J/K en 4 h, pasando por cero en 3,5 h, y se queda en −7 J/K hasta 8 h."
x: "*t*"
xunit: "h"
y: "Δ*S*"
yunit: "J/K"
xs: [0, 8]
ys: [-8, 8]
xstep: 1
ystep: 1
hlines: [0]
xticks: {0: "0", 2: "2", 4: "4", 6: "6", 8: "8"}
yticks: {-8: "−8", -4: "−4", 0: "0", 4: "4", 8: "8"}
curves: [{points: [[0, 0], [1, 7], [3, 7], [4, -7], [8, -7]]}]
size: [340, 240]
```

Sobre la situación experimental descrita y con base en el gráfico, considera las siguientes afirmaciones:

I. Entre $t=1\ \mathrm h$ y $t=3\ \mathrm h$ el sistema $A$ sufrió un proceso endotérmico.
II. Entre $t=4\ \mathrm h$ y $t=8\ \mathrm h$ la cantidad de energía térmica que el sistema $A$ intercambió con el ambiente fue con certeza menor que la cantidad de calor intercambiada con el ambiente entre $t=1\ \mathrm h$ y $t=3\ \mathrm h$.
III. Entre $t=0$ y $t=3\ \mathrm h$ el sistema $A$ recibe calor del ambiente, mientras que entre $t=4\ \mathrm h$ y $t=8\ \mathrm h$ el sistema $A$ cede calor al ambiente.
IV. En el instante $t=3{,}5\ \mathrm h$ hay intercambio neto de calor entre el sistema $A$ y el ambiente.

Las afirmaciones I a IV son, respectivamente ("V" = "Verdadera", "F" = "Falsa"):

Nota: considera que la energía térmica mencionada en II es "calor".

# pistas
1. En un proceso reversible $\delta Q=T\,\dd S$, con $T>0$. El calor y el cambio de entropía tienen siempre el mismo signo.
2. La prueba lee la curva como el cambio de entropía que ocurre en cada momento: positiva cuando la entropía aumenta, negativa cuando disminuye.
3. Para comparar cantidades de calor no basta la entropía. ¿Qué otra magnitud necesitas, y la da el gráfico?

# errores

1. La III es verdadera: con $\Delta S>0$ el sistema recibe calor y con $\Delta S<0$ lo cede. La IV es falsa, porque en $3{,}5\un h$ la variación es cero.
2. La I y la III son verdaderas: con $\Delta S>0$ el sistema recibe calor. La II es falsa, porque el calor es $T\,\Delta S$ y no se conocen las temperaturas.
3. La I y la III son verdaderas. Entre $1$ y $3\un h$ la variación de entropía es positiva, así que $A$ recibe calor.
4. La I es verdadera: entre $1$ y $3\un h$ la variación es positiva y $A$ recibe calor. La II es falsa, porque no se conocen las temperaturas.

# solución
**El signo del calor.** En un proceso reversible el calor que recibe $A$ cumple

$$\delta Q=T\,\dd S$$

La temperatura absoluta $T$ es siempre positiva. Por eso el calor y el cambio de entropía tienen el mismo signo: si la entropía de $A$ aumenta, entra calor, y si disminuye, sale.

**Cómo se lee el gráfico.** La respuesta oficial toma $\Delta S$ como el cambio de entropía que ocurre en cada momento. Con esa lectura, una curva positiva significa que entra calor, una negativa que sale, y un cero que no hay intercambio.

**Afirmación I: verdadera.** Entre 1 h y 3 h la curva vale $+7\ \mathrm{J/K}$. Es positiva, $A$ recibe calor y el proceso es endotérmico.

**Afirmación II: falsa.** El calor de un tramo es $Q=\int T\,\dd S$. El gráfico da la entropía, pero no la temperatura. El mismo cambio de entropía a una temperatura mayor supone más calor. Sin conocer $T$ no se puede afirmar con certeza cuál de las dos cantidades es menor.

**Afirmación III: verdadera.** Entre 0 y 3 h la curva es positiva y $A$ recibe calor. Entre 4 h y 8 h vale $-7\ \mathrm{J/K}$ y $A$ cede calor.

**Afirmación IV: falsa.** La curva baja en línea recta de $+7$ a $-7\ \mathrm{J/K}$ entre 3 h y 4 h, y pasa por cero justo en la mitad, en 3,5 h. En ese instante no hay intercambio neto de calor, y la afirmación dice que lo hay.

La respuesta es V, F, V, F.

**Un detalle del enunciado.** El texto es ambiguo. Lo habitual es que $\Delta S$ sea la variación acumulada desde $t=0$. Entonces los tramos horizontales tendrían entropía constante y no habría calor en ellos, y en 3,5 h el sistema estaría cediendo calor. Con esa lectura I, II y III serían falsas y IV sería verdadera, una combinación que no está entre las opciones. Eso obliga a usar la primera lectura.
