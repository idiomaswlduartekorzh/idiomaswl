# Tarifa de inscripción de clases

El 31 de octubre de 2026 se sustituyó la propuesta anterior de $99.000 por **$44.200 COP**, tras ajustar al alza una primera propuesta de $19.900. Esta tarifa corresponde al ingreso a clases con tutor, no a la creación gratuita de una cuenta ni a los simulacros. El ciclo de clases conserva su precio.

La preparación para **cualquier examen** suma **$99.000 COP** por acceso a la plataforma de preparación. Es un pago único por estudiante, aunque luego cambie de examen. El programa de idioma general no lleva ese adicional. La primera compra Esencial para un examen queda en $463.200 COP: $320.000 del ciclo, $44.200 de inscripción y $99.000 de plataforma. Los recursos y tipos de corrección disponibles varían según el examen; el cobro no promete que todas las pruebas tengan las mismas herramientas ni una cantidad ilimitada de revisiones humanas.

## Referencias y economía

- La [tabla oficial de Santo Tomás Bucaramanga para 2026](https://secretariageneral.usta.edu.co/media/attachments/2026/01/16/acuerdo-20---deroga-acuerdo-19.-dhos-pecuniarios.-23-12-2025.pdf) fija la inscripción del Instituto de Lenguas en $36.500 (página de «Tarifas del Instituto de Lenguas»). Nuestra tarifa queda $7.700 por encima de esa referencia. No se encontró una tabla pública comparable y vigente para todas las academias locales; no se afirma que sea menor que ellas.
- [Wompi publica](https://wompi.co/es/co/planes-tarifas/) una tarifa estándar de 2,65 % + $700 + IVA sobre la comisión por transacción exitosa. Sobre una primera compra Esencial de $364.200, el costo estimado de Wompi es aproximadamente $12.318. El valor real depende del plan, medio, acuerdo comercial y retenciones. La tarifa de inscripción no cubre necesariamente toda la comisión de compras grandes.
- En la primera compra Esencial para examen de $463.200, la misma fórmula da aproximadamente $15.439 de comisión Wompi. Los dos adicionales suman $143.200 antes de esa comisión y de los demás costos del servicio. Esto no equivale a utilidad neta.
- [Vercel Pro](https://vercel.com/docs/plans/pro-plan) tiene un cargo de plataforma de USD 20 al mes, con crédito de uso incluido, antes de impuestos y consumo adicional. La inscripción puede contribuir a pagarlo; no hay garantía de cobertura mensual sin volumen de ventas ni conciliación de costos.

## Regla versionada

- `enrollment-20261031-v1`: primera orden de clases pagada por el correo del estudiante, $44.200.
- Nuevo ciclo dentro de los 42 días siguientes al último pago aprobado de clases del mismo correo y ambiente: $0.
- Después de 42 días sin otro pago aprobado: $44.200. La fecha se calcula desde la aprobación registrada por el proveedor; una excepción por aplazamiento acordado requerirá atención manual.
- Un pedido pendiente no exime. Una orden abierta del mismo correo impide abrir otra hasta que se pague o expire; sus reintentos usan la misma referencia. Las órdenes anteriores conservan su monto y condiciones. Los estudiantes con un ciclo pagado antes de esta versión reciben continuidad si están dentro del plazo.
- `exam-platform-20261031-v1`: el primer curso de preparación para un examen cobra $99.000. Un curso anterior de examen pagado o una asignación WeLearn activa exime al mismo estudiante. Un curso de idioma general anterior no exime del pago de plataforma cuando el estudiante comienza a preparar un examen. El importe y la razón quedan congelados en la orden. Se usa el correo del estudiante como identidad comercial, al igual que en la regla de inscripción.
- La función de base de datos decide y congela importe, motivo, versión y pago previo bajo bloqueo por correo. Wompi verifica el total congelado de la orden. No se concede inscripción ni clases por un retorno del navegador sin aprobación verificada.

## Despliegue

Las migraciones `20261031172547_course_enrollment_fee.sql` y `20261031174346_course_exam_platform_fee.sql` ya se aplicaron en el proyecto Supabase canónico. La API nueva exige ambas versiones de tarifa y falla antes de abrir Wompi si falta alguna. Desplegar el código desde `main` y confirmar con una transacción Sandbox el total y la firma antes de una venta real.

## Renovación desde un pago anterior

La ruta `/renovacion` solicita nombre, correo y teléfono. Busca el último pago de clases por cualquiera de los tres datos y usa la coincidencia más completa. Si hay un empate entre estudiantes, solicita revisar los datos. Presenta solo el nombre del plan, el número de clases y el importe aplicable.

Para continuar con el plan, usa el importe del ciclo del último pago, separando las tarifas de inscripción y de plataforma registradas. Los cambios de intensidad usan el catálogo vigente. Ambos caminos congelan $0 de inscripción y de plataforma, permiten pagar por Wompi o por transferencia Bre-B y conservan la conciliación de órdenes. El canal de compra `/precios` sigue aplicando su regla habitual.

La búsqueda admite órdenes de clases aprobadas y consignaciones registradas con importe, plan y finalización confirmada. La migración `20261201150616_renewal_by_contact.sql` se aplicó en el proyecto canónico. Si el estudiante solo tiene un registro histórico de caja sin contacto y plan verificables, puede contactar al equipo por WhatsApp.


La transferencia muestra el importe, la referencia de la orden, el QR y la llave copiable. El aviso abre WhatsApp para que el estudiante adjunte el comprobante. El propietario confirma el abono en `/dashboard/admin/pagos/transferencias` con la referencia bancaria y el importe exacto. La confirmación acredita la orden una sola vez y usa el mismo historial y las mismas tareas de coordinación que los otros pagos de clases.

Para habilitar Bre-B en producción, el bucket privado `welearn-renewal-transfer` debe contener `bre-b.png` y `details.json`, con el campo `key` de la llave autorizada. La llave y la imagen quedan fuera del repositorio. La prueba local puede mostrar el flujo con una llave ficticia al iniciar la aplicación con `COURSE_RENEWAL_BANK_DEMO=true`.


La migración `20261201154754_renewal_retry_window.sql` reserva el plan y el importe de las nuevas órdenes de renovación durante 15 minutos. Una orden Bre-B se puede cancelar desde el navegador que la creó o desde la cuenta asociada si el estudiante todavía no transfirió. Si reportó el pago por error, la cancelación retira el aviso y permite volver a elegir inmediatamente. Los pagos pendientes de confirmación por Wompi mantienen el bloqueo. Los enlaces de Wompi emitidos antes del cambio conservan su vencimiento firmado.

Una persona que sí transfirió puede reportar el comprobante después del vencimiento, dentro de la ventana de siete días. El equipo confirma el abono sin reabrir el cobro. El entorno local puede mostrar el QR bancario original si `COURSE_RENEWAL_BANK_DEMO_QR_PATH` apunta al archivo suministrado por WeLearn. Los mensajes y acciones de esa orden siguen siendo de prueba.

## Transferencias en la inscripción de clases

En `/precios` se puede elegir Wompi o Bre-B después de aceptar el reglamento y completar los datos. Ambos medios muestran el mismo total, incluidas las tarifas vigentes que correspondan. La opción Bre-B abre la orden con el QR original de Bancolombia y la llave copiable. Los abonos se verifican en el mismo panel de transferencias que las renovaciones.

Las nuevas órdenes reservan el importe durante 15 minutos. Si el estudiante eligió Bre-B por error y aún no transfirió, puede cancelar y volver al mismo plan para elegir un medio de pago. Una transacción de Wompi pendiente o un abono reportado siguen en revisión después de vencer la reserva.

## Controles de pago de clases

- **Wompi.** El servidor verifica la firma de los eventos y obtiene de la API del proveedor la referencia, importe, moneda y estado. Solo asocia la transacción con una orden Wompi que coincida. Una respuesta temporalmente fallida activa [los reintentos de Wompi](https://docs.wompi.co/docs/colombia/eventos/#manejar-un-evento). Una vez verificada la relación entre la orden y la transacción, la cola interna conserva el trabajo de conciliación pendiente.
- **Bre-B.** El reporte o la captura de WhatsApp sirven como aviso. Para confirmar el pago, una cuenta propietaria debe cotejar el abono y la referencia en el extracto, registrar el importe exacto y marcar la verificación. Una referencia bancaria confirmada se acredita una sola vez. El QR se guarda en un bucket privado y lo entrega el servidor a la sesión que tiene acceso a la orden.
- **Pagos duplicados y anulaciones.** La base de datos conserva el movimiento confirmado, deja para revisión un segundo abono al mismo ciclo y retiene los envíos pendientes de órdenes en revisión. El panel de transferencias muestra las órdenes que requieren conciliación. Una anulación posterior puede requerir revisar accesos o clases ya entregadas.
- **Renovación.** Para mantener la búsqueda sin código de correo, una coincidencia única sigue mostrando el plan, número de clases e importe. Esto no verifica la identidad. Una búsqueda nueva no recupera la orden abierta de otro navegador. La cuenta asociada conserva su acceso a la orden.
