---
lang: es
title: Integración bidireccional de servicio con SAP Business One
tag: "ALQUILER DE EQUIPOS DE TI   INTEGRACIÓN CON ERP"
summary: Una empresa colombiana que alquila equipos de tecnología a otras empresas quería una sola mesa de servicio para todas las solicitudes de soporte, mientras algunos de los usuarios que atendían ese trabajo solo tenían acceso a SAP Business One. Construimos una integración bidireccional con n8n que mantiene sincronizados los casos, las tareas y los datos de los equipos, sin copiar nada a mano.
cover: /work/sap-business-one-service-integration/cover.svg
client: "Confidencial (empresa de alquiler de equipos de TI en Colombia)"
industry: Servicios de TI · Alquiler de Equipos
services: Integración de Sistemas, Automatización de Procesos
period: May-Dic 2026
team: Arquitecto de Automatización
tools: n8n, SAP Business One Service Layer, Supabase
year: 2026
order: 7
featured: false
draft: false
context:
  body: >
    La empresa recibe solicitudes de soporte por su portal, correo, teléfono,
    WhatsApp y Microsoft Teams, y su mesa de servicio las registra todas en un
    sistema de gestión de casos. El trabajo operativo ocurre en SAP Business
    One, donde técnicos y otros usuarios atienden las llamadas de servicio, y
    algunos de esos usuarios no tienen acceso a la mesa de servicio. La empresa
    necesitaba centralizar cada solicitud en la mesa de servicio y conservar la
    trazabilidad y el control del trabajo en SAP. Esto implicaba crear una
    llamada de servicio en SAP por cada caso nuevo y mantener alineados los
    estados, los técnicos, las tareas y los cierres en ambos sistemas hasta que
    el caso se cerrara.
solution:
  intro: >
    Construimos e instalamos una integración con n8n en el ambiente del
    propio cliente. Supabase guarda la relación entre registros, el trabajo
    pendiente y una bitácora completa de cada paso.
  features:
    - title: "Sincronización bidireccional de casos y tareas"
      body: >
        Los casos nuevos y editados crean o actualizan llamadas de servicio en
        SAP, en cuatro tipos de caso. La integración revisa SAP cada minuto en
        busca de cambios. Cualquiera de los dos equipos puede crear, editar,
        reasignar o cerrar una tarea, y el otro sistema lo refleja.
    - title: "Solo lo que cambió"
      body: >
        Cada registro guarda una copia de su último estado sincronizado, de
        modo que entre los sistemas solo viajan los cambios reales. Esto evita
        bucles de sincronización e impide que un sistema sobrescriba datos más
        recientes en el otro.
    - title: "Datos del equipo completados automáticamente"
      body: >
        El caso de la mesa de servicio se completa desde SAP con la referencia
        del equipo, sus partes, su historial de servicio y su garantía, para
        que los agentes vean la misma información que los técnicos.
    - title: "Reintentos, recuperación y alertas"
      body: >
        Las actualizaciones que fallan en SAP se reintentan automáticamente,
        una revisión de respaldo cada 15 minutos recupera los casos cuyo aviso
        nunca llegó, y un monitor envía un correo al equipo cuando algo falla.
results:
  intro: >
    La integración funciona en el ambiente de producción de SAP del cliente
    desde el 15 de diciembre de 2026. La mesa de servicio y los técnicos
    trabajan cada uno en su propio sistema, y ninguno tiene que copiar los
    datos de los casos al otro.
stats:
  - { value: "4", label: "Tipos de caso sincronizados en ambos sentidos" }
  - { value: "281", label: "Escenarios de prueba exitosos antes del lanzamiento" }
gallery:
  - src: /work/sap-business-one-service-integration/architecture.svg
    caption: "La mesa de servicio y SAP Business One se sincronizan mediante n8n, y Supabase guarda la bitácora y el monitoreo."
---

## La situación

Una empresa colombiana que alquila equipos de tecnología a otras empresas quería que su mesa de servicio fuera el punto central de entrada de todas las solicitudes de soporte. Las solicitudes llegan por un portal, correo, teléfono, WhatsApp y Microsoft Teams, y la mesa de servicio registra cada una como requerimiento, incidente, problema o cambio.

Los técnicos hacen su trabajo en SAP Business One, y algunas de las personas que trabajan ahí no tienen acceso a la mesa de servicio. Por eso, cada caso necesitaba una llamada de servicio correspondiente en SAP, y cada cambio posterior, desde un nuevo técnico hasta una nueva tarea o un cierre, tenía que reflejarse en ambos sistemas. La empresa necesitaba mantener el control de la operación en SAP y darle a la mesa de servicio una vista actualizada de cada caso.

## Lo que construimos

Conectamos la mesa de servicio y SAP Business One mediante n8n, usando la API REST de SAP Service Layer. Los casos pasan de la mesa de servicio a SAP cuando la mesa de servicio envía un aviso, y la integración revisa SAP cada minuto en busca de cambios en el sentido contrario. También completa cada caso de la mesa de servicio con los datos del equipo, sus partes, su historial y su garantía desde SAP.

Guardamos la relación entre los registros en la base de datos de Supabase del propio cliente. Para cada caso, la integración recuerda lo último que envió y transfiere solo las diferencias, lo que evita que los dos sentidos se devuelvan actualizaciones entre sí. Las tareas se pueden crear, editar, reasignar y cerrar desde cualquier lado; si ambos lados editan la misma tarea antes de que se sincronice, se conserva la versión de la mesa de servicio.

Cuando SAP rechaza una solicitud o no está disponible, la integración reintenta automáticamente. Después del lanzamiento agregamos una revisión de respaldo que corre cada 15 minutos y reenvía los casos cuyo aviso de la mesa de servicio no llegó. Un monitor aparte revisa la integración y envía alertas por correo, y cada paso queda registrado en una bitácora que TI puede consultar por caso.

Antes del lanzamiento, el cliente realizó dos rondas de pruebas de aceptación, y los últimos dos días de pruebas de tareas terminaron con 281 escenarios exitosos. Entregamos la integración con una guía de uso, documentación técnica y un manual de operación.

## El resultado

La integración salió a producción en SAP el 15 de diciembre de 2026, después de que el cliente la aprobara. La mesa de servicio mantiene un solo punto de entrada para las solicitudes, los técnicos siguen trabajando en SAP, y los cambios de casos y tareas pasan de un sistema al otro sin copiarlos a mano. TI puede rastrear cualquier caso en la bitácora de la integración.
