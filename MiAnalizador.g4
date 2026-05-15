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
    : ID
    ;

ruta
    : contenido+
    ;

mensaje
    : contenido+
    ;

contenido
    : ID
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

ID
    : [a-zA-Z] [a-zA-Z0-9_]*
    ;

DIGITO
    : [0-9]
    ;

WS
    : [ \t\r\n]+ -> skip
    ;