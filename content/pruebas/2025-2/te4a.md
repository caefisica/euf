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

# solución
**Temperatura final.** El calor que cede uno lo recibe el otro, y las capacidades son iguales:

$$T_f=\frac{T_0+2T_0}{2}=\frac32T_0$$

**Entropía.** Para cada cuerpo $\Delta S=C_v\ln(T_f/T_i)$:

$$\Delta S_{\text{frío}}=C_v\ln\frac32,\qquad \Delta S_{\text{caliente}}=C_v\ln\frac34$$

La suma es

$$\Delta S=C_v\ln\left(\frac32\cdot\frac34\right)=C_v\ln\left(\frac98\right)$$

**Comprobación.** $9/8>1$, así que $\Delta S>0$, como debe ser en un proceso irreversible de un sistema aislado.

**Error común.** $C_v\ln(3/4)$ es solo la parte del cuerpo caliente. Es negativa, y la entropía de un sistema aislado no puede disminuir.
