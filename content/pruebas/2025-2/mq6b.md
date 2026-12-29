---
title: Barrera y coeficiente de transmisión
topics: [potenciales-1d]
paper: false
---
# pt
Considere uma partícula de massa $m$ e energia $E$ tal que $0<E<V_0$, movendo-se em uma dimensão sob a ação do potencial

$$V(x)=\begin{cases}0,&x<0\\V_0,&0\le x\le a\\0,&x>a\end{cases}$$

sendo $a$ uma constante com unidade de comprimento. Suponha que na região $x>a$ a solução geral para a função de onda dessa partícula tenha a forma $\psi_3(x)=Fe^{ikx}$, com $k=\sqrt{2mE}/\hbar$ e sendo $F$ uma constante complexa. Considere agora as afirmações a seguir.

I. Na região $x<0$, a solução geral para a função de onda dessa partícula tem a forma $\psi_1(x)=Ae^{ikx}+Be^{-ikx}$, em que $A$ e $B$ são constantes complexas.
II. Na região $0\le x\le a$, temos que $\psi_2(x)=Ce^{i\kappa x}+De^{-i\kappa x}$, com $\kappa=\sqrt{2m(V_0-E)}/\hbar$ e $C$ e $D$ constantes complexas.
III. O coeficiente de transmissão dessa partícula através da barreira de potencial $T$ é dado por $T=|F/A|^2$.

A respeito dessas afirmações:

- [x] apenas I e III estão corretas.
- [ ] apenas I e II estão corretas.
- [ ] apenas II e III estão corretas.
- [ ] nenhuma está correta.
- [ ] todas estão corretas.

# es
Una partícula de masa $m$ y energía $E$, con $0<E<V_0$, se mueve en una dimensión bajo la acción del potencial

$$V(x)=\begin{cases}0,&x<0\\V_0,&0\le x\le a\\0,&x>a\end{cases}$$

donde $a$ es una constante con unidades de longitud. Supón que en la región $x>a$ la solución general para la función de onda de la partícula tiene la forma $\psi_3(x)=Fe^{ikx}$, con $k=\sqrt{2mE}/\hbar$ y $F$ una constante compleja. Considera las siguientes afirmaciones.

I. En la región $x<0$, la solución general para la función de onda de la partícula tiene la forma $\psi_1(x)=Ae^{ikx}+Be^{-ikx}$, donde $A$ y $B$ son constantes complejas.
II. En la región $0\le x\le a$ tenemos $\psi_2(x)=Ce^{i\kappa x}+De^{-i\kappa x}$, con $\kappa=\sqrt{2m(V_0-E)}/\hbar$ y $C$ y $D$ constantes complejas.
III. El coeficiente de transmisión $T$ de la partícula a través de la barrera de potencial es $T=|F/A|^2$.

Sobre estas afirmaciones:

- [x] solo I y III son correctas.
- [ ] solo I y II son correctas.
- [ ] solo II y III son correctas.
- [ ] ninguna es correcta.
- [ ] todas son correctas.

# pistas
1. En cada región el potencial es constante. Mira el signo de $E-V$: decide si $\psi$ oscila o si crece y decae.
2. Dentro de la barrera, $\psi''=\kappa^2\psi$, con $\kappa$ real.
3. La transmisión compara la onda que sale con la que llega. ¿Qué amplitud tiene la onda que llega?

# errores

1. La II es falsa: dentro de la barrera $E<V_0$ y las exponenciales son reales, $e^{\pm\kappa x}$. Además, falta la III.
2. La II es falsa: las exponenciales $e^{\pm i\kappa x}$ oscilan, y eso ocurre cuando $E>V_0$. Además, falta la I.
3. La I tiene la onda incidente y la reflejada, y la III compara la transmitida con la incidente. Las dos son correctas.
4. La II es falsa. Dentro de la barrera $E<V_0$ y las exponenciales son reales, $e^{\pm\kappa x}$, sin la $i$.

# solución
**I es verdadera.** Donde $V=0$ queda $\psi''=-k^2\psi$. La solución general es una onda que avanza, de amplitud $A$, más una reflejada, de amplitud $B$.

**II es falsa.** Dentro de la barrera $E<V_0$, y la ecuación es $\psi''=\kappa^2\psi$ con $\kappa$ real. Las soluciones son exponenciales reales:

$$\psi_2(x)=Ce^{\kappa x}+De^{-\kappa x}$$

**III es verdadera.** La onda que llega tiene amplitud $A$, la que sale tiene amplitud $F$, y $k$ es igual a los dos lados. Entonces $T=|F/A|^2$.

**Comprobación.** La probabilidad se conserva: $|A|^2=|B|^2+|F|^2$. Al dividir entre $|A|^2$ sale $R+T=1$, con $R=|B/A|^2$ y $T=|F/A|^2$.

**Error común.** Las exponenciales $e^{\pm i\kappa x}$ oscilan, y eso ocurre cuando $E>V_0$. Con ellas $\psi''=-\kappa^2\psi$, con el signo contrario.

**Un detalle del enunciado.** La prueba imprime $x>0$ en la tercera línea del potencial. Debe ser $x>a$, como dice el texto que sigue, y aquí está corregido.
