---
title: Energía de un nucleón encerrado en el núcleo
topics: [nuclear]
paper: true
---
# pt
Prótons e nêutrons encontram-se confinados em um núcleo atômico cuja dimensão é aproximadamente $10^{-15}\un m$.

Uma boa estimativa para suas energias cinéticas é:

- [x] $20\un{MeV}$.
- [ ] $30\un{GeV}$.
- [ ] $1{,}0\un{MeV}$.
- [ ] $50\un{keV}$.
- [ ] $10\un{eV}$.

# es
Los protones y los neutrones están confinados en un núcleo atómico cuya dimensión es de aproximadamente $10^{-15}\un m$.

Una buena estimación de sus energías cinéticas es:

# pistas
1. Una partícula encerrada en una región pequeña no puede tener momento cero. ¿Qué principio lo dice?
2. Estima el momento con $p\sim\hbar/d$, donde $d$ es el tamaño del núcleo.
3. Conviene calcular $pc$ con $\hbar c\approx197\un{MeV\cdot fm}$ y comparar con $mc^2\approx940\un{MeV}$.

# errores

1. Es más de mil veces mayor. Exigiría $pc\approx30\un{GeV}$, y el confinamiento en $10^{-15}\un m$ da unos $200\un{MeV}$.
2. Con esa energía $pc$ es de unos $43\un{MeV}$. Corresponde a una región de casi $5\times10^{-15}\un m$, mayor que el núcleo del enunciado.
3. Con esa energía $pc$ es de unos $10\un{MeV}$. Corresponde a una región de $2\times10^{-14}\un m$, veinte veces mayor que el núcleo.
4. Es la escala de los electrones en un átomo. Un nucleón está confinado en una región unas $10^5$ veces menor.

# solución
Un nucleón encerrado en una región de tamaño $d$ tiene una posición conocida con incertidumbre $\Delta x\sim d$. El principio de incertidumbre le exige un momento mínimo, y con él, una energía cinética.

**El momento.** Para un orden de magnitud basta $\Delta x\,\Delta p\sim\hbar$. El momento medio es cero, porque el nucleón no sale del núcleo, así que su valor típico es la incertidumbre:

$$p\sim\Delta p\sim\frac{\hbar}{d}$$

Se multiplica por $c$ para usar $\hbar c\approx197\un{MeV\cdot fm}$, con $d=10^{-15}\un m=1\un{fm}$:

$$pc\sim\frac{\hbar c}{d}\approx\frac{197\un{MeV\cdot fm}}{1\un{fm}}\approx200\un{MeV}$$

**Fórmula para la energía.** La energía de reposo de un nucleón es $mc^2\approx940\un{MeV}$, varias veces mayor que $pc$. El movimiento no es relativista, y vale $K=p^2/2m$:

$$K=\frac{p^2}{2m}=\frac{(pc)^2}{2mc^2}$$

**El número.**

$$K\approx\frac{(200\un{MeV})^2}{2(940\un{MeV})}=\frac{40000}{1880}\un{MeV}$$

$$K\approx21\un{MeV}$$

La opción más cercana es $20\un{MeV}$.

**Comprobación.** La energía cinética media de los nucleones en un núcleo pesado, según el modelo del gas de Fermi, es de unos $20\un{MeV}$. También es del orden de las energías de enlace nucleares, de varios MeV por nucleón.

**Error común.** Tomar $pc$ como si fuera la energía cinética. Eso solo vale para una partícula muy relativista, y aquí $pc$ es menor que $mc^2$.

**Un detalle del enunciado.** Es una estimación, y el factor depende de cómo se escriba la incertidumbre. Con $\Delta x\,\Delta p=\hbar/2$ el momento baja a la mitad y la energía a la cuarta parte, unos $5\un{MeV}$. Entre las opciones, separadas por factores grandes, $20\un{MeV}$ sigue siendo la más cercana en factor: $5$ está a un factor $4$ de $20$ y a un factor $5$ de $1$.
