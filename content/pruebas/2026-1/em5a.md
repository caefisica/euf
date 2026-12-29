---
title: Corrientes ligadas en un cilindro con magnetización axial
topics: [materiales, magnetostatica]
paper: false
---
# pt
Considere um cilindro que carrega uma magnetização permanente paralela à direção de seu eixo de simetria. Denotando a direção deste eixo por $\hat z$, podemos escrever $\mathbf M=M_0\hat z$. As densidades de correntes ligadas na superfície $(\mathbf K_M)$ e no volume $(\mathbf J_M)$ associadas a essa magnetização são dadas por:

- [x] $\mathbf K_M=M_0\hat\varphi$ na superfície lateral do cilindro e $\mathbf J_M=0$ em todo o volume do cilindro.
- [ ] $\mathbf K_M=-M_0\hat\varphi$ nas tampas inferior e superior do cilindro, e $\mathbf J_M=0$ em todo o volume do cilindro.
- [ ] $\mathbf K_M=0$ em toda a superfície do cilindro e $\mathbf J_M=M_0\hat z$ em todo volume do cilindro.
- [ ] $\mathbf K_M=0$ em toda a superfície do cilindro e $\mathbf J_M=M_0\hat\varphi$ em todo o volume do cilindro.
- [ ] $\mathbf K_M=0$ em toda a superfície do cilindro e $\mathbf J_M=0$ em todo o volume do cilindro.

# es
Considera un cilindro con una magnetización permanente paralela a su eje de simetría. Si llamamos $\hat z$ a la dirección de este eje, podemos escribir $\mathbf M=M_0\hat z$. Las densidades de corriente ligada en la superficie $(\mathbf K_M)$ y en el volumen $(\mathbf J_M)$ asociadas a esta magnetización están dadas por:

- [x] $\mathbf K_M=M_0\hat\varphi$ en la superficie lateral del cilindro y $\mathbf J_M=0$ en todo el volumen del cilindro.
- [ ] $\mathbf K_M=-M_0\hat\varphi$ en las tapas inferior y superior del cilindro, y $\mathbf J_M=0$ en todo el volumen del cilindro.
- [ ] $\mathbf K_M=0$ en toda la superficie del cilindro y $\mathbf J_M=M_0\hat z$ en todo el volumen del cilindro.
- [ ] $\mathbf K_M=0$ en toda la superficie del cilindro y $\mathbf J_M=M_0\hat\varphi$ en todo el volumen del cilindro.
- [ ] $\mathbf K_M=0$ en toda la superficie del cilindro y $\mathbf J_M=0$ en todo el volumen del cilindro.

# pistas
1. Las corrientes ligadas aparecen donde la magnetización cambia o se corta. ¿Dónde ocurre eso en este cilindro?
2. Las definiciones son $\mathbf J_M=\nabla\times\mathbf M$ y $\mathbf K_M=\mathbf M\times\hat n$, con $\hat n$ hacia afuera.
3. Evalúa $\mathbf M\times\hat n$ por separado: en la superficie lateral $\hat n=\hat\rho$ y en las tapas $\hat n=\pm\hat z$.

# errores
1. Pone la corriente en las tapas. Ahí la normal es paralela a $\mathbf M$ y $\mathbf M\times\hat n=0$. La corriente va por la superficie lateral.
2. Confunde $\mathbf J_M$ con $\mathbf M$. La corriente de volumen es $\nabla\times\mathbf M$, que es cero si $\mathbf M$ es uniforme. Tampoco coinciden las unidades.
3. Pone en el volumen la corriente que va en la superficie lateral. En el interior, $\nabla\times\mathbf M=0$ porque $\mathbf M$ es uniforme.
4. Acierta en el volumen, pero no en la superficie. En el borde lateral la magnetización se corta de golpe, y ahí $\mathbf M\times\hat n=M_0\hat\varphi$.

# solución
Un material magnetizado produce el mismo campo que dos corrientes ligadas, una en el volumen y otra en la superficie:

$$\mathbf J_M=\nabla\times\mathbf M,\qquad\mathbf K_M=\mathbf M\times\hat n$$

$\hat n$ es el vector unitario perpendicular a la superficie, hacia afuera.

**Volumen.** El rotacional solo contiene derivadas de $\mathbf M$. La magnetización $M_0\hat z$ es la misma en todos los puntos del cilindro, así que todas esas derivadas son cero:

$$\mathbf J_M=\nabla\times\mathbf M=0$$

**Superficie.** Hay que mirar por separado las tapas y la pared lateral.

- En las tapas, $\hat n=\pm\hat z$ es paralela a $\mathbf M$ y el producto es cero.
- En la superficie lateral, $\hat n=\hat\rho$:

$$\mathbf K_M=M_0\,\hat z\times\hat\rho=M_0\hat\varphi$$

**Comprobación.** El cilindro equivale a un solenoide: la corriente da vueltas por la superficie lateral. Por la regla de la mano derecha, su campo interior apunta en $+\hat z$, igual que $\mathbf M$.

**Error común.** Pensar que, si la magnetización es uniforme, no hay ninguna corriente. Eso solo vale para el volumen. En el borde la magnetización se corta de golpe.
