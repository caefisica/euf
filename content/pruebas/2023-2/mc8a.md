---
title: "Potencial central kr³/3: constantes, órbita circular y órbitas no acotadas"
topics: [gravitacion]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação de uma força central cuja energia potencial associada é dada por

$$U(r)=\frac13kr^3,$$

onde $k$ é uma constante positiva. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. A energia total $E$ da partícula e seu momento angular $\vec L$ são constantes de movimento.
II. A partícula pode apresentar uma órbita circular estável e a relação entre o módulo do momento angular $\vec L$ da partícula e o raio $a$ dessa órbita circular é $L^2=mka^5$.
III. Para determinados valores da energia total $E$, a partícula pode apresentar órbitas não limitadas, isto é, órbitas que não apresentam um limite superior para os valores assumidos pela coordenada radial $r$.

- [x] Apenas as afirmações I e II estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação II está correta.
- [ ] Apenas as afirmações I e III estão corretas.
- [ ] As afirmações I, II e III estão corretas.

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción de una fuerza central cuya energía potencial es

$$U(r)=\frac13kr^3,$$

donde $k$ es una constante positiva. Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. La energía total $E$ de la partícula y su momento angular $\vec L$ son constantes de movimiento.
II. La partícula puede tener una órbita circular estable, y la relación entre el módulo del momento angular $\vec L$ de la partícula y el radio $a$ de esa órbita circular es $L^2=mka^5$.
III. Para ciertos valores de la energía total $E$, la partícula puede tener órbitas no acotadas, es decir, órbitas sin un límite superior para los valores de la coordenada radial $r$.

- [x] Solo las afirmaciones I y II son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación II es correcta.
- [ ] Solo las afirmaciones I y III son correctas.
- [ ] Las afirmaciones I, II y III son correctas.

# pistas
1. Una fuerza central no ejerce torque respecto del centro, y esta viene de una energía potencial.
2. Para la órbita circular, iguala la fuerza $\left|U'(a)\right|$ con la fuerza centrípeta escrita con $L$: $\dfrac{L^2}{ma^3}$.
3. Para las órbitas no acotadas, mira qué hace $U(r)$ cuando $r\to\infty$ y compáralo con una energía $E$ finita.

# errores

1. Da por falsa la II. La fuerza es $ka^2$ hacia el centro, y al igualarla a $L^2/ma^3$ sale $L^2=mka^5$. La órbita es estable.
2. Da por falsa la I. La fuerza es central y viene de un potencial, así que se conservan $\vec L$ y $E$.
3. Da por verdadera la III, que es falsa: $U$ crece sin límite, y ninguna energía permite llegar al infinito. También da por falsa la II.
4. Da por verdadera la III. Hay órbitas abiertas en la gravedad, porque su potencial tiende a cero. Este crece sin límite.

# solución
**I es verdadera.** La fuerza es central, así que el torque respecto del centro es cero y $\vec L$ es constante. Además viene de un potencial que no depende del tiempo, así que $E$ es constante.

**II es verdadera.** Con $\vec L$ constante, el movimiento queda en un plano. La energía cinética tiene una parte radial y otra angular, $\frac12mr^2\dot\theta^2$. Como $L=mr^2\dot\theta$, la parte angular vale $L^2/(2mr^2)$ y

$$E=\frac12m\dot r^2+\frac{L^2}{2mr^2}+U(r)$$

El radio se mueve como una partícula en una dimensión con el potencial efectivo

$$U_{\text{ef}}(r)=\frac13kr^3+\frac{L^2}{2mr^2}$$

En la órbita circular $r=a$ no cambia, así que la fuerza efectiva es cero ahí:

$$U_{\text{ef}}'(a)=ka^2-\frac{L^2}{ma^3}=0$$

$$L^2=mka^5$$

La órbita es estable si ese punto es un mínimo. Se deriva otra vez y se reemplaza $L^2$:

$$U_{\text{ef}}''(a)=2ka+\frac{3L^2}{ma^4}$$

$$=2ka+3ka=5ka>0$$

**III es falsa.** Cuando $r\to\infty$, $U(r)\to\infty$. Con una energía finita la partícula siempre encuentra un radio máximo donde $U_{\text{ef}}=E$ y vuelve. Todas las órbitas son acotadas.

**Comprobación.** $ka^2$ es una fuerza, así que $mka^5$ es masa por fuerza por longitud al cubo: $(\mathrm{kg\,m^2/s})^2$, las unidades de $L^2$.

**Error común.** Pensar en la gravedad, donde hay órbitas abiertas si $E\ge0$. Ahí el potencial tiende a cero en el infinito. Este crece sin límite.
