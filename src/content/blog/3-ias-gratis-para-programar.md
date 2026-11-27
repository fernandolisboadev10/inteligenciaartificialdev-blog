---
title: "3 herramientas de IA gratis para programar y cuándo usar cada una"
description: "Prueba ChatGPT, GitHub Copilot y Gemini Canvas con un ejercicio de JavaScript. Descubre cuál te conviene para depurar, autocompletar o crear un prototipo."
category: "Herramientas de IA"
date: 2026-11-24T14:58:00-03:00
updated: 2026-11-26T22:06:00-03:00
translation: "3-ias-gratis-para-programar"
readingTime: "4 min"
image: "./images/ias-gratis-programar-capa.webp"
imageAlt: "Programador escribiendo JavaScript en un portátil junto a la ventana"
draft: false
---

Abres tu cronómetro en el navegador, escribes `abc` en el campo de minutos y aparece `NaN`. ¿Le pides a un chat que explique el error, dejas que el editor sugiera la corrección o haces una maqueta para ver cómo debería responder la pantalla? Las tres opciones sirven y las puedes probar gratis.

La elección rápida es **ChatGPT para entender el fallo, GitHub Copilot para autocompletar en VS Code y Gemini Canvas para probar la interfaz**. Úsalos con el mismo ejercicio y fíjate en cuál te ahorra un paso cuando estás atascado.

El cronómetro de este ejemplo usa HTML y JavaScript y solo acepta minutos enteros del 1 al 60. Si ya tienes un proyecto, busca un campo con una regla parecida. Los [comandos de ChatGPT para programadores](/chatgpt-comandos-para-programadores) y la guía de [ingeniería de prompts para desarrolladores](/prompt-engineering-para-devs) tienen más ejemplos para describir el problema con precisión.

## 1. ChatGPT para entender por qué falla el código

![Programador frente a un portátil con el logotipo de ChatGPT en la pantalla](./images/ias-gratis-programar-chatgpt.webp)

El chat es un buen punto de partida si puedes reproducir el error pero todavía no sabes qué línea lo causa. Pega la función que lee el campo y describe qué escribiste, qué viste y qué esperabas. En este caso, `Number('abc')` devuelve `NaN`. Si ese resultado llega al contador, el cronómetro ya parte de un valor inválido.

**Prompt para copiar**

> Mi cronómetro de JavaScript muestra NaN si escribo abc y pulso Iniciar. Solo debería aceptar minutos enteros del 1 al 60. Te paso la función que lee el campo. Señala la línea donde aparece el problema, explica por qué y propón el cambio más pequeño. Incluye tres casos para comprobarlo.

Prueba también con el campo vacío. En JavaScript, `Number('')` devuelve `0`. Si la solución solo comprueba si el resultado es `NaN`, el valor vacío puede pasar esa comprobación. Pídele al chat que aplique la regla de principio a fin y revisa si conserva el comportamiento de las entradas válidas.

**Qué ofrece el plan gratis.** Para este ejercicio basta una conversación de texto. OpenAI señala límites para los mensajes con archivos adjuntos y para el tamaño del contexto en el plan Free.

## 2. GitHub Copilot para completar una función en VS Code

![Programador con una ilustración del símbolo de GitHub Copilot en la pantalla del portátil](./images/ias-gratis-programar-github-copilot.webp)

Si ya sabes qué debe hacer la función, prueba el autocompletado en el propio archivo. Configura GitHub Copilot en VS Code, inicia sesión con tu cuenta de GitHub y escribe una instrucción como comentario justo antes de la función.

```js
// Recibe el texto del campo y devuelve true solo para minutos enteros del 1 al 60.
function minutosValidos(valor) {
```

Lee la sugerencia antes de aceptarla. Si usa `parseInt`, un valor como `2.5` podría convertirse en `2` y pasar por error. Usa esa entrada para verificar que la función compruebe el número completo y luego pruebe si está dentro del intervalo. También puedes añadir `1e1` si el campo solo debe aceptar dígitos.

**Qué ofrece el plan gratis.** Copilot Free incluye hasta **2.000 autocompletados de código al mes**. El chat y otras funciones de IA tienen una asignación de créditos. [Planes de GitHub Copilot](https://github.com/features/copilot/plans).

## 3. Gemini Canvas para ver cómo responde la pantalla

![Programador con el logotipo de Gemini en la pantalla del portátil](./images/ias-gratis-programar-gemini.webp)

Si lo que necesitas decidir es dónde colocar el aviso o cuándo desactivar un botón, abre Gemini, elige **Canvas** y crea un prototipo con vista previa. Empieza por lo que quieres probar en pantalla. En este ejemplo, un solo archivo HTML es suficiente.

**Prompt para copiar**

> Crea en Canvas un cronómetro de cuenta regresiva en un archivo HTML con CSS y JavaScript. Añade un campo para los minutos y botones Iniciar y Reiniciar. Acepta enteros del 1 al 60. Si el dato no es válido, muestra debajo del campo “Escribe un número entero del 1 al 60” y no pongas en marcha la cuenta. Quiero ver la vista previa y poder revisar el código.

En la vista previa, prueba primero el error. Después escribe `1` y comprueba que puedes iniciar la cuenta sin recargar la página. Pulsa **Reiniciar**, verifica que la cuenta se detenga e inicia otra vez. Si ves que los segundos bajan demasiado rápido, revisa si quedaron dos intervalos activos.

**Qué ofrece el plan gratis.** Canvas está disponible sin una suscripción de Google AI y se aplica el límite de uso de Gemini. [Límites y funciones de Gemini](https://support.google.com/gemini/answer/16275805?hl=es-419).

## Cómo elegir con una prueba de cinco minutos

Usa `1` y `60` para comprobar los extremos válidos. Con `0`, `61` y `2.5` debería aparecer el aviso. Prueba también un campo vacío y verifica que puedes corregirlo y volver a pulsar **Iniciar**.

Si lo que te falta es una explicación, empieza por **ChatGPT**. Si ya tienes clara la corrección y el archivo está abierto, prueba **Copilot**. Si quieres probar los clics y los mensajes antes de integrar la interfaz, usa **Gemini Canvas**. Quédate con la herramienta que te ayude a hacer el cambio y a comprobar por tu cuenta que funciona.

### Fuentes oficiales

Planes y límites consultados el 24 de noviembre de 2026.

- [OpenAI, planes de ChatGPT](https://chatgpt.com/pricing/)
