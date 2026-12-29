---
title: Tres expansiones de un gas ideal
topics: [procesos]
paper: false
---
# pt
Um gás ideal, partindo de um estado de equilíbrio termodinâmico $a$, atinge outro estado de equilíbrio termodinâmico $b$ por meio de três processos termodinâmicos diferentes: expansão isotérmica, expansão adiabática e expansão livre. Denotando por $X_{a\to b}$ o valor da variável termodinâmica $X$ ao longo da transformação $a\to b$ ($X=Q$ para o calor trocado, $X=U$ para a variação da energia interna e $X=W$ para o trabalho realizado), considere as afirmativas a seguir.

I. $Q_{a\to b}=0$ para a expansão isotérmica.
II. $U_{a\to b}=0$ para as expansões isotérmica e livre.
III. $U_{a\to b}=0$ para a expansão adiabática.
IV. $W_{a\to b}=0$ para a expansão livre.

Somente são *corretas* as afirmações:

- [x] II e IV.
- [ ] I e II.
- [ ] II e III.
- [ ] I e IV.
- [ ] II, III e IV.

# es
Un gas ideal parte de un estado de equilibrio termodinámico $a$ y llega a otro estado de equilibrio termodinámico $b$ por medio de tres procesos termodinámicos diferentes: expansión isotérmica, expansión adiabática y expansión libre. Llamamos $X_{a\to b}$ al valor de la variable termodinámica $X$ a lo largo de la transformación $a\to b$ ($X=Q$ para el calor intercambiado, $X=U$ para la variación de la energía interna y $X=W$ para el trabajo realizado). Considera las siguientes afirmaciones.

I. $Q_{a\to b}=0$ para la expansión isotérmica.
II. $U_{a\to b}=0$ para las expansiones isotérmica y libre.
III. $U_{a\to b}=0$ para la expansión adiabática.
IV. $W_{a\to b}=0$ para la expansión libre.

Solo son *correctas* las afirmaciones:

- [x] II y IV.
- [ ] I y II.
- [ ] II y III.
- [ ] I y IV.
- [ ] II, III y IV.

# pistas
1. La energía interna de un gas ideal solo depende de la temperatura.
2. En la expansión libre el gas entra en el vacío: no empuja nada y no recibe calor.
3. Para cada proceso, escribe la primera ley, $U=Q-W$, y mira qué término es cero.

# errores

1. La II es cierta, pero la I no: en la isotérmica $U$ no cambia, así que el gas absorbe tanto calor como el trabajo que hace.
2. La II es cierta, pero la III no: en la adiabática el gas hace trabajo sin recibir calor, y su energía interna baja.
3. La IV es cierta, pero la I no: en la isotérmica $U$ no cambia, así que el gas absorbe tanto calor como el trabajo que hace.
4. Sobra la III. En la adiabática el calor es cero, no la variación de energía: el gas hace trabajo y se enfría.

# solución
Con $W$ como el trabajo que hace el gas, la primera ley es

$$U_{a\to b}=Q_{a\to b}-W_{a\to b}$$

Se usa además que la energía interna de un gas ideal depende solo de la temperatura: si $T$ no cambia, $U_{a\to b}=0$. Con eso se analiza cada expansión.

**Isotérmica.** La temperatura es constante, así que $U_{a\to b}=0$. El gas empuja el pistón mientras crece su volumen:

$$W_{a\to b}=\int_{V_a}^{V_b}P\dd V>0$$

La primera ley da $0=Q-W$, y entonces $Q_{a\to b}=W_{a\to b}>0$: el gas absorbe calor.

**Adiabática.** Por definición, $Q_{a\to b}=0$. El gas también empuja el pistón, $W_{a\to b}>0$, y la primera ley da

$$U_{a\to b}=-W_{a\to b}<0$$

El gas hace trabajo a costa de su energía interna y se enfría.

**Libre.** El gas pasa a un espacio vacío. No empuja nada, así que $W_{a\to b}=0$. El recipiente está aislado, así que $Q_{a\to b}=0$. La primera ley da $U_{a\to b}=0$.

**Afirmaciones.**

- I es falsa: en la isotérmica $Q>0$.
- II es correcta: $U=0$ en la isotérmica y en la libre.
- III es falsa: en la adiabática $U<0$.
- IV es correcta: en la libre $W=0$.

**Un detalle del enunciado.** Los tres procesos no pueden acabar en el mismo estado $b$. La isotérmica y la libre conservan la temperatura, pero la adiabática termina más fría. Eso no cambia la respuesta.
