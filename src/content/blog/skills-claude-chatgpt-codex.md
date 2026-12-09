---
title: "¿Las skills de Claude funcionan en ChatGPT y Codex?"
description: "Aprende a reutilizar una skill de Claude en ChatGPT y Codex con un SKILL.md listo para copiar y un ejemplo de qué hacer si depende de comandos."
category: "Tutoriales"
date: 2026-12-09
translation: "skills-claude-chatgpt-codex"
readingTime: "6 min"
image: "./images/skills-claude-chatgpt-codex.webp"
imageAlt: "Archivo SKILL.md iluminado en primer plano, conectado a tres portátiles sobre un escritorio oscuro"
---

**Sí, puedes reutilizar una skill de Claude en Codex y también en ChatGPT si tu espacio de trabajo tiene habilitada esa función.** El archivo `SKILL.md` sigue el estándar abierto Agent Skills. Si la skill solo organiza texto, como la que vas a crear aquí, puedes llevar las mismas instrucciones a las tres herramientas. Si ejecuta comandos, consulta GitHub o usa funciones exclusivas de Claude Code, también tendrás que revisar esas dependencias. [Especificación de Agent Skills](https://agentskills.io/specification) · [Skills en Claude Code](https://code.claude.com/docs/en/skills) · [Skills en ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

## ¿Qué son las skills de Claude?

Imagina que, con cada versión de tu aplicación, pegas las notas del equipo y pides lo mismo. Agrupa las novedades, separa las correcciones y escribe en español claro. Una skill guarda ese procedimiento en una carpeta. Cuando pides un changelog, el agente puede identificar la skill por su descripción y cargar las instrucciones. También puedes seleccionarla directamente.

El archivo principal se llama `SKILL.md`. Al principio, `name` identifica la skill y `description` explica cuándo usarla. El resto del archivo describe los pasos. La carpeta también puede incluir referencias, plantillas y scripts. Un changelog sencillo cabe en un solo archivo. Si tu equipo tiene su propia plantilla, puedes guardarla junto a la skill. [Guía de creación de skills](https://learn.chatgpt.com/docs/build-skills)

![Carpeta abierta con un archivo SKILL.md y dos tarjetas que representan materiales de apoyo](./images/skills-claude-chatgpt-codex-estrutura.webp)

## Crea una skill de changelog en Claude Code

En la raíz del proyecto, crea el archivo `.claude/skills/changelog-release/SKILL.md` y pega este contenido. El valor de `name` coincide con el nombre de la carpeta. [Guía de Claude Code](https://code.claude.com/docs/en/skills)

```markdown
---
name: changelog-release
description: Organiza las notas de versión que entrega el usuario en un changelog en español.
---

# Escribir un changelog

Usa las notas que el usuario envíe en la conversación o en un archivo
que indique. Si faltan las notas, pídele que las envíe.

Agrupa los cambios en Novedades, Mejoras y Correcciones, en ese orden.
Omite las secciones vacías. Escribe un punto por cambio y explica qué
ha cambiado para quien usa el producto.

Conserva los nombres de las funciones y las versiones que figuren en
las notas. Si una nota es ambigua, señala la duda en Puntos por confirmar.

Entrega el changelog en Markdown.
```

En Claude Code, escribe `/changelog-release` y envía las notas del ejemplo. En Codex y ChatGPT, usa el mismo texto después de seleccionar la skill. Así podrás comprobar si se aplicaron las mismas instrucciones con la misma entrada.

```text
Crea un changelog a partir de estas notas:

- Ahora se pueden exportar informes en CSV.
- El panel de pedidos carga más rápido.
- Se corrigió un error al aplicar cupones desde el móvil.
```

El resultado esperado tiene un punto por sección. La exportación va en **Novedades**, la carga del panel en **Mejoras** y los cupones en **Correcciones**. Como las notas no especifican un número de versión, comprueba que la respuesta omita ese dato.

## Cómo usar la misma skill en Codex

Copia la carpeta completa de `.claude/skills/changelog-release/` a `.agents/skills/changelog-release/` en la raíz del proyecto. Si hay plantillas o referencias, conserva la estructura interna para que sigan funcionando las rutas relativas. En la CLI de Codex o la extensión del IDE, escribe `$` y selecciona `changelog-release` para probar el ejemplo. [Ubicación y activación de skills en Codex](https://learn.chatgpt.com/docs/build-skills)

Si ya tienes varias skills en Claude Code, puedes usar el importador. En la aplicación de escritorio de ChatGPT, abre **Configuración → Importar** y selecciona **Claude Code**. En la CLI de Codex, ejecuta `/import` cuando la sesión esté en reposo y selecciona lo que quieres trasladar. Al terminar, revisa los permisos y las conexiones que usa cada skill. [Guía de importación de OpenAI](https://learn.chatgpt.com/docs/import)

![Dos portátiles muestran flujos parecidos con un archivo SKILL.md entre ellos](./images/skills-claude-chatgpt-codex-migracao.webp)

## Cómo usar una skill de Claude en ChatGPT

Abre **Plugins → Skills → Add → Upload from your computer** y sube la skill si tu espacio de trabajo lo permite. Para este ejemplo de un solo archivo, también puedes elegir **Create with editor** y recrear la skill con el contenido de `SKILL.md`. Después de instalarla, escribe `@` en el chat, selecciónala y envía las notas. [Centro de ayuda de ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) · [Guía de activación de skills](https://learn.chatgpt.com/docs/build-skills)

Si no ves la pestaña **Skills**, comprueba qué espacio de trabajo tienes seleccionado. OpenAI indica que la función está disponible para usuarios elegibles de Business, Enterprise, Healthcare y Edu, según la disponibilidad del producto y la configuración del espacio de trabajo. Si ves la pestaña, pero no la opción para subir archivos, revisa los permisos. Para probar el procedimiento en una conversación puntual, puedes pegar directamente las instrucciones del archivo. [Disponibilidad y permisos de las skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

## ¿Qué debes adaptar al migrar una skill?

| Lo que usa la skill | Qué comprobar al migrar |
| --- | --- |
| Instrucciones, ejemplos y plantillas | Conserva el contenido y comprueba que el agente puede abrir los archivos que mencionas. |
| Scripts en Python o Node.js | Verifica que el entorno de destino tenga el runtime, las bibliotecas, los archivos de entrada y los permisos. |
| GitHub, conectores o servidores MCP | Configura y autoriza la conexión en el destino. Comprueba que la herramienta requerida esté disponible. |
| Sintaxis específica de Claude Code | Adapta la ejecución de comandos y las opciones propias de Claude Code a la herramienta de destino. |

En el ejemplo `pr-summary` que ya vimos en el blog, Claude Code usa la sintaxis `!` para ejecutar `gh pr diff` e incorporar la salida antes de generar el resumen. Al migrar la skill, puedes mantener el procedimiento de resumen y pedir el diff como entrada. Una instrucción equivalente sería «Usa el diff adjunto o pegado en el chat. Resume los cambios principales en un máximo de tres puntos e indica los riesgos que puedas observar. Si falta el diff, pídeselo al usuario». [Ejemplo de skill en el blog](/claude-code-funciones-ocultas/) · [Inyección de contexto en Claude Code](https://code.claude.com/docs/en/skills#inject-dynamic-context)

## Preguntas frecuentes

### ¿Tengo que reescribir el SKILL.md para Codex?

Para una skill de instrucciones como la del changelog, puedes reutilizar el archivo. Copia la carpeta, selecciona la skill en Codex y repite el ejemplo. Si la original llama a un comando, comprueba también el paso en que debe ejecutarse. [Guía de skills de OpenAI](https://learn.chatgpt.com/docs/build-skills)

### Tengo un ZIP de Claude. ¿Puedo usarlo en Codex?

En la web de Claude, las skills personalizadas se suben como ZIP. Para instalarla manualmente en Codex, descomprime el ZIP y coloca la carpeta que contiene `SKILL.md` en `.agents/skills/`. Comprueba que el archivo quede en la raíz de la carpeta de la skill y que los materiales de apoyo estén en sus rutas originales. [Skills en Claude](https://support.claude.com/en/articles/12512180-use-skills-in-claude) · [Skills locales en Codex](https://learn.chatgpt.com/docs/build-skills)

### ¿Cómo sé si la skill funciona después de migrarla?

Selecciona la skill y repite la solicitud con la misma entrada. Compara el formato y los pasos que debía seguir. Luego prueba una solicitud parecida sin seleccionarla para ver si el agente la encuentra a partir de su descripción. En el ejemplo del changelog, puedes enviar solo una corrección y comprobar que desaparezcan las dos secciones vacías. [Activación explícita y automática de skills](https://learn.chatgpt.com/docs/build-skills)
