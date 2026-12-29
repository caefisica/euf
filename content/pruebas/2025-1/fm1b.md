---
title: Energía de reposo de los fragmentos
topics: [relatividad]
paper: true
---
# pt
Uma bomba de energia de repouso $E_0$ explode e se fragmenta em quatro partes iguais. Os momentos dos fragmentos ejetados são, em módulo, todos iguais a $p$. Depois de algum tempo os fragmentos perdem energia cinética e param. Qual é a energia de repouso total dos fragmentos? Suponha que a explosão seja totalmente devida à conversão de energia de repouso em energia cinética.

- [x] $\sqrt{E_0^2-(4pc)^2}$
- [ ] $\sqrt{E_0^2+16p^2c^2}$
- [ ] $4\sqrt{p^2c^2+E_0^2}$
- [ ] $4(\gamma-1)E_0$, onde $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$ e $\gamma E_0v=pc^2$
- [ ] $4\gamma E_0$, onde $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$ e $\gamma E_0v=pc^2$

# es
Una bomba de energía de reposo $E_0$ explota y se fragmenta en cuatro partes iguales. Los momentos de los fragmentos expulsados son, en módulo, todos iguales a $p$. Después de algún tiempo los fragmentos pierden energía cinética y se detienen. ¿Cuál es la energía de reposo total de los fragmentos? Supón que la explosión se debe por completo a la conversión de energía de reposo en energía cinética.

- [x] $\sqrt{E_0^2-(4pc)^2}$
- [ ] $\sqrt{E_0^2+16p^2c^2}$
- [ ] $4\sqrt{p^2c^2+E_0^2}$
- [ ] $4(\gamma-1)E_0$, donde $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$ y $\gamma E_0v=pc^2$
- [ ] $4\gamma E_0$, donde $\gamma=\dfrac{1}{\sqrt{1-v^2/c^2}}$ y $\gamma E_0v=pc^2$

# pistas
1. La energía total se conserva en la explosión. La energía de reposo no.
2. Los fragmentos son iguales y tienen el mismo $p$, así que cada uno se lleva $E_0/4$.
3. Para cada fragmento, $E^2=(pc)^2+(mc^2)^2$.

# errores

1. Tiene el signo cambiado. La energía de reposo final sería mayor que $E_0$, y no quedaría energía para mover los fragmentos.
2. Le da a cada fragmento la energía de reposo $E_0$ de la bomba entera. El total sería más de $4E_0$.
3. Es la energía cinética de cuatro fragmentos, no la de reposo. Además, le da a cada uno la energía de reposo $E_0$ de la bomba entera.
4. Es la energía total de cuatro fragmentos, no la de reposo. Además, le da a cada uno la energía de reposo $E_0$, así que el total pasaría de $4E_0$.

# solución
Los fragmentos tienen la misma masa $m$ y el mismo momento $p$, así que tienen la misma energía. Por conservación de la energía, justo después de la explosión cada uno tiene

$$E=\frac{E_0}{4}$$

**Un fragmento.** La energía, el momento y la masa de una partícula relativista cumplen

$$E^2=(pc)^2+(mc^2)^2$$

Reemplazamos $E=E_0/4$ y despejamos la energía de reposo:

$$(mc^2)^2=\frac{E_0^2}{16}-(pc)^2$$

$$mc^2=\sqrt{\frac{E_0^2}{16}-(pc)^2}$$

**Los cuatro fragmentos.** Cuando se detienen, solo queda su energía de reposo, $4\,mc^2$. El 4 entra en la raíz como 16:

$$4\,mc^2=\sqrt{16\left(\frac{E_0^2}{16}-p^2c^2\right)}$$

$$4\,mc^2=\sqrt{E_0^2-(4pc)^2}$$

**Comprobación.** El resultado es menor que $E_0$: la diferencia es la energía cinética que se liberó. Si $p=0$, no hay explosión y queda $E_0$.

**Error común.** Con un signo más la energía de reposo crecería, y no quedaría energía para mover los fragmentos.
