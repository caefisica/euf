---
title: Balanza con una barra de densidad 3 en agua
topics: [newton, cuerpo-rigido]
paper: false
---
# pt
A figura ilustra uma balança de braços de comprimento $L=40\ \mathrm{cm}$, uma barra homogênea de densidade $\rho=3{,}0\ \mathrm{g/cm^3}$ e de massa $M=6{,}0\ \mathrm{kg}$ e um balde grande para armazenar água (cuja densidade é $1{,}0\ \mathrm{g/cm^3}$). Movendo-se o balde para cima ou para baixo até que os braços da balança fiquem perfeitamente horizontais, e então medindo o comprimento emerso $h$ da barra, pode-se obter a massa da mercadoria. Qual o intervalo de massas que pode ser medido com essa balança?

![Balança de braços iguais, de comprimento L. No braço esquerdo pende a barra, mergulhada em parte na água de um balde, com um comprimento h fora da água. No braço direito pende um prato com a mercadoria.](mc2a-balanza.svg)

- [x] Entre 4,0 e 6,0 kg.
- [ ] Entre 0,0 e 6,0 kg.
- [ ] Entre 0,0 e 2,4 kg.
- [ ] Entre 2,0 e 6,0 kg.
- [ ] Não há dados suficientes. Precisa-se do comprimento da barra.

# es
La figura muestra una balanza de brazos de longitud $L=40\ \mathrm{cm}$, una barra homogénea de densidad $\rho=3{,}0\ \mathrm{g/cm^3}$ y masa $M=6{,}0\ \mathrm{kg}$, y un balde grande con agua (cuya densidad es $1{,}0\ \mathrm{g/cm^3}$). Se mueve el balde hacia arriba o hacia abajo hasta que los brazos de la balanza queden perfectamente horizontales. Luego se mide la longitud $h$ de la barra que queda fuera del agua, y así se obtiene la masa de la mercadería. ¿Qué intervalo de masas se puede medir con esta balanza?

![Balanza de brazos iguales, de longitud L. Del brazo izquierdo cuelga la barra, sumergida en parte en el agua de un balde, con una longitud h fuera del agua. Del brazo derecho cuelga un plato con la mercadería.](mc2a-balanza.svg)

- [x] Entre 4,0 y 6,0 kg.
- [ ] Entre 0,0 y 6,0 kg.
- [ ] Entre 0,0 y 2,4 kg.
- [ ] Entre 2,0 y 6,0 kg.
- [ ] No hay datos suficientes. Se necesita la longitud de la barra.

# pistas
1. Los dos brazos miden lo mismo. ¿Qué tienen que cumplir las fuerzas que cuelgan de cada lado?
2. El agua empuja la barra hacia arriba con una fuerza igual al peso del agua desplazada.
3. Piensa en los dos extremos: la barra toda fuera del agua y la barra toda sumergida.

# errores

1. Para llegar a cero, el empuje tendría que anular todo el peso de la barra. Como la barra es tres veces más densa que el agua, el empuje solo quita la tercera parte.
2. El 2,4 sale de multiplicar $6{,}0\ \mathrm{kg}$ por $0{,}40\ \mathrm{m}$, que no es una masa. Con brazos iguales, $L$ se cancela.
3. Toma como mínimo la masa del agua desplazada, $2{,}0\ \mathrm{kg}$. El mínimo es lo que queda al restarla: $6{,}0-2{,}0=4{,}0\ \mathrm{kg}$.
4. La longitud de la barra haría falta para graduar la escala de $h$. En los extremos, con la barra toda fuera o toda dentro del agua, no interviene.

# solución
Se busca qué masa $m$ equilibra la balanza en los dos casos extremos: la barra toda fuera y toda dentro del agua.

**Equilibrio.** La balanza queda horizontal cuando los torques de los dos lados son iguales. Del lado de la barra jala su peso menos el empuje $E$ del agua. Del otro lado jala el peso de la mercadería. Los brazos son iguales y $L$ se cancela:

$$mg\,L=(Mg-E)\,L\quad\Rightarrow\quad mg=Mg-E$$

Por el principio de Arquímedes, $E$ es el peso del agua desplazada. Crece con la parte sumergida, así que $m$ baja al sumergir la barra.

**Barra toda fuera del agua.** No hay empuje, y $m=M=6{,}0\ \mathrm{kg}$. Es el valor máximo.

**Barra toda sumergida.** El empuje es el mayor posible. El agua desplazada ocupa el volumen de la barra, $M/\rho$. Su masa es

$$\rho_{\text{agua}}\frac M\rho=\frac{1{,}0}{3{,}0}\,(6{,}0\ \mathrm{kg})=2{,}0\ \mathrm{kg}$$

El valor mínimo es entonces $m=6{,}0-2{,}0=4{,}0\ \mathrm{kg}$.

La balanza mide masas entre $4{,}0$ y $6{,}0\ \mathrm{kg}$.

**Comprobación.** Si la barra mide $\ell$, la parte sumergida es $\ell-h$ y

$$m=M\left[1-\frac{\rho_{\text{agua}}}{\rho}\left(1-\frac h\ell\right)\right]$$

Con $h=\ell$ y $h=0$ salen los dos extremos. La longitud $\ell$ hace falta para leer una masa intermedia, pero no para hallar el intervalo.

**Error común.** Los $2{,}0\ \mathrm{kg}$ son la masa del agua desplazada, no la masa mínima que se puede medir.
