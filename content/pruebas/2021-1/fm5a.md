---
title: ¿Puede un par aniquilarse en un solo fotón?
topics: [relatividad]
paper: false
---
# pt
Considere um processo hipotético, representado pela fórmula $a+\bar a\to\gamma$, em que um par isolado, formado por uma partícula ($a$) e sua antipartícula ($\bar a$), se aniquila e dá origem a um único fóton ($\gamma$).

Analise esse processo no referencial do centro de massa do par e, com base nessa análise, assinale a afirmativa correta.

- [x] O processo não ocorre, uma vez que violaria princípios físicos fundamentais.
- [ ] É um processo que ocorre naturalmente, bastando para isso que a energia total e o momento total sejam conservados.
- [ ] O processo somente é observado caso a partícula e a antipartícula sejam, respectivamente, um elétron e um pósitron.
- [ ] O processo somente pode ocorrer se a frequência do fóton for suficientemente alta.
- [ ] Nenhuma das demais alternativas é correta.

# es
Considera un proceso hipotético, representado por la fórmula $a+\bar a\to\gamma$, en el que un par aislado, formado por una partícula ($a$) y su antipartícula ($\bar a$), se aniquila y da origen a un único fotón ($\gamma$).

Analiza este proceso en el referencial del centro de masa del par y, con base en ese análisis, marca la afirmación correcta.

- [x] El proceso no ocurre, porque violaría principios físicos fundamentales.
- [ ] Es un proceso que ocurre naturalmente: basta con que se conserven la energía total y el momento lineal total.
- [ ] El proceso solo se observa si la partícula y la antipartícula son, respectivamente, un electrón y un positrón.
- [ ] El proceso solo puede ocurrir si la frecuencia del fotón es lo bastante alta.
- [ ] Ninguna de las demás alternativas es correcta.

# pistas
1. ¿Cuánto vale el momento lineal total en el referencial del centro de masa?
2. ¿Qué momento lineal tiene un fotón de energía $E$? ¿Puede ser cero?

# errores

1. Las dos leyes no se pueden cumplir a la vez con un solo fotón. El par tiene momento lineal cero en este referencial, y un fotón siempre tiene $\frac Ec$.
2. El argumento no depende de la partícula. Un electrón y un positrón libres se aniquilan en dos fotones o más, no en uno.
3. La energía del par ya fija la frecuencia del fotón. Una frecuencia mayor no ayuda: el momento lineal del fotón sería aún más distinto de cero.
4. Sí hay una correcta: el proceso no ocurre, porque no puede conservar a la vez la energía y el momento lineal.

# solución
Todo proceso aislado conserva a la vez la energía total y el momento lineal total. Se prueba si las dos leyes pueden cumplirse aquí.

**Antes.** El referencial del centro de masa es, por definición, aquel en que el momento lineal total es cero:

$$\mathbf p_{\text{antes}}=0$$

Cada partícula tiene energía $\sqrt{(mc^2)^2+(pc)^2}$, que es al menos $mc^2$. La energía total del par cumple $E\ge2mc^2$. No es cero.

**Después.** Habría un solo fotón. Para conservar la energía, tendría que llevarse toda la del par, $E\ge2mc^2$. Pero un fotón no tiene masa, y su energía y su momento lineal están ligados:

$$p_{\text{después}}=\frac Ec\ge2mc\neq0$$

**La contradicción.** El momento lineal pasaría de cero a $\frac Ec$. Para conservarlo haría falta $E=0$, y entonces no se conservaría la energía. El proceso no puede ocurrir. El argumento no usa qué partícula es ni qué frecuencia tiene el fotón, y eso descarta las opciones que ponen esas condiciones.

Como las leyes valen en todos los referenciales, si el proceso es imposible en uno, es imposible en todos.

**Comprobación.** Con dos fotones sí se puede: salen en sentidos opuestos con la misma energía, y sus momentos lineales se cancelan. Por eso un electrón y un positrón en reposo se aniquilan en dos fotones de $511\ \mathrm{keV}$.

**Error común.** Elegir la opción que dice que basta con conservar la energía y el momento lineal. Con un solo fotón esa exigencia no se puede cumplir.
