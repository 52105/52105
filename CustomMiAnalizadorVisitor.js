import MiAnalizadorVisitor from './MiAnalizador/MiAnalizadorVisitor.js';

export default class CustomMiAnalizadorVisitor extends MiAnalizadorVisitor {

    visitDsl(ctx) {
        return ctx.accion()
            .map(acc => this.visit(acc))
            .join('\n');
    }

    visitAccion(ctx) {

        const nombre = this.visit(ctx.nombreAccion());

        const comandos = ctx.comando()
            .map(cmd => this.visit(cmd))
            .join('\n');

        return `function ${nombre}() {
${comandos}
}`;
    }

    visitNombreAccion(ctx) {
        return ctx.identificador().getText();
    }

    visitComando(ctx) {
        return "// comando detectado";
    }
}