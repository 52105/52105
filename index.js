import MiAnalizadorLexer from "./MiAnalizador/MiAnalizadorLexer.js";
import MiAnalizadorParser from "./MiAnalizador/MiAnalizadorParser.js";
import CustomMiAnalizadorVisitor from "./CustomMiAnalizadorVisitor.js";

import antlr4, { CharStreams, CommonTokenStream } from "antlr4";
import fs from "fs";

function main() {

    // Leer archivo de entrada
    const input = fs.readFileSync("input.txt", "utf8");

    // Crear stream de entrada
    const inputStream = CharStreams.fromString(input);

    // Crear lexer
    const lexer = new MiAnalizadorLexer(inputStream);

    // Crear stream de tokens
    const tokenStream = new CommonTokenStream(lexer);

    // Generar tokens
    tokenStream.fill();

    // ---------------- TABLA DE TOKENS ----------------

    console.log("\nTABLA DE TOKENS\n");

    tokenStream.tokens.forEach(token => {

        if (token.type !== -1) {

            console.log(
                `Lexema: "${token.text}" -> Token: ${lexer.symbolicNames[token.type]}`
            );
        }
    });

    // Crear parser
    const parser = new MiAnalizadorParser(tokenStream);

    // ---------------- MANEJO DE ERRORES ----------------

    parser.removeErrorListeners();

    parser.addErrorListener({
        syntaxError(recognizer, offendingSymbol, line, column, msg) {

            console.log("\nERROR SINTACTICO");
            console.log(`Linea: ${line}`);
            console.log(`Columna: ${column}`);
            console.log(`Detalle: ${msg}`);
        }
    });

    // Generar árbol sintáctico
    const tree = parser.dsl();

    // ---------------- ÁRBOL SINTÁCTICO ----------------

    console.log("\nÁRBOL SINTÁCTICO\n");

    console.log(tree.toStringTree(parser.ruleNames));

    // ---------------- VISITOR ----------------

    const visitor = new CustomMiAnalizadorVisitor();

    const resultado = visitor.visit(tree);

    // ---------------- CÓDIGO TRADUCIDO ----------------

    console.log("\nCÓDIGO TRADUCIDO\n");

    console.log(resultado);
}

// Ejecutar programa
main();