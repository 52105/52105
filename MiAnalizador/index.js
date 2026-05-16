import antlr4 from 'antlr4';
import fs from 'fs';

import MiAnalizadorLexer from './MiAnalizadorLexer.js';
import MiAnalizadorParser from './MiAnalizadorParser.js';

const input = fs.readFileSync('input.txt', 'utf8');

const chars = new antlr4.InputStream(input);

const lexer = new MiAnalizadorLexer(chars);

const tokens = lexer.getAllTokens();

console.log('\nTabla de Tokens y Lexemas:');
console.log('---------------------------------------------------');
console.log('| Lexema              | Token                    |');
console.log('---------------------------------------------------');

for (const token of tokens) {

    if (token.type !== antlr4.Token.EOF) {

        const lexema = String(token.text || 'VACIO');

        const tokenName = String(
            MiAnalizadorLexer.symbolicNames[token.type]
            || MiAnalizadorLexer.literalNames[token.type]
            || 'DESCONOCIDO'
        );

        console.log(
            '| ' +
            lexema.padEnd(20) +
            ' | ' +
            tokenName.padEnd(24) +
            ' |'
        );
    }
}

console.log('---------------------------------------------------');

// Nuevo lexer para parser
const lexer2 = new MiAnalizadorLexer(
    new antlr4.InputStream(input)
);

const tokens2 = new antlr4.CommonTokenStream(lexer2);

const parser = new MiAnalizadorParser(tokens2);

// Regla inicial
const tree = parser.programa();

if (parser._syntaxErrors === 0) {
    console.log('\nEntrada válida.');
} else {
    console.log('\nEntrada inválida.');
}

console.log(
    '\nÁrbol de derivación:',
    tree.toStringTree(parser.ruleNames)
);