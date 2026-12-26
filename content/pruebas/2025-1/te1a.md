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

# solución
Con $W$ como el trabajo que hace el gas, la primera ley es $U_{a\to b}=Q_{a\to b}-W_{a\to b}$.

- **Isotérmica:** $T$ no cambia, así que $U=0$. El gas hace trabajo, $W>0$, y por eso absorbe calor: $Q=W>0$.
- **Adiabática:** $Q=0$. El gas hace trabajo a costa de su energía interna: $U=-W<0$.
- **Libre:** el gas se expande en el vacío, aislado. Entonces $W=0$, $Q=0$ y también $U=0$.

La afirmación I es falsa, porque el gas absorbe calor en la isotérmica. La II es falsa, porque el gas se enfría en la adiabática. La III y la IV son correctas.

**Un detalle del enunciado.** Los tres procesos no pueden acabar en el mismo estado $b$. La isotérmica y la libre conservan la temperatura, pero la adiabática termina más fría. Eso no cambia la respuesta.
