---
title: Entropía al juntar dos cuerpos idénticos
topics: [entropia]
paper: true
---
# pt
Considere um sistema isolado formado por dois corpos idênticos, com mesma capacidade térmica a volume constante $C_v$ e com temperaturas iniciais $T_0$ e $2T_0$. Eles são colocados em contato e, após certo tempo, atingem o equilíbrio térmico. Desprezando variações de volume, a variação total de entropia $\Delta S$ referente a esse processo vale

- [x] $\Delta S=C_v\ln\left(\frac{9}{8}\right)$.
- [ ] $\Delta S=C_v\ln2$.
- [ ] $\Delta S=0$.
- [ ] $\Delta S=C_v\ln\left(\frac{3}{4}\right)$.
- [ ] $\Delta S=C_v\ln\left(\frac{4}{3}\right)$.

# es
Considera un sistema aislado formado por dos cuerpos idénticos, con la misma capacidad térmica a volumen constante $C_v$ y con temperaturas iniciales $T_0$ y $2T_0$. Se ponen en contacto y, después de cierto tiempo, llegan al equilibrio térmico. Si se desprecian las variaciones de volumen, la variación total de entropía $\Delta S$ en este proceso vale

# pistas
1. Los cuerpos son idénticos y el sistema está aislado. ¿Cuál es la temperatura final?
2. Un cuerpo que pasa de $T_i$ a $T_f$ a volumen constante cambia su entropía en $\displaystyle\int_{T_i}^{T_f}\frac{C_v\,\dd T}{T}$.
3. Suma las dos variaciones. Una es positiva y la otra negativa.

# errores

1. Usa el cociente de las temperaturas iniciales. Es lo que ganaría un solo cuerpo al pasar de $T_0$ a $2T_0$, y aquí los dos terminan en $\frac32T_0$.
2. Eso valdría en un proceso reversible. El calor pasa solo del cuerpo caliente al frío, y la entropía total aumenta.
3. Es solo la parte del cuerpo caliente. Es negativa, y la entropía de un sistema aislado no puede disminuir.
4. Es la parte del cuerpo caliente con el signo cambiado. Falta sumar los dos cuerpos: $\ln\frac32+\ln\frac34$.

# solución
Primero se halla la temperatura final con la conservación de la energía. Después se suma el cambio de entropía de cada cuerpo.

**Temperatura final.** El sistema está aislado y los volúmenes no cambian, así que no hay trabajo. El calor que cede el cuerpo caliente lo recibe el frío:

$$C_v(T_f-T_0)=C_v(2T_0-T_f)$$

El factor $C_v$ se cancela y queda $2T_f=3T_0$:

$$T_f=\frac32T_0$$

**Entropía de un cuerpo.** El proceso es irreversible, pero la entropía es función de estado. Se calcula con un calentamiento reversible a volumen constante, en el que $\delta Q=C_v\dd T$:

$$\Delta S_i=\int_{T_i}^{T_f}\frac{C_v\dd T}T=C_v\ln\frac{T_f}{T_i}$$

**Cada cuerpo.** El frío parte de $T_0$ y el caliente de $2T_0$:

$$\Delta S_{\text{frío}}=C_v\ln\frac{3T_0/2}{T_0}=C_v\ln\frac32$$

$$\Delta S_{\text{caliente}}=C_v\ln\frac{3T_0/2}{2T_0}=C_v\ln\frac34$$

**Total.** La suma de logaritmos es el logaritmo del producto:

$$\Delta S=C_v\ln\left(\frac32\cdot\frac34\right)=C_v\ln\left(\frac98\right)$$

**Comprobación.** $9/8>1$, así que $\Delta S>0$, como debe ser en un proceso irreversible de un sistema aislado.

**Error común.** $C_v\ln(3/4)$ es solo la parte del cuerpo caliente. Es negativa, y la entropía de un sistema aislado no puede disminuir.
