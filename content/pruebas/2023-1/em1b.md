---
title: Densidad de energía entre dos discos cargados
topics: [electrostatica]
paper: true
---
# pt
Considere um capacitor de placas paralelas, carregado com uma carga $q$ e constituído por dois discos de raio $R$ separados por uma distância $d\ll R$. Qual é a densidade de energia $u$ armazenada no campo elétrico entre as placas?

- [x] $u=\dfrac{q^2}{2\epsilon_0\pi^2R^4}$
- [ ] $u=\dfrac{q^2}{4\epsilon_0\pi^2R^4}$
- [ ] $u=\dfrac{q^2}{2\epsilon_0\pi R^4}$
- [ ] $u=\dfrac{q^2d}{2\epsilon_0\pi^2R^5}$
- [ ] $u=\dfrac{q^2d}{4\epsilon_0R^5}$

# es
Considera un capacitor de placas paralelas, cargado con una carga $q$ y formado por dos discos de radio $R$ separados por una distancia $d\ll R$. ¿Cuál es la densidad de energía $u$ almacenada en el campo eléctrico entre las placas?

# pistas
1. La densidad de energía del campo eléctrico depende solo del valor de $E$ en ese punto.
2. Entre las placas $E=\sigma/\epsilon_0$, con $\sigma$ la carga por unidad de área de un disco.

# errores

1. Es la mitad de lo correcto. Al multiplicarla por el volumen $\pi R^2d$ da $\dfrac{q^2}{4C}$, y la energía es $\dfrac{q^2}{2C}$.
2. Olvida elevar $\pi$ al cuadrado. El campo lleva el área $\pi R^2$ en el denominador, y la densidad depende de $E^2$.
3. Depende de $d$. El campo entre las placas es $\sigma/\epsilon_0$, sin importar la separación.
4. Depende de $d$, y el campo entre las placas no cambia con la separación. Tampoco lleva el $\pi^2$ del área al cuadrado.

# solución
Un campo eléctrico $E$ en el vacío guarda una energía por unidad de volumen $u=\frac12\epsilon_0E^2$. Basta con hallar el campo entre las placas.

**El campo.** La densidad de carga de cada placa es $\sigma=\dfrac{q}{\pi R^2}$, con signo opuesto en cada una. Como $d\ll R$, ignoramos los bordes y cada placa crea el campo de un plano infinito, $\sigma/(2\epsilon_0)$. Entre las placas los dos campos apuntan en el mismo sentido, de la positiva a la negativa, y se suman:

$$E=\frac{\sigma}{2\epsilon_0}+\frac{\sigma}{2\epsilon_0}=\frac{\sigma}{\epsilon_0}=\frac{q}{\epsilon_0\pi R^2}$$

**La densidad de energía.** Elevamos el campo al cuadrado y se cancela un factor $\epsilon_0$:

$$u=\frac12\epsilon_0\,\frac{q^2}{\epsilon_0^2\pi^2R^4}=\frac{q^2}{2\epsilon_0\pi^2R^4}$$

**Comprobación.** La energía total es $q^2/(2C)$ con $C=\epsilon_0\pi R^2/d$, o sea $\dfrac{q^2d}{2\epsilon_0\pi R^2}$. Al dividirla entre el volumen $\pi R^2d$ sale el mismo $u$, y la distancia $d$ se cancela.

**Error común.** Usar $E=\dfrac{\sigma}{2\epsilon_0}$, el campo de una sola placa. Entre las placas los campos de las dos se suman.
