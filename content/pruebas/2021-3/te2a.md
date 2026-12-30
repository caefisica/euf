---
title: Pistón conductor que se libera
topics: [procesos]
paper: false
---
# pt
Um cilindro termicamente isolado é fechado em ambos os lados e contém um pistão que o divide em duas partes. O pistão pode se mover sem atrito e é um bom condutor de calor. Inicialmente o pistão é preso no centro do cilindro dividindo-o em duas partes de igual volume $V_0$. Ambas as metades contêm um gás ideal à temperatura $T_0$, mas com uma pressão $p_0$ de um dos lados e $2p_0$ do outro. O pistão é então liberado e o sistema atinge um novo estado de equilíbrio. As novas temperaturas $T_1$ e $T_2$ e as novas pressões $p_1$ e $p_2$ dos dois lados do pistão, respectivamente, são:

- [x] $T_1=T_2=T_0$ e $p_1=p_2=3p_0/2$
- [ ] $T_1=T_2=T_0/2$ e $p_1=p_2=5p_0/2$
- [ ] $T_1=T_2=T_0$ e $p_1=p_2=5p_0/2$
- [ ] $T_1=T_2=T_0$ e $p_1=p_2=p_0$
- [ ] $T_1=T_0$, $T_2=3T_0/2$ e $p_1=p_2=2p_0/3$

# es
Un cilindro aislado térmicamente está cerrado por ambos lados y contiene un pistón que lo divide en dos partes. El pistón puede moverse sin fricción y es un buen conductor del calor. Al inicio el pistón está sujeto en el centro del cilindro, que queda dividido en dos partes de igual volumen $V_0$. Las dos mitades contienen un gas ideal a temperatura $T_0$, pero con presión $p_0$ en un lado y $2p_0$ en el otro. Luego se libera el pistón y el sistema alcanza un nuevo estado de equilibrio. Las nuevas temperaturas $T_1$ y $T_2$ y las nuevas presiones $p_1$ y $p_2$ de los dos lados del pistón son, respectivamente:

- [x] $T_1=T_2=T_0$ y $p_1=p_2=3p_0/2$
- [ ] $T_1=T_2=T_0/2$ y $p_1=p_2=5p_0/2$
- [ ] $T_1=T_2=T_0$ y $p_1=p_2=5p_0/2$
- [ ] $T_1=T_2=T_0$ y $p_1=p_2=p_0$
- [ ] $T_1=T_0$, $T_2=3T_0/2$ y $p_1=p_2=2p_0/3$

# pistas
1. El cilindro está aislado y es rígido. ¿Cambia la energía interna total del gas?
2. En el equilibrio, el pistón móvil iguala las presiones y, por ser conductor, también las temperaturas.
3. El número total de moles y el volumen total $2V_0$ no cambian. Usa la ecuación de estado con el gas completo.

# errores

1. El cilindro está aislado y su volumen total no cambia, así que la energía se conserva y $T$ sigue en $T_0$. Además, $5p_0/2$ supera la mayor presión inicial.
2. La temperatura es correcta, pero $5p_0/2$ supera la mayor presión inicial, $2p_0$. La presión final debe quedar entre $p_0$ y $2p_0$.
3. La temperatura es correcta, pero la presión final debe quedar entre $p_0$ y $2p_0$. El lado de menor presión se comprime.
4. El pistón conduce el calor, así que las dos temperaturas deben ser iguales. Además, $2p_0/3$ es menor que las dos presiones iniciales.

# solución
La energía del conjunto da la temperatura final, y la ecuación de estado da la presión.

**Energía.** El cilindro está aislado, así que no entra calor, $Q=0$. Sus paredes son rígidas, y el gas completo no hace trabajo hacia afuera, $W=0$. Por la primera ley, la energía interna total no cambia:

$$\Delta U_1+\Delta U_2=0$$

**Temperatura.** La energía interna de un gas ideal depende solo de la temperatura: $\Delta U=nC_V\Delta T$. El pistón conduce calor, así que en el equilibrio los dos lados tienen la misma temperatura $T$. Los dos empezaron a $T_0$:

$$n_1C_V(T-T_0)+n_2C_V(T-T_0)=0$$

$$(n_1+n_2)C_V(T-T_0)=0$$

La única solución es $T=T_0$:

$$T_1=T_2=T_0$$

**Moles de cada lado.** De $pV=nRT$ en el estado inicial,

$$n_1=\frac{p_0V_0}{RT_0},\qquad n_2=\frac{2p_0V_0}{RT_0}$$

En total hay $n_1+n_2=3p_0V_0/RT_0$. El gas no atraviesa el pistón ni sale del cilindro, y ese número no cambia.

**Presión.** El pistón se mueve sin fricción hasta que las dos presiones se igualan en un valor $p$. Los volúmenes finales suman $2V_0$. Se suman las ecuaciones de estado de los dos lados:

$$p(V_1+V_2)=(n_1+n_2)RT_0$$

$$p\,(2V_0)=3p_0V_0$$

$$p_1=p_2=\frac{3p_0}{2}$$

**Comprobación.** A temperatura constante, $V=nRT_0/p$. Los volúmenes finales son $p_0V_0/p=2V_0/3$ y $2p_0V_0/p=4V_0/3$. Suman $2V_0$, como debe ser.

**Error común.** Pensar que el lado que se expande se enfría y termina más frío. Hace trabajo sobre el otro, pero el pistón conduce y las temperaturas vuelven a igualarse.
