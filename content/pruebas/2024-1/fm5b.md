---
title: Potencial de frenado con luz verde y luz naranja
topics: [cuantos]
paper: false
---
# pt
Em um experimento de efeito fotoelétrico, uma superfície metálica é iluminada com luz verde ($\lambda_1=500\un{nm}$). Os elétrons ejetados são freados totalmente quando um potencial de $0{,}48\un{V}$ é aplicado. Ao fazermos incidir luz laranja ($\lambda_2=600\un{nm}$), o potencial necessário para frear totalmente os elétrons é, com um algarismo significativo:

- [x] $0{,}07\un{V}$
- [ ] $2\un{V}$
- [ ] $3\un{V}$
- [ ] $0{,}4\un{V}$
- [ ] $0{,}2\un{V}$

# es
En un experimento de efecto fotoeléctrico, una superficie metálica se ilumina con luz verde ($\lambda_1=500\un{nm}$). Los electrones expulsados se frenan por completo cuando se aplica un potencial de $0{,}48\un{V}$. Al hacer incidir luz naranja ($\lambda_2=600\un{nm}$), el potencial necesario para frenar por completo los electrones es, con una cifra significativa:

# pistas
1. El metal es el mismo en los dos casos. ¿Qué cantidad no cambia?
2. La energía del fotón se reparte así: $\dfrac{hc}{\lambda}=W+eV_0$.
3. Usa $hc\approx1240\un{eV\,nm}$. La luz verde te da $W$.

# errores

1. Es la función trabajo del metal, $2{,}00\un{eV}$, no la energía que le queda al electrón.
2. Supera la energía del propio fotón naranja, que es de $2{,}07\un{eV}$.
3. Supone que el potencial es proporcional a $1/\lambda$: $0{,}48\cdot500/600=0{,}4$. Lo que es proporcional a $1/\lambda$ es la energía del fotón, antes de restar la función trabajo.
4. El fotón naranja trae $0{,}41\un{eV}$ menos que el verde. El potencial baja esos $0{,}41\un{V}$, no $0{,}28\un{V}$.

# solución
En el efecto fotoeléctrico, cada electrón absorbe un fotón de energía $hc/\lambda$. Gasta al menos la función trabajo $W$ en salir del metal y le queda, como máximo, el resto. El potencial de frenado $V$ es el que quita justo esa energía máxima:

$$eV=\frac{hc}\lambda-W$$

$W$ depende solo del metal, así que es la misma con las dos luces. La primera medida la da, y con ella se halla el segundo potencial.

**Función trabajo.** Con $hc=1240\un{eV\,nm}$, los fotones verdes tienen $1240/500=2{,}48\un{eV}$. Despejamos $W$:

$$W=\frac{hc}{\lambda_1}-eV_1=2{,}48\un{eV}-0{,}48\un{eV}=2{,}00\un{eV}$$

**Luz naranja.** Sus fotones tienen $1240/600\approx2{,}07\un{eV}$, así que

$$eV_2=\frac{hc}{\lambda_2}-W\approx2{,}07\un{eV}-2{,}00\un{eV}=0{,}07\un{eV}$$

El potencial de frenado es $V_2\approx0{,}07\un{V}$.

**Comprobación.** La luz naranja tiene fotones menos energéticos que la verde, y el potencial disminuye. Los fotones apenas superan los $2{,}00\un{eV}$ que hacen falta para sacar un electrón.

**Error común.** Suponer que el potencial es proporcional a $1/\lambda$: $0{,}48\cdot500/600=0{,}4\un{V}$. Lo que es proporcional a $1/\lambda$ es la energía del fotón, antes de restar $W$.
