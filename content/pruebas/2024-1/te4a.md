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

# solución
**Temperatura final.** Las masas y los calores específicos son iguales, así que es el promedio:

$$T_f=\frac{T+2T}{2}=\frac32T$$

**Entropía.** Cada porción cambia en $mc\ln(T_f/T_i)$. La suma es

$$\Delta S=mc\ln\frac{T_f}{T}+mc\ln\frac{T_f}{2T}=mc\ln\frac{T_f^2}{2T^2}$$

$$\Delta S=mc\ln\left(\frac{9/4}{2}\right)=mc\ln\left(\frac98\right)$$

**Comprobación.** $\Delta S>0$, como exige la segunda ley en un sistema aislado con un proceso irreversible. Si las dos temperaturas iniciales fueran iguales, quedaría $\ln1=0$.

**Error común.** Decir que $\Delta S=0$ porque el sistema está aislado. Eso solo vale si el proceso es reversible, y mezclar agua fría y caliente no lo es.
