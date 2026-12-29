---
title: Tiempo para enfriarse a dos tercios por radiación
topics: [cuantos]
paper: true
---
# pt
Um objeto (que pode ser considerado um corpo negro perfeito) de área superficial total $A$ e capacidade térmica $C$ constantes encontra-se isolado no vácuo, inicialmente a uma temperatura absoluta $T$. Sendo $\sigma$ a constante de Stefan-Boltzmann e considerando que o ambiente circundante é o vácuo, à temperatura correspondente ao zero absoluto ($0\un{K}$), qual é o intervalo de tempo $\Delta t$ necessário para que a temperatura do objeto caia para $2/3$ do seu valor inicial?

- [x] $\dfrac{19C}{24\sigma AT^3}$
- [ ] $\dfrac{2CT}{3\sigma A}$
- [ ] $\dfrac{C}{\sigma AT^4}$
- [ ] $\dfrac{27C}{8\sigma AT^3}$
- [ ] $\dfrac{3C}{2\sigma AT^4}$

# es
Un objeto (que se puede considerar un cuerpo negro perfecto) de área superficial total $A$ y capacidad térmica $C$ constantes está aislado en el vacío, al inicio a una temperatura absoluta $T$. Si $\sigma$ es la constante de Stefan-Boltzmann y el ambiente que lo rodea es el vacío, a la temperatura del cero absoluto ($0\un{K}$), ¿cuál es el intervalo de tiempo $\Delta t$ necesario para que la temperatura del objeto baje a $2/3$ de su valor inicial?

# pistas
1. El objeto solo pierde energía por radiación, y no recibe nada del ambiente. ¿Qué potencia emite un cuerpo negro?
2. La potencia cambia mientras el objeto se enfría. Llama $\theta$ a la temperatura en el instante $t$ y plantea $C\,\dd\theta=-\sigma A\theta^4\,\dd t$.
3. Separa variables e integra $\theta^{-4}$ desde $T$ hasta la temperatura final.

# errores
1. No tiene unidades de tiempo: olvida el $T^4$ de la potencia. Además, la energía perdida es $CT/3$, no $2CT/3$.
2. No tiene unidades de tiempo: le sobra una temperatura en el denominador. Debe quedar $T^3$.
3. Se queda con $\left(\frac32\right)^3=\frac{27}8$. Falta restar el 1 de la temperatura inicial y dividir entre el 3 de la integral.
4. No tiene unidades de tiempo: le sobra una temperatura en el denominador. Debe quedar $T^3$.

# solución
Sea $\theta(t)$ la temperatura en cada instante. Planteamos la conservación de la energía: lo que el objeto emite sale de su energía interna.

**La ecuación.** Por la ley de Stefan-Boltzmann, un cuerpo negro de área $A$ emite la potencia $\sigma A\theta^4$. El vacío a $0\un{K}$ no le devuelve nada. Al perder esa energía, su temperatura baja según la capacidad térmica $C$:

$$C\,\frac{\dd\theta}{\dd t}=-\sigma A\,\theta^4$$

**Separación de variables.** Dejamos el tiempo a un lado y la temperatura al otro:

$$\sigma A\,\dd t=-C\,\frac{\dd\theta}{\theta^4}$$

Integramos el tiempo de $0$ a $\Delta t$ y la temperatura de $T$ a $\frac23T$. El signo menos se va al invertir los límites:

$$\sigma A\,\Delta t=C\int_{\frac23T}^{T}\frac{\dd\theta}{\theta^4}$$

**La integral.** La primitiva de $\theta^{-4}$ es $-\frac13\theta^{-3}$:

$$\sigma A\,\Delta t=\frac C3\left[\frac{1}{(\frac23T)^3}-\frac1{T^3}\right]$$

Como $1/(\frac23)^3=\frac{27}8$,

$$\Delta t=\frac{C}{3\sigma AT^3}\left(\frac{27}{8}-1\right)=\frac{19C}{24\sigma AT^3}$$

**Comprobación.** Si el objeto emitiera siempre la potencia inicial $\sigma AT^4$, tardaría $\dfrac{C(T/3)}{\sigma AT^4}=\dfrac{C}{3\sigma AT^3}$. El tiempo real es mayor, porque la emisión baja al enfriarse.

**Atajo.** $C\,T$ es una energía y $\sigma AT^4$ una potencia. El tiempo tiene que ser un número por $C/(\sigma AT^3)$, y eso ya descarta tres alternativas.
