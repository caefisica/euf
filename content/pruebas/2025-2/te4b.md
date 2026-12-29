---
title: Contacto térmico entre un cuerpo a T₀ y otro a 4T₀
topics: [entropia]
paper: true
---
# pt
Considere um sistema isolado formado por dois corpos idênticos, com mesma capacidade térmica a volume constante $C_v$ e com temperaturas iniciais $T_0$ e $4T_0$. Eles são colocados em contato e, após certo tempo, atingem o equilíbrio térmico. Desprezando variações de volume, a variação total de entropia $\Delta S$ referente a esse processo vale

- [x] $\Delta S=C_v\ln\left(\frac{25}{16}\right)$.
- [ ] $\Delta S=C_v\ln\left(\frac{25}{4}\right)$.
- [ ] $\Delta S=0$.
- [ ] $\Delta S=C_v\ln\left(\frac{5}{2}\right)$.
- [ ] $\Delta S=C_v\ln\left(\frac{2}{5}\right)$.

# es
Considera un sistema aislado formado por dos cuerpos idénticos, con la misma capacidad térmica a volumen constante $C_v$ y con temperaturas iniciales $T_0$ y $4T_0$. Se ponen en contacto y, después de cierto tiempo, llegan al equilibrio térmico. Si se desprecian las variaciones de volumen, la variación total de entropía $\Delta S$ en este proceso vale

# pistas
1. Los cuerpos son idénticos y el sistema está aislado. ¿Cuál es la temperatura final?
2. Un cuerpo que pasa de $T_i$ a $T_f$ a volumen constante cambia su entropía en $\displaystyle\int_{T_i}^{T_f}\frac{C_v\,\dd T}{T}$.
3. Suma las dos variaciones. Una es positiva y la otra negativa.

# errores

1. Divide la temperatura final entre $T_0$ en los dos cuerpos. El caliente empieza en $4T_0$, y su cociente es $\frac58$.
2. Eso valdría en un proceso reversible. El calor pasa solo del cuerpo caliente al frío, y la entropía total aumenta.
3. Es solo la parte del cuerpo frío. Falta restar la entropía que pierde el caliente.
4. Es la parte del cuerpo frío con el signo cambiado. Es negativa, y la entropía de un sistema aislado no puede disminuir.

# solución
Primero se halla la temperatura final con la conservación de la energía. Después se suma el cambio de entropía de cada cuerpo.

**Temperatura final.** El sistema está aislado y los volúmenes no cambian, así que no hay trabajo. El calor que cede el cuerpo caliente lo recibe el frío:

$$C_v(T_f-T_0)=C_v(4T_0-T_f)$$

El factor $C_v$ se cancela y queda $2T_f=5T_0$:

$$T_f=\frac52T_0$$

**Entropía de un cuerpo.** El proceso es irreversible, pero la entropía es función de estado. Se calcula con un calentamiento reversible a volumen constante, en el que $\delta Q=C_v\dd T$:

$$\Delta S_i=\int_{T_i}^{T_f}\frac{C_v\dd T}T=C_v\ln\frac{T_f}{T_i}$$

**Cada cuerpo.** El frío parte de $T_0$ y el caliente de $4T_0$:

$$\Delta S_{\text{frío}}=C_v\ln\frac{5T_0/2}{T_0}=C_v\ln\frac52$$

$$\Delta S_{\text{caliente}}=C_v\ln\frac{5T_0/2}{4T_0}=C_v\ln\frac58$$

**Total.** La suma de logaritmos es el logaritmo del producto:

$$\Delta S=C_v\ln\left(\frac52\cdot\frac58\right)=C_v\ln\left(\frac{25}{16}\right)$$

**Comprobación.** $25/16>1$, así que $\Delta S>0$, como debe ser en un proceso irreversible de un sistema aislado.

**Error común.** $C_v\ln(5/2)$ es solo la parte del cuerpo frío. Falta restar la entropía que pierde el caliente.
