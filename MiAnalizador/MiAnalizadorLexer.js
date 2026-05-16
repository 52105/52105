// Generated from MiAnalizador.g4 by ANTLR 4.13.2
// jshint ignore: start
import antlr4 from 'antlr4';


const serializedATN = [4,0,13,69,6,-1,2,0,7,0,2,1,7,1,2,2,7,2,2,3,7,3,2,
4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,10,7,10,2,11,7,11,2,12,7,
12,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,2,1,2,1,2,1,2,1,2,1,2,1,2,1,
3,1,3,1,4,1,4,1,5,1,5,1,6,1,6,1,7,1,7,1,8,1,8,1,9,1,9,1,10,1,10,1,11,1,11,
1,12,4,12,64,8,12,11,12,12,12,65,1,12,1,12,0,0,13,1,1,3,2,5,3,7,4,9,5,11,
6,13,7,15,8,17,9,19,10,21,11,23,12,25,13,1,0,3,2,0,65,90,97,122,3,0,33,33,
46,46,63,63,3,0,9,10,13,13,32,32,69,0,1,1,0,0,0,0,3,1,0,0,0,0,5,1,0,0,0,
0,7,1,0,0,0,0,9,1,0,0,0,0,11,1,0,0,0,0,13,1,0,0,0,0,15,1,0,0,0,0,17,1,0,
0,0,0,19,1,0,0,0,0,21,1,0,0,0,0,23,1,0,0,0,0,25,1,0,0,0,1,27,1,0,0,0,3,30,
1,0,0,0,5,37,1,0,0,0,7,44,1,0,0,0,9,46,1,0,0,0,11,48,1,0,0,0,13,50,1,0,0,
0,15,52,1,0,0,0,17,54,1,0,0,0,19,56,1,0,0,0,21,58,1,0,0,0,23,60,1,0,0,0,
25,63,1,0,0,0,27,28,5,105,0,0,28,29,5,102,0,0,29,2,1,0,0,0,30,31,5,112,0,
0,31,32,5,114,0,0,32,33,5,105,0,0,33,34,5,110,0,0,34,35,5,116,0,0,35,36,
5,102,0,0,36,4,1,0,0,0,37,38,5,114,0,0,38,39,5,101,0,0,39,40,5,116,0,0,40,
41,5,117,0,0,41,42,5,114,0,0,42,43,5,110,0,0,43,6,1,0,0,0,44,45,5,40,0,0,
45,8,1,0,0,0,46,47,5,41,0,0,47,10,1,0,0,0,48,49,5,123,0,0,49,12,1,0,0,0,
50,51,5,125,0,0,51,14,1,0,0,0,52,53,5,59,0,0,53,16,1,0,0,0,54,55,5,34,0,
0,55,18,1,0,0,0,56,57,5,49,0,0,57,20,1,0,0,0,58,59,7,0,0,0,59,22,1,0,0,0,
60,61,7,1,0,0,61,24,1,0,0,0,62,64,7,2,0,0,63,62,1,0,0,0,64,65,1,0,0,0,65,
63,1,0,0,0,65,66,1,0,0,0,66,67,1,0,0,0,67,68,6,12,0,0,68,26,1,0,0,0,2,0,
65,1,6,0,0];


const atn = new antlr4.atn.ATNDeserializer().deserialize(serializedATN);

const decisionsToDFA = atn.decisionToState.map( (ds, index) => new antlr4.dfa.DFA(ds, index) );

export default class MiAnalizadorLexer extends antlr4.Lexer {

    static grammarFileName = "MiAnalizador.g4";
    static channelNames = [ "DEFAULT_TOKEN_CHANNEL", "HIDDEN" ];
	static modeNames = [ "DEFAULT_MODE" ];
	static literalNames = [ null, "'if'", "'printf'", "'return'", "'('", "')'", 
                         "'{'", "'}'", "';'", "'\"'", "'1'" ];
	static symbolicNames = [ null, "IF", "PRINTF", "RETURN", "LPAREN", "RPAREN", 
                          "LBRACE", "RBRACE", "SEMI", "DQUOTE", "ONE", "LETRA", 
                          "SIMBOLO", "WS" ];
	static ruleNames = [ "IF", "PRINTF", "RETURN", "LPAREN", "RPAREN", "LBRACE", 
                      "RBRACE", "SEMI", "DQUOTE", "ONE", "LETRA", "SIMBOLO", 
                      "WS" ];

    constructor(input) {
        super(input)
        this._interp = new antlr4.atn.LexerATNSimulator(this, atn, decisionsToDFA, new antlr4.atn.PredictionContextCache());
    }
}

MiAnalizadorLexer.EOF = antlr4.Token.EOF;
MiAnalizadorLexer.IF = 1;
MiAnalizadorLexer.PRINTF = 2;
MiAnalizadorLexer.RETURN = 3;
MiAnalizadorLexer.LPAREN = 4;
MiAnalizadorLexer.RPAREN = 5;
MiAnalizadorLexer.LBRACE = 6;
MiAnalizadorLexer.RBRACE = 7;
MiAnalizadorLexer.SEMI = 8;
MiAnalizadorLexer.DQUOTE = 9;
MiAnalizadorLexer.ONE = 10;
MiAnalizadorLexer.LETRA = 11;
MiAnalizadorLexer.SIMBOLO = 12;
MiAnalizadorLexer.WS = 13;



