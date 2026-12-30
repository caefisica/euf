---
title: Hielo que se derrite en agua
topics: [procesos]
paper: true
---
# pt
Mistura-se uma massa $M$ de água à temperatura $T$ com uma massa $m$ de gelo a $0\,^\circ$C em um calorímetro ideal. Sabe-se que a água transfere calor suficiente para derreter o gelo de forma que, ao final, se tenha água a uma temperatura final $T_f$. Se $L_f$ é o calor latente de fusão do gelo e $c_v$ o calor específico da água, podemos dizer que $T_f$ é dado por:

- [x] $\dfrac{Mc_vT-mL_f}{(M+m)c_v}$
- [ ] $\dfrac{Mc_vT}{(M+m)c_v}$
- [ ] $\dfrac{mL_f}{(M+m)c_v}$
- [ ] $\dfrac T2$
- [ ] $\dfrac{Mc_vT+mL_f}{mc_v}$

# es
Se mezcla una masa $M$ de agua a temperatura $T$ con una masa $m$ de hielo a $0\,^\circ$C en un calorímetro ideal. Se sabe que el agua transfiere calor suficiente para derretir el hielo, de modo que al final se tiene agua a una temperatura final $T_f$. Si $L_f$ es el calor latente de fusión del hielo y $c_v$ el calor específico del agua, podemos decir que $T_f$ está dada por:

# pistas
1. El calorímetro es ideal: el calor que cede el agua es igual al que recibe el hielo.
2. El hielo recibe calor en dos etapas: primero se derrite a $0\,^\circ$C y después el agua que formó se calienta hasta $T_f$.

# errores

1. Olvida el calor latente. Es la mezcla de agua con agua a $0\,^\circ$C, sin contar lo que cuesta derretir el hielo.
2. No depende de $T$, y aumenta con el calor latente. Derretir el hielo debe bajar la temperatura final.
3. Solo sería así con masas iguales y sin calor latente. No depende de $M$, de $m$ ni de $L_f$.
4. Suma el calor latente en lugar de restarlo, y divide solo entre $m$. Con poco hielo daría una temperatura mucho mayor que $T$.

# solución
El calorímetro es ideal: no deja entrar ni salir calor. Todo el calor que cede el agua lo recibe el hielo. Las temperaturas se miden en grados Celsius, así que el hielo está a $0$.

**Calor que cede el agua.** Se enfría de $T$ a $T_f$, y el calor es masa por calor específico por cambio de temperatura:

$$Q_{\text{cede}}=Mc_v(T-T_f)$$

**Calor que recibe el hielo.** Lo recibe en dos etapas. Primero se derrite sin cambiar de temperatura:

$$Q_1=mL_f$$

Después, el agua que resulta, de masa $m$, se calienta de $0$ a $T_f$:

$$Q_2=mc_v(T_f-0)=mc_vT_f$$

**Balance.** Se iguala $Q_{\text{cede}}=Q_1+Q_2$:

$$Mc_v(T-T_f)=mL_f+mc_vT_f$$

Se abre el paréntesis y se juntan los términos con $T_f$ a la derecha:

$$Mc_vT-mL_f=Mc_vT_f+mc_vT_f$$

$$Mc_vT-mL_f=(M+m)c_vT_f$$

Se divide entre $(M+m)c_v$:

$$T_f=\frac{Mc_vT-mL_f}{(M+m)c_v}$$

**Comprobación.** Con $m=0$ queda $T_f=T$. Además, $T_f>0$ exige $Mc_vT>mL_f$, que es la condición para que el agua alcance a derretir todo el hielo.

**Error común.** Olvidar el calor latente. Queda $MT/(M+m)$, que es mezclar agua con agua a $0\,^\circ$C. Derretir el hielo también cuesta energía y baja más la temperatura final.

**Un detalle del enunciado.** La fórmula vale con $T$ y $T_f$ en grados Celsius, porque el $0$ del hielo entra como valor numérico.
