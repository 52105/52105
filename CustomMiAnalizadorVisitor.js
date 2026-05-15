import MiAnalizadorVisitor from './MiAnalizadorVisitor.js';

export default class CustomMiAnalizadorVisitor extends MiAnalizadorVisitor {

    visitDsl(ctx) {

        let resultado = '';

        for (let accion of ctx.accion()) {
            resultado += this.visit(accion) + '\n';
        }

        return resultado;
    }

    visitAccion(ctx) {

        const nombre = ctx.nombreAccion().getText().replace(/"/g, '');

        let codigo = `function ${nombre}() {\n`;

        for (let cmd of ctx.comando()) {
            codigo += '   ' + this.visit(cmd) + '\n';
        }

        codigo += '}';

        return codigo;
    }

    visitComando(ctx) {

        const texto = ctx.getText();

        // usarEscaneoProfundo
        if (texto.includes('usarEscaneoProfundo')) {
            return 'console.log("Escaneo profundo activado");';
        }

        // retornar resultado
        if (texto.includes('retornarresultado')) {
            return 'return "resultado";';
        }

        // notificar
        if (texto.includes('notificar')) {

            const mensaje = texto.match(/notificar"([^"]+)"/);

            if (mensaje) {
                return `console.log("NOTIFICACION: ${mensaje[1]}");`;
            }
        }

        // moverArchivo
        if (texto.includes('moverArchivo')) {

            const ruta = texto.match(/a"([^"]+)"/);

            if (ruta) {
                return `console.log("Moviendo archivo a: ${ruta[1]}");`;
            }
        }

        return '// comando desconocido';
    }
}