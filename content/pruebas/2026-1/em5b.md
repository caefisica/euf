---
title: Corrientes ligadas en un cilindro con magnetización radial
topics: [materiales, magnetostatica]
paper: false
---
# pt
Considere um cilindro que carrega uma magnetização permanente paralela à direção radial a partir de seu eixo de simetria. Em um sistema cilíndrico de coordenadas, podemos escrever $\mathbf M=M_0\hat\rho$ para todos os pontos no interior do cilindro a uma distância $\rho\ne0$ do eixo. As densidades de correntes ligadas na superfície $(\mathbf K_M)$ associadas a essa magnetização são dadas por:

- [x] $\mathbf K_M=\mp M_0\hat\varphi$ nas tampas superior e inferior do cilindro, respectivamente, e $\mathbf K_M=0$ na superfície lateral do cilindro.
- [ ] $\mathbf K_M=M_0\hat\varphi$ na superfície lateral do cilindro e $\mathbf K_M=0$ em suas tampas inferior e superior.
- [ ] $\mathbf K_M=\pm M_0\hat\rho$ nas tampas superior e inferior do cilindro, respectivamente, e $\mathbf K_M=0$ na superfície lateral do cilindro.
- [ ] $\mathbf K_M=\pm M_0\hat z$ nas tampas superior e inferior do cilindro, respectivamente, e $\mathbf K_M=0$ na superfície lateral do cilindro.
- [ ] $\mathbf K_M=0$ em toda superfície do cilindro.

# es
Considera un cilindro con una magnetización permanente en la dirección radial, medida desde su eje de simetría. En un sistema de coordenadas cilíndricas podemos escribir $\mathbf M=M_0\hat\rho$ para todos los puntos del interior del cilindro a una distancia $\rho\ne0$ del eje. Las densidades de corriente ligada en la superficie $(\mathbf K_M)$ asociadas a esta magnetización están dadas por:

- [x] $\mathbf K_M=\mp M_0\hat\varphi$ en las tapas superior e inferior del cilindro, respectivamente, y $\mathbf K_M=0$ en la superficie lateral del cilindro.
- [ ] $\mathbf K_M=M_0\hat\varphi$ en la superficie lateral del cilindro y $\mathbf K_M=0$ en sus tapas inferior y superior.
- [ ] $\mathbf K_M=\pm M_0\hat\rho$ en las tapas superior e inferior del cilindro, respectivamente, y $\mathbf K_M=0$ en la superficie lateral del cilindro.
- [ ] $\mathbf K_M=\pm M_0\hat z$ en las tapas superior e inferior del cilindro, respectivamente, y $\mathbf K_M=0$ en la superficie lateral del cilindro.
- [ ] $\mathbf K_M=0$ en toda la superficie del cilindro.

# pistas
1. ¿En qué partes de la superficie es la magnetización paralela a la normal, y en cuáles es perpendicular?
2. La densidad superficial es $\mathbf K_M=\mathbf M\times\hat n$, con $\hat n$ hacia afuera.
3. En la tapa superior $\hat n=\hat z$ y en la inferior $\hat n=-\hat z$. Recuerda el orden cíclico: $\hat\rho\times\hat\varphi=\hat z$.

# errores
1. Es el resultado para una magnetización a lo largo del eje. Aquí $\mathbf M$ es radial: es paralela a la normal en la superficie lateral y perpendicular en las tapas.
2. Da una corriente paralela a $\mathbf M$. Como $\mathbf K_M=\mathbf M\times\hat n$, tiene que ser perpendicular a $\mathbf M$.
3. Da una corriente perpendicular a las tapas. Una corriente superficial solo puede ir a lo largo de la superficie.
4. Solo es cierto en la superficie lateral. En las tapas $\mathbf M$ y $\hat n$ son perpendiculares, y su producto no es cero.

# solución
Un material magnetizado tiene en su superficie una corriente ligada de densidad

$$\mathbf K_M=\mathbf M\times\hat n$$

donde $\hat n$ es el vector unitario perpendicular a la superficie, hacia afuera. Hay que mirar por separado la pared lateral y las tapas.

**Superficie lateral.** Aquí $\hat n=\hat\rho$ es paralela a $\mathbf M$:

$$\mathbf K_M=M_0\,\hat\rho\times\hat\rho=0$$

**Tapas.** Del orden cíclico $\hat\rho\times\hat\varphi=\hat z$ sale $\hat z\times\hat\rho=\hat\varphi$, y por eso $\hat\rho\times\hat z=-\hat\varphi$.

- Tapa superior, $\hat n=\hat z$: $\mathbf K_M=-M_0\hat\varphi$.
- Tapa inferior, $\hat n=-\hat z$: $\mathbf K_M=+M_0\hat\varphi$.

En resumen, $\mathbf K_M=\mp M_0\hat\varphi$ en las tapas superior e inferior.

**Comprobación.** Una corriente ligada es perpendicular a $\mathbf M$ y va a lo largo de la superficie. En las tapas, solo $\pm\hat\varphi$ cumple las dos cosas: $\hat\rho$ es paralela a $\mathbf M$ y $\hat z$ sale de la tapa.

**Error común.** Usar el resultado del cilindro con magnetización axial, donde la corriente va por la superficie lateral. Aquí pasa lo contrario.
