grammar MiAnalizador;

programa
    : instrucciones EOF
    ;

instrucciones
    : instruccion*
    ;

instruccion
    : decision
    | sentencia
    ;

decision
    : IF LPAREN condicion RPAREN LBRACE sentencia* RBRACE
    ;

condicion
    : ONE
    ;

sentencia
    : PRINTF LPAREN cadena RPAREN SEMI
    | RETURN SEMI
    ;

cadena
    : DQUOTE caracter* DQUOTE
    ;

caracter
    : LETRA
    | SIMBOLO
    ;

IF : 'if';
PRINTF : 'printf';
RETURN : 'return';

LPAREN : '(';
RPAREN : ')';

LBRACE : '{';
RBRACE : '}';

SEMI : ';';

DQUOTE : '"';

ONE : '1';

LETRA : [a-zA-Z];

SIMBOLO : [!?.];

WS : [ \t\r\n]+ -> skip;