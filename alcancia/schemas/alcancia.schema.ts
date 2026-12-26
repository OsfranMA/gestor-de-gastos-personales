import { z } from "zod";

//validación de todos los type.
export const validarTipoMovimiento = z.enum(['gasto', 'ingreso']);

export const validarTipoCategoria = z.enum(['Comida', 'Transporte', 'Hogar/Servicios', 'Salud/Estudio', 'Ocio/Gustos', 'Otros']);

export const categoriaSchema = z.union([validarTipoCategoria, z.literal('Ingreso')])

export const validarTipoNiveles = z.enum(['Novato', 'Aprendiz', 'Ahorrador', 'Constante', 'Estratega', 'Experto', 'Maestro', 'Élite', 'Leyenda', 'Gran Maestro de Finanzas']);

//validación de todos las interfaces.
export const movimientoSchema = z.object({
    id: z.string().uuid(),
    monto: z.number().positive(),
    categoria: categoriaSchema,
    tipo: validarTipoMovimiento,
    fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    nota: z.string().max(100).optional(),
})

export const progresoUsuarioSchema = z.object({
    rango: validarTipoNiveles,
    puntosConstantes: z.number().nonnegative(),
    nivelActual: z.number().int().min(1).max(10),
    imgNivelActual: z.string().min(1),
})

export const respaldoSchema = z.object({
    movimiento: z.array(movimientoSchema),
    progreso: progresoUsuarioSchema,
})