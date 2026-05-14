grammar MiAnalizador;

// ---------------- PARSER RULES ----------------

dsl
    : accion+ EOF
    ;

accion
    : 'accion' nombreAccion '{' comando+ '}'
    ;

nombreAccion
    : COMILLA identificador COMILLA
    ;

comando
    : 'moverArchivo' 'a' COMILLA ruta COMILLA
    | 'usarEscaneoProfundo'
    | 'retornar' 'resultado'
    | 'notificar' COMILLA mensaje COMILLA
    ;

identificador
    : LETRA (LETRA | DIGITO)*
    ;

ruta
    : caracter+
    ;

mensaje
    : caracter+
    ;

caracter
    : LETRA
    | DIGITO
    | '_'
    | '-'
    | '/'
    | '.'
    ;

// ---------------- LEXER RULES ----------------

COMILLA
    : '"'
    ;

LETRA
    : [a-zA-Z]
    ;

DIGITO
    : [0-9]
    ;

WS
    : [ \t\r\n]+ -> skip
    ;