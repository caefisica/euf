---
title: Entropía al mezclar tres porciones de líquido
topics: [entropia]
paper: true
---
# pt
Considere três porções diferentes de um mesmo líquido, as três com a mesma massa $m$ mas com temperaturas diferentes: $T$, $2T$ e $3T$. As três porções são misturadas e a mistura é mantida termicamente isolada. O calor específico do líquido é constante e dado por $c_v$. O sistema atinge o equilíbrio. A variação de entropia neste processo é dada por:

- [x] $mc_v\ln\dfrac43$
- [ ] $mc_v\ln2$
- [ ] $mc_v\ln\dfrac32$
- [ ] $mc_v$
- [ ] $mc_v\ln\dfrac23$

# es
Considera tres porciones distintas de un mismo líquido, las tres con la misma masa $m$ pero con temperaturas diferentes: $T$, $2T$ y $3T$. Se mezclan las tres porciones y la mezcla se mantiene aislada térmicamente. El calor específico del líquido es constante e igual a $c_v$. El sistema alcanza el equilibrio. La variación de entropía en este proceso es:

# pistas
1. Halla primero la temperatura final con la conservación de la energía.
2. Para cada porción, $\Delta S=\displaystyle\int\frac{mc_v\,\dd T}{T}=mc_v\ln\frac{T_f}{T_i}$.
3. Suma las tres variaciones y junta los logaritmos.

# errores

1. Solo cuenta la porción fría. La caliente pierde entropía, $mc_v\ln\frac23$, y también hay que sumarla.
2. Solo cuenta la porción caliente, y con el signo cambiado. Al enfriarse de $3T$ a $2T$ pierde entropía.
3. Divide el calor que recibe la porción fría, $mc_vT$, entre su temperatura inicial. La temperatura cambia durante el proceso, y por eso aparece un logaritmo.
4. Solo cuenta la porción caliente. Es negativa, y en un sistema aislado la entropía no puede disminuir.

# solución
Primero se halla la temperatura final. Después se suma el cambio de entropía de cada porción.

**Temperatura final.** La mezcla está aislada, así que los calores que recibe cada porción suman cero:

$$mc_v(T_f-T)+mc_v(T_f-2T)\allowbreak+mc_v(T_f-3T)=0$$

Se divide entre $mc_v$:

$$3T_f-6T=0\quad\Rightarrow\quad T_f=2T$$

**Entropía de una porción.** La entropía solo depende del estado inicial y del final, así que se calcula con un calentamiento reversible entre los dos, con $\dd Q=mc_v\,\dd T'$:

$$\Delta S_i=\int_{T_i}^{T_f}\frac{mc_v\,\dd T'}{T'}=mc_v\ln\frac{T_f}{T_i}$$

**Las tres porciones.** Con $T_f=2T$:

$$\Delta S_1=mc_v\ln\frac{2T}{T}=mc_v\ln2$$

$$\Delta S_2=mc_v\ln\frac{2T}{2T}=0$$

$$\Delta S_3=mc_v\ln\frac{2T}{3T}=mc_v\ln\frac23$$

**Suma.** La suma de logaritmos es el logaritmo del producto:

$$\Delta S=mc_v\left(\ln2+\ln\frac23\right)=mc_v\ln\frac43$$

Las porciones son del mismo líquido, así que mezclarlas no agrega otra entropía.

**Comprobación.** $\ln\frac43\approx0{,}29>0$. La entropía de un sistema aislado aumenta en un proceso irreversible, como este. Eso descarta $\ln\frac23$, que es negativo.

**Error común.** Contar solo la porción fría da $mc_v\ln2$. La porción caliente pierde entropía, $mc_v\ln\frac23$, y también hay que sumarla.
