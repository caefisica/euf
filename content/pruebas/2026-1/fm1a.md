---
title: Tiempo para enfriarse a la mitad por radiación
topics: [cuantos]
paper: true
---
# pt
Um objeto (que pode ser considerado um corpo negro perfeito) de área superficial total $A$ e capacidade térmica $C$ constantes encontra-se isolado no vácuo, inicialmente a uma temperatura absoluta $T$. Sendo $\sigma$ a constante de Stefan-Boltzmann e considerando que o ambiente circundante é o vácuo, à temperatura correspondente ao zero absoluto ($0\un{K}$), qual é o intervalo de tempo $\Delta t$ necessário para que a temperatura do objeto caia para a metade do seu valor inicial?

- [x] $\dfrac{7C}{3\sigma AT^3}$
- [ ] $\dfrac{CT}{2\sigma A}$
- [ ] $\dfrac{C}{\sigma AT^4}$
- [ ] $\dfrac{C}{8\sigma AT^3}$
- [ ] $\dfrac{2C}{5\sigma AT^4}$

# es
Un objeto (que se puede considerar un cuerpo negro perfecto) de área superficial total $A$ y capacidad térmica $C$ constantes está aislado en el vacío, al inicio a una temperatura absoluta $T$. Si $\sigma$ es la constante de Stefan-Boltzmann y el ambiente que lo rodea es el vacío, a la temperatura del cero absoluto ($0\un{K}$), ¿cuál es el intervalo de tiempo $\Delta t$ necesario para que la temperatura del objeto baje a la mitad de su valor inicial?

# pistas
1. El objeto solo pierde energía por radiación, y no recibe nada del ambiente. ¿Qué potencia emite un cuerpo negro?
2. La potencia cambia mientras el objeto se enfría. Llama $\theta$ a la temperatura en el instante $t$ y plantea $C\,\dd\theta=-\sigma A\theta^4\,\dd t$.
3. Separa variables e integra $\theta^{-4}$ desde $T$ hasta la temperatura final.

# solución
Sea $\theta(t)$ la temperatura en cada instante. La energía que emite el objeto sale de su energía interna:

$$C\,\frac{\dd\theta}{\dd t}=-\sigma A\,\theta^4$$

Separamos variables e integramos desde $T$ hasta $\frac12T$:

$$\sigma A\,\Delta t=C\int_{\frac12T}^{T}\frac{\dd\theta}{\theta^4}=\frac C3\left[\frac{1}{(\frac12T)^3}-\frac1{T^3}\right]$$

$$\Delta t=\frac{C}{3\sigma AT^3}\left(8-1\right)=\frac{7C}{3\sigma AT^3}$$

**Comprobación.** Si el objeto emitiera siempre la potencia inicial $\sigma AT^4$, tardaría $\dfrac{C(T/2)}{\sigma AT^4}=\dfrac{C}{2\sigma AT^3}$. El tiempo real es mayor, porque la emisión baja al enfriarse.

**Atajo.** $C\,T$ es una energía y $\sigma AT^4$ una potencia. El tiempo tiene que ser un número por $C/(\sigma AT^3)$, y eso ya descarta tres alternativas.
