---
title: Potencial de frenado con luz verde y luz violeta
topics: [cuantos]
paper: false
---
# pt
Em um experimento de efeito fotoelétrico, uma superfície metálica é iluminada com luz verde ($\lambda_1=500\un{nm}$). Os elétrons ejetados são freados totalmente quando um potencial de $0{,}48\un{V}$ é aplicado. Ao fazermos incidir luz violeta ($\lambda_2=400\un{nm}$), o potencial necessário para frear totalmente os elétrons é:

- [x] $1{,}1\un{V}$
- [ ] $2{,}0\un{V}$
- [ ] $3{,}1\un{V}$
- [ ] $0{,}48\un{V}$
- [ ] $0{,}62\un{V}$

# es
En un experimento de efecto fotoeléctrico, una superficie metálica se ilumina con luz verde ($\lambda_1=500\un{nm}$). Los electrones expulsados se frenan por completo cuando se aplica un potencial de $0{,}48\un{V}$. Al hacer incidir luz violeta ($\lambda_2=400\un{nm}$), el potencial necesario para frenar por completo los electrones es:

# pistas
1. El metal es el mismo en los dos casos. ¿Qué cantidad no cambia?
2. La energía del fotón se reparte así: $\dfrac{hc}{\lambda}=W+eV_0$.
3. Usa $hc\approx1240\un{eV\,nm}$. La luz verde te da $W$.

# errores

1. Es la función trabajo del metal, $2{,}00\un{eV}$, no la energía que le queda al electrón.
2. Es la energía del fotón violeta, $3{,}10\un{eV}$, sin restar la función trabajo.
3. Es el potencial de la luz verde. Con luz violeta, cada fotón trae más energía, y el potencial tiene que subir.
4. Es solo lo que aumenta la energía del fotón, $3{,}10-2{,}48=0{,}62\un{eV}$. Falta sumar los $0{,}48\un{eV}$ que ya tenía el electrón.

# solución
En el efecto fotoeléctrico, cada electrón absorbe un fotón de energía $hc/\lambda$. Gasta al menos la función trabajo $W$ en salir del metal y le queda, como máximo, el resto. El potencial de frenado $V$ es el que quita justo esa energía máxima:

$$eV=\frac{hc}\lambda-W$$

$W$ depende solo del metal, así que es la misma con las dos luces. La primera medida la da, y con ella se halla el segundo potencial.

**Función trabajo.** Con $hc=1240\un{eV\,nm}$, los fotones verdes tienen $1240/500=2{,}48\un{eV}$. Despejamos $W$:

$$W=\frac{hc}{\lambda_1}-eV_1=2{,}48\un{eV}-0{,}48\un{eV}=2{,}00\un{eV}$$

**Luz violeta.** Sus fotones tienen $1240/400=3{,}10\un{eV}$, así que

$$eV_2=\frac{hc}{\lambda_2}-W=3{,}10\un{eV}-2{,}00\un{eV}=1{,}10\un{eV}$$

El potencial de frenado es $V_2\approx1{,}1\un{V}$.

**Comprobación.** La luz violeta tiene fotones más energéticos que la verde, y el potencial aumenta.

**Error común.** Responder con la energía del fotón, $3{,}1$, o con la función trabajo, $2{,}0$, en lugar de la diferencia.
