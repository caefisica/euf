---
title: Conmutadores, medidas y verdadero o falso
topics: [formalismo]
paper: false
---
# pt
Atribua V para as afirmações verdadeiras e F para as falsas.

( ) Ao fazermos sucessivas medidas de duas quantidades físicas em um certo sistema quântico, descobrimos que o produto das incertezas nessas medidas pode ser arbitrariamente reduzido melhorando-se a qualidade das medidas. Neste caso, é correto concluir que os operadores quânticos que representam as quantidades físicas medidas não comutam.

( ) Considere a seguinte sequência de três medidas em um sistema quântico: primeiro medimos uma quantidade física $A$, em seguida medimos uma quantidade física $B$, e depois medimos $A$ novamente. Para uma quantidade física $B$ qualquer, as duas medidas de $A$ não necessariamente retornarão o mesmo resultado.

( ) No átomo de hidrogênio, a energia, o módulo quadrado do momento angular e a componente $z$ do momento angular são quantidades físicas compatíveis, ou seja, os respectivos operadores quânticos comutam entre si. Sendo assim, existe um limite intrínseco para a precisão com que as referidas quantidades físicas podem ser simultaneamente conhecidas em um átomo de hidrogênio.

A sequência correta é:

- [x] F, V, F
- [ ] F, F, V
- [ ] V, V, F
- [ ] V, F, V
- [ ] F, V, V

# es
Asigna V a las afirmaciones verdaderas y F a las falsas.

( ) Al hacer medidas sucesivas de dos cantidades físicas en cierto sistema cuántico, descubrimos que el producto de las incertidumbres de esas medidas se puede reducir de forma arbitraria si se mejora la calidad de las medidas. En este caso, es correcto concluir que los operadores cuánticos que representan las cantidades físicas medidas no conmutan.

( ) Considera la siguiente secuencia de tres medidas en un sistema cuántico: primero medimos una cantidad física $A$, después medimos una cantidad física $B$ y luego medimos $A$ otra vez. Para una cantidad física $B$ cualquiera, las dos medidas de $A$ no darán necesariamente el mismo resultado.

( ) En el átomo de hidrógeno, la energía, el módulo al cuadrado del momento angular y la componente $z$ del momento angular son cantidades físicas compatibles, es decir, los respectivos operadores cuánticos conmutan entre sí. Por eso, existe un límite intrínseco para la precisión con que esas cantidades físicas se pueden conocer a la vez en un átomo de hidrógeno.

La secuencia correcta es:

# pistas
1. La relación de incertidumbre es $\Delta A\,\Delta B\ge\frac12\left|\mean{[A,B]}\right|$. ¿Qué pasa si el conmutador es cero?
2. Después de medir $A$, el sistema queda en un autoestado de $A$. ¿Sigue ahí después de medir $B$?

# errores

1. Falla en la segunda y la tercera. Si $B$ no conmuta con $A$, medir $B$ cambia el estado y $A$ puede dar otro valor. En el hidrógeno, las tres cantidades conmutan y no hay límite.
2. Falla en la primera. Si los operadores no conmutaran habría un límite inferior, y mejorar las medidas no lo quitaría.
3. Tiene las tres al revés. La segunda es verdadera, y la primera y la tercera son falsas.
4. Falla en la tercera. $H$, $L^2$ y $L_z$ conmutan entre sí, así que no existe un límite para conocerlos a la vez.

# solución
La clave es la relación

$$\Delta A\,\Delta B\ge\frac12\left|\mean{[A,B]}\right|$$

1. **Falsa.** Si el producto se puede hacer tan pequeño como se quiera, no se ve ningún límite del tipo $[A,B]\ne0$. No se puede concluir que los operadores no conmutan; el resultado apunta a lo contrario.
2. **Verdadera.** La primera medida deja al sistema en un autoestado de $A$. Si $B$ no conmuta con $A$, medir $B$ lo saca de ese estado, y la segunda medida de $A$ puede dar otro valor.
3. **Falsa.** $H$, $L^2$ y $L_z$ conmutan entre sí. Los estados $\ket{n,l,m}$ tienen las tres cantidades bien definidas, sin límite de precisión.

**Ejemplo para la segunda.** Con espín $1/2$, mide $S_z$, después $S_x$ y otra vez $S_z$: la última medida repite el primer valor solo la mitad de las veces.
