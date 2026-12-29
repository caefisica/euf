---
title: "Potencial central kr³/3: constantes, órbita circular y puntos de retorno"
topics: [gravitacion]
paper: true
---
# pt
Uma partícula de massa $m$ se movimenta em três dimensões sob a ação de uma força central cuja energia potencial associada é dada por

$$U(r)=\frac13kr^3,$$

onde $k$ é uma constante positiva. Analise as três afirmações abaixo sobre esse sistema e escolha a alternativa correta.

I. A energia total $E$ da partícula e seu momento angular $\vec L$ são constantes de movimento.
II. A partícula pode apresentar uma órbita circular estável e a relação entre o módulo do momento angular $\vec L$ da partícula e o raio $a$ dessa órbita circular é $L^2=2mka^5$.
III. A partícula pode apresentar **apenas** órbitas limitadas, isto é, órbitas cuja coordenada radial $r$ somente pode assumir valores tais que $r_1\le r\le r_2$, onde $r_1$ e $r_2$ são os pontos de retorno radiais da órbita.

- [x] Apenas as afirmações I e III estão corretas.
- [ ] Apenas a afirmação I está correta.
- [ ] Apenas a afirmação III está correta.
- [ ] Apenas as afirmações I e II estão corretas.
- [ ] As afirmações I, II e III estão corretas.

# es
Una partícula de masa $m$ se mueve en tres dimensiones bajo la acción de una fuerza central cuya energía potencial es

$$U(r)=\frac13kr^3,$$

donde $k$ es una constante positiva. Analiza las tres afirmaciones sobre este sistema y elige la alternativa correcta.

I. La energía total $E$ de la partícula y su momento angular $\vec L$ son constantes de movimiento.
II. La partícula puede tener una órbita circular estable, y la relación entre el módulo del momento angular $\vec L$ de la partícula y el radio $a$ de esa órbita circular es $L^2=2mka^5$.
III. La partícula **solo** puede tener órbitas acotadas, es decir, órbitas cuya coordenada radial $r$ solo toma valores tales que $r_1\le r\le r_2$, donde $r_1$ y $r_2$ son los puntos de retorno radiales de la órbita.

- [x] Solo las afirmaciones I y III son correctas.
- [ ] Solo la afirmación I es correcta.
- [ ] Solo la afirmación III es correcta.
- [ ] Solo las afirmaciones I y II son correctas.
- [ ] Las afirmaciones I, II y III son correctas.

# pistas
1. Una fuerza central no ejerce torque respecto del centro, y esta viene de una energía potencial.
2. Para la órbita circular, halla tú la relación entre $L$ y $a$ y luego compárala. Iguala $\left|U'(a)\right|$ con $\dfrac{L^2}{ma^3}$.
3. Para saber si las órbitas son acotadas, mira qué hace $U(r)$ cuando $r\to\infty$ y compáralo con una energía $E$ finita.

# errores

1. Da por falsa la III. El potencial crece sin límite, así que cualquier energía deja a la partícula entre dos puntos de retorno.
2. Da por falsa la I. La fuerza es central y viene de un potencial, así que se conservan $\vec L$ y $E$.
3. Da por verdadera la II, que tiene un 2 de más: la relación correcta es $L^2=mka^5$. También da por falsa la III.
4. Da por verdadera la II. La órbita circular estable existe, pero la relación correcta es $L^2=mka^5$, sin el 2.

# solución
**I es verdadera.** La fuerza es central, así que el torque respecto del centro es cero y $\vec L$ es constante. Además viene de un potencial que no depende del tiempo, así que $E$ es constante.

**II es falsa.** Con $\vec L$ constante, el movimiento queda en un plano. La energía cinética tiene una parte radial y otra angular, $\frac12mr^2\dot\theta^2$. Como $L=mr^2\dot\theta$, la parte angular vale $L^2/(2mr^2)$ y

$$E=\frac12m\dot r^2+\frac{L^2}{2mr^2}+U(r)$$

El radio se mueve como una partícula en una dimensión con el potencial efectivo

$$U_{\text{ef}}(r)=\frac13kr^3+\frac{L^2}{2mr^2}$$

En la órbita circular $r=a$ no cambia, así que la fuerza efectiva es cero ahí:

$$U_{\text{ef}}'(a)=ka^2-\frac{L^2}{ma^3}=0$$

$$L^2=mka^5$$

Para ver si es estable se deriva otra vez y se reemplaza $L^2$:

$$U_{\text{ef}}''(a)=2ka+\frac{3L^2}{ma^4}=5ka>0$$

Es un mínimo: la órbita circular existe y es estable. Pero la relación de la afirmación tiene un factor 2 de más.

**III es verdadera.** $U_{\text{ef}}$ tiende a infinito cuando $r\to\infty$ y, si $L\neq0$, también cuando $r\to0$. Con una energía finita, la partícula queda entre los dos radios donde $U_{\text{ef}}=E$.

**Comprobación.** Con $L=mva$, la relación $L^2=mka^5$ da $mv^2/a=ka^2$. Es la segunda ley de Newton para una órbita circular con fuerza $ka^2$.

**Error común.** Dar por buena la afirmación II porque su primera parte es cierta. Basta que una parte sea falsa para que toda la afirmación lo sea.
