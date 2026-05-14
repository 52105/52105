# MiAnalizador - ANTLR4 con JavaScript

Proyecto desarrollado con ANTLR4 y Node.js para realizar análisis léxico, sintáctico e interpretación de un lenguaje definido en EBNF.

---

## Requisitos

Para ejecutar el proyecto se necesita tener instalado:

- Node.js
- Java JDK
- ANTLR4

---

## Instalación

Instalar dependencias:

```bash
npm install
```

---

## Generar el analizador

Ejecutar el siguiente comando:

```bash
java -jar MiAnalizador/antlr-4.13.2-complete.jar -Dlanguage=JavaScript -visitor -o MiAnalizador MiAnalizador.g4
```

---

## Ejecutar el proyecto

Ejecutar:

```bash
npm start
```

---

## Archivo de entrada

El analizador utiliza:

```text
input.txt
```

---

## Ejemplo válido

```text
accion "test" {
    usarEscaneoProfundo
}
```

---

## Ejemplos enviados

### Correctos

- correcto1.txt
- correcto2.txt

### Incorrectos

- incorrecto1.txt
- incorrecto2.txt

---

## Funcionalidades implementadas

- Análisis léxico
- Análisis sintáctico
- Tabla de tokens y lexemas
- Árbol sintáctico
- Traducción a JavaScript mediante Visitor

---

## Archivos principales

- MiAnalizador.g4
- index.js
- CustomMiAnalizadorVisitor.js
- package.json