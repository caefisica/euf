---
title: Hielo para enfriar un té hasta 60 °C
topics: [procesos]
paper: true
---
# pt
Uma xícara contém $250\un{ml}$ de chá à temperatura de $100\un{°C}$. Desprezando a capacidade térmica da xícara e considerando o chá como sendo basicamente água, qual é, em melhor aproximação, a massa de gelo (calor específico $c_g=0{,}5\un{cal/g°C}$ e calor latente de fusão $L_g=80\un{cal/g}$), inicialmente à temperatura de $-15\un{°C}$, que você deve adicionar ao seu chá para que ele possa ser sorvido a uma temperatura de $60\un{°C}$?

- [x] $68\un{g}$
- [ ] $37\un{g}$
- [ ] $55\un{g}$
- [ ] $49\un{g}$
- [ ] $29\un{g}$

# es
Una taza contiene $250\un{ml}$ de té a una temperatura de $100\un{°C}$. Desprecia la capacidad térmica de la taza y considera que el té es básicamente agua. ¿Cuál es, en la mejor aproximación, la masa de hielo (calor específico $c_g=0{,}5\un{cal/g°C}$ y calor latente de fusión $L_g=80\un{cal/g}$), inicialmente a $-15\un{°C}$, que debes agregar a tu té para poder tomarlo a una temperatura de $60\un{°C}$?

# pistas
1. El calor que pierde el té es el que gana el hielo.
2. El hielo gana calor en tres etapas. ¿Qué le pasa después de fundirse?
3. Calcula cuántas calorías absorbe cada gramo de hielo, desde $-15\un{°C}$ hasta la temperatura final.

# errores

1. Es poco hielo: el té quedaría a unos $76\un{°C}$.
2. Es poco hielo: el té quedaría a unos $66\un{°C}$.
3. Es poco hielo: el té quedaría a unos $69\un{°C}$.
4. Es poco hielo: el té quedaría a unos $81\un{°C}$.

# solución
El té y el hielo solo intercambian calor entre ellos, así que el calor que pierde el té es el que gana el hielo. Al final todo está a $60\un{°C}$.

**Calor que pierde el té.** Un mililitro de agua tiene una masa de $1\un g$, así que es una masa $M=250\un g$ de agua, con $c=1\un{cal/g°C}$, que baja de $100$ a $60\un{°C}$:

$$Q=Mc\,\Delta T=(250)(1)(100-60)\un{cal}=10\,000\un{cal}$$

**Calor que gana cada gramo de hielo.** El hielo llega a $60\un{°C}$ en tres etapas:

- Como hielo, sube de $-15$ a $0\un{°C}$, con calor específico $0{,}5\un{cal/g°C}$: $0{,}5\times15=7{,}5\un{cal}$.
- Se funde a $0\un{°C}$, con calor latente $80\un{cal/g}$: $80\un{cal}$.
- Ya como agua, sube de $0$ a $60\un{°C}$, con calor específico $1\un{cal/g°C}$: $60\un{cal}$.

En total, $7{,}5+80+60=147{,}5\un{cal}$ por gramo.

**Balance.** Una masa $m$ de hielo absorbe $m$ veces esa cantidad:

$$m\,(147{,}5\un{cal/g})=10\,000\un{cal}$$

$$m=\frac{10\,000\un{cal}}{147{,}5\un{cal/g}}\approx68\un g$$

**Comprobación.** $68\un g$ de hielo absorben $68\times147{,}5\approx10\,000\un{cal}$, lo mismo que pierde el té.

**Error común.** Olvidar la tercera etapa. El agua del hielo fundido está a $0\un{°C}$ y también debe llegar a $60\un{°C}$. Esa etapa aporta más del 40 % del calor.
