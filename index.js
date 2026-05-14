import MiAnalizadorLexer from "./MiAnalizador/MiAnalizadorLexer.js";
import MiAnalizadorParser from "./MiAnalizador/MiAnalizadorParser.js";
import CustomMiAnalizadorVisitor from "./CustomMiAnalizadorVisitor.js";

import antlr4, { CharStreams, CommonTokenStream } from "antlr4";
import fs from "fs";

function main() {

    const input = fs.readFileSync("input.txt", "utf8");

    const inputStream = CharStreams.fromString(input);

    const lexer = new MiAnalizadorLexer(inputStream);

    const tokenStream = new CommonTokenStream(lexer);

    const parser = new MiAnalizadorParser(tokenStream);

    const tree = parser.dsl();

    console.log("Árbol sintáctico:");
    console.log(tree.toStringTree(parser.ruleNames));

    const visitor = new CustomMiAnalizadorVisitor();

    const resultado = visitor.visit(tree);

    console.log("\nCódigo traducido:\n");
    console.log(resultado);
}

main();