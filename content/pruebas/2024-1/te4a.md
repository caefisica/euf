---
title: Entropía al mezclar dos porciones del mismo líquido
topics: [entropia]
paper: false
---
# pt
Considere duas porções do mesmo líquido com a mesma massa $m$, mas com temperaturas diferentes $T$ e $2T$. As duas porções são misturadas e a mistura é mantida termicamente isolada. O calor específico do líquido é constante e dado por $c$. O sistema atinge o equilíbrio. A variação de entropia neste processo é dada por:

- [x] $\Delta S=mc\ln\left(\dfrac{9}{8}\right)$
- [ ] $\Delta S=0$
- [ ] $\Delta S=mc\ln\left(\dfrac{4}{3}\right)$
- [ ] $\Delta S=mc\ln\left(\dfrac{5}{4}\right)$
- [ ] $\Delta S=mc\ln2$

# es
Considera dos porciones del mismo líquido con la misma masa $m$, pero con temperaturas diferentes, $T$ y $2T$. Las dos porciones se mezclan y la mezcla se mantiene térmicamente aislada. El calor específico del líquido es constante e igual a $c$. El sistema alcanza el equilibrio. La variación de entropía en este proceso es:

# pistas
1. Primero halla la temperatura final con un balance de energía.
2. Para cada porción, $\dd S=\dfrac{mc\,\dd T'}{T'}$. Integra desde su temperatura inicial hasta la final.
3. Una porción gana entropía y la otra pierde. Suma los dos logaritmos.

# errores

1. Que el sistema esté aislado no basta: la entropía solo se conserva si el proceso es reversible. Mezclar un líquido frío con uno caliente no lo es.
2. Es el resultado si las temperaturas iniciales son $T$ y $3T$.
3. Exige una temperatura final de $1{,}58\,T$. Con masas iguales es la media, $1{,}5\,T$.
4. Exige que toda la mezcla termine a $2T$, la temperatura de la porción caliente. Con masas iguales termina a $1{,}5\,T$.

# solución
Primero se halla la temperatura final con la conservación de la energía. Después se suma el cambio de entropía de cada porción.

**Temperatura final.** La mezcla está aislada: el calor que gana la porción fría es el que pierde la caliente.

$$mc\,(T_f-T)=mc\,(2T-T_f)$$

El factor $mc$ se cancela y queda $2T_f=3T$:

$$T_f=\frac32T$$

**Entropía de una porción.** La mezcla es irreversible, pero la entropía es función de estado. Se calcula con un calentamiento reversible entre las mismas temperaturas, en el que $\delta Q=mc\dd T'$:

$$\Delta S_i=\int_{T_i}^{T_f}\frac{mc\dd T'}{T'}=mc\ln\frac{T_f}{T_i}$$

**Suma.** La porción fría parte de $T$ y la caliente de $2T$. La suma de logaritmos es el logaritmo del producto:

$$\Delta S=mc\ln\frac{T_f}{T}+mc\ln\frac{T_f}{2T}=mc\ln\frac{T_f^2}{2T^2}$$

**Reemplazo.** Con $T_f^2=\frac94T^2$, la temperatura $T$ se cancela:

$$\Delta S=mc\ln\left(\frac{9/4}{2}\right)=mc\ln\left(\frac98\right)$$

**Comprobación.** $\Delta S>0$, como exige la segunda ley en un sistema aislado con un proceso irreversible. Si las dos temperaturas iniciales fueran iguales, quedaría $\ln1=0$.

**Error común.** Decir que $\Delta S=0$ porque el sistema está aislado. Eso solo vale si el proceso es reversible, y mezclar agua fría y caliente no lo es.
