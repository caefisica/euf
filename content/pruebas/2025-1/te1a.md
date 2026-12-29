---
title: Tres expansiones de un gas ideal
topics: [procesos]
paper: false
---
# pt
Um gás ideal, partindo de um estado de equilíbrio termodinâmico $a$, atinge outro estado de equilíbrio termodinâmico $b$ por meio de três processos termodinâmicos diferentes: expansão isotérmica, expansão adiabática e expansão livre. Denotando por $X_{a\to b}$ o valor da variável termodinâmica $X$ ao longo da transformação $a\to b$ ($X=Q$ para o calor trocado, $X=U$ para a variação da energia interna e $X=W$ para o trabalho realizado), considere as afirmativas a seguir.

I. $Q_{a\to b}=0$ para a expansão isotérmica.
II. $U_{a\to b}=0$ para a expansão adiabática.
III. $W_{a\to b}=0$ para a expansão livre.
IV. $U_{a\to b}=0$ para as expansões isotérmica e livre.

Somente são *corretas* as afirmações:

- [x] III e IV.
- [ ] I e II.
- [ ] II e III.
- [ ] I e IV.
- [ ] I, II e III.

# es
Un gas ideal parte de un estado de equilibrio termodinámico $a$ y llega a otro estado de equilibrio termodinámico $b$ por medio de tres procesos termodinámicos diferentes: expansión isotérmica, expansión adiabática y expansión libre. Llamamos $X_{a\to b}$ al valor de la variable termodinámica $X$ a lo largo de la transformación $a\to b$ ($X=Q$ para el calor intercambiado, $X=U$ para la variación de la energía interna y $X=W$ para el trabajo realizado). Considera las siguientes afirmaciones.

I. $Q_{a\to b}=0$ para la expansión isotérmica.
II. $U_{a\to b}=0$ para la expansión adiabática.
III. $W_{a\to b}=0$ para la expansión libre.
IV. $U_{a\to b}=0$ para las expansiones isotérmica y libre.

Solo son *correctas* las afirmaciones:

- [x] III y IV.
- [ ] I y II.
- [ ] II y III.
- [ ] I y IV.
- [ ] I, II y III.

# pistas
1. La energía interna de un gas ideal solo depende de la temperatura.
2. En la expansión libre el gas entra en el vacío: no empuja nada y no recibe calor.
3. Para cada proceso, escribe la primera ley, $U=Q-W$, y mira qué término es cero.

# errores

1. Las dos son falsas. En la isotérmica el gas absorbe calor para hacer trabajo, y en la adiabática hace trabajo sin recibir calor, así que $U$ baja.
2. La III es cierta, pero la II no: en la adiabática el gas hace trabajo sin recibir calor, y su energía interna baja.
3. La IV es cierta, pero la I no: en la isotérmica $U$ no cambia, así que el gas absorbe tanto calor como el trabajo que hace.
4. Solo la III es cierta. La I confunde temperatura constante con calor cero, y la II confunde calor cero con energía constante. Además, falta la IV.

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
- II es falsa: en la adiabática $U<0$.
- III es correcta: en la libre $W=0$.
- IV es correcta: $U=0$ en la isotérmica y en la libre.

**Un detalle del enunciado.** Los tres procesos no pueden acabar en el mismo estado $b$. La isotérmica y la libre conservan la temperatura, pero la adiabática termina más fría. Eso no cambia la respuesta.
