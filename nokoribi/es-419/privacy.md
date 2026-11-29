---
layout: nokoribi-legal
lang: es-419
section: privacy
title: "Política de privacidad"
heading_id: "politica-de-privacidad"
updated_label: "Última actualización: 8 de octubre de 2026"
---

<details class="legal-toc" markdown="block">
<summary>Índice</summary>

* TOC
{:toc}

</details>

## Introducción

Nokoribi (“la app”) respeta tu privacidad y se compromete a proteger tu información personal. Esta Política de privacidad explica qué información recopilamos y cómo la usamos.

## Información que recopilamos

### Datos del perfil

La app requiere los siguientes datos para crear tu perfil:

- Apodo
- Fecha de nacimiento
- Género
- Fecha objetivo personalizada, si la estableces

Estos datos se guardan en tu dispositivo y en Firebase Firestore, incluso en el modo individual. Mientras mantengas un vínculo con tu pareja en la app, también se guarda un perfil compartido.

### Autenticación anónima de Firebase
{: #firebase-anonymous-authentication-1}

La app usa la autenticación anónima de Firebase y no te pide que registres un correo electrónico ni una contraseña. Se genera un identificador de usuario anónimo con el que la app guarda y recupera tu perfil, tus registros de texto, tus preferencias y tus fechas importantes. El identificador también se usa para compartir datos mientras mantengas un vínculo con tu pareja. El almacenamiento y la recuperación dependen de la versión de la app y de las condiciones que se describen a continuación. La app no ofrece la opción Iniciar sesión con Apple.

### Información de uso y análisis

La app usa Firebase Analytics para entender cómo se utiliza y mejorar sus funciones y su calidad. Firebase Analytics recopila la siguiente información:

- Eventos de interacción, como la apertura de la app, la finalización de la configuración inicial, el uso de funciones y el resultado del proceso de compra
- Información técnica, como la versión de la app, el tipo de dispositivo y el sistema operativo
- Un identificador anónimo generado para cada instalación de la app
- La región aproximada deducida de la dirección IP

No enviamos a Firebase Analytics apodos, fechas de nacimiento, género, identificadores de usuario de Firebase (UID), identificadores de pareja, UID de la persona vinculada, códigos de invitación, textos de listas de deseos o de tareas compartidas, comentarios, títulos o fechas de aniversarios, fotos ni ningún otro contenido que puedas escribir libremente. La información que recopila Firebase Analytics no se usa para personalizar anuncios.

Cuando eliminas tu cuenta, la app restablece el identificador de Analytics guardado en tu dispositivo. Es posible que la información ya enviada se conserve conforme a las prácticas de retención de datos de Google. Para más información, consulta la [Política de Privacidad de Google](https://policies.google.com/privacy).

### Datos de la lista de deseos

A partir de la versión 1.12, el texto de los deseos y de los registros de logros que creas en la app se guarda en tu dispositivo y en Firebase Firestore. Estos registros incluyen títulos, fechas límite, categorías, fechas de realización y comentarios. En el modo individual, se guardan en tu espacio personal. Mientras tengas un vínculo con tu pareja, los registros se guardan en un espacio compartido y se comparten con la persona vinculada en ese momento. La Línea de recuerdos usa estos textos para mostrar los deseos cumplidos. El almacenamiento de texto en línea no incluye las fotos de logros guardadas en tu dispositivo.

En la versión 1.11 y las anteriores, el modo individual no permite guardar en línea los registros de texto en un espacio personal. Cuando mantienes un vínculo con tu pareja, los registros de texto se comparten a través de Firebase Firestore.

### Preferencias de usuario

A partir de la versión 1.12, el tema que eliges, la unidad de la cuenta regresiva y la vista de fechas importantes que seleccionas se guardan en tu dispositivo y en tu espacio privado de Firebase Firestore. En la versión 1.11 y las anteriores, estas preferencias no se guardan en línea en un espacio privado. La app consulta con Apple si tienes derecho a usar Pro.

### Tareas compartidas

Los títulos, el estado de finalización y el orden de las tareas compartidas se guardan en Firebase Firestore en una lista asociada al vínculo actual. No se crea una copia de seguridad personal de esa lista.

### Configuración y fotos de la pantalla de inicio previstas para la versión 1.18

El estilo de la pantalla de inicio (Moderno o Clásico), la foto elegida, su posición y el nivel de zoom se guardan en un espacio dedicado de tu dispositivo, por separado del color del tema. Si eliges una foto propia para la pantalla de inicio, también permanece solo en tu dispositivo. No se sube a Firebase Firestore ni a Firebase Storage, no se comparte con tu pareja ni se sincroniza en línea. Ni esta configuración ni las fotos de inicio se pueden recuperar en línea. Que se guarden solo en el dispositivo no garantiza que se excluyan de las copias de seguridad o transferencias del sistema operativo. Tampoco se garantiza que se puedan recuperar por esos medios.

La configuración de inicio y tu foto de inicio se conservan cuando deshaces el vínculo y se eliminan de tu dispositivo cuando eliminas tu cuenta. Necesitas Pro para elegir o cambiar una foto propia, pero una foto que ya hayas aplicado no se elimina por el solo hecho de que venza tu acceso a Pro.

### Datos de fechas importantes

Los títulos, las fechas y la información de las imágenes de portada de las fechas importantes creadas en la app se guardan en Firebase Firestore y Firebase Storage, tanto para las fechas personales como para las compartidas. Solo quien creó una fecha personal puede acceder a ella. Las fechas compartidas están disponibles para la pareja vinculada en ese momento. Esta información se usa para mostrar, editar y guardar las fechas importantes y para que puedas editarlas junto con tu pareja.

### Datos de fotos

Las fotos que adjuntas a los registros de logros normalmente se guardan solo en tu dispositivo. Si activas la opción de compartir fotos en línea, solo las fotos de logros que elijas compartir se guardarán en Firebase Storage. Los metadatos, como el estado de uso compartido, se guardan en Firebase Firestore. Las imágenes de portada de las fechas importantes se guardan en Firebase Storage tanto para las fechas personales como para las compartidas. La persona con la que mantienes el vínculo puede ver en línea las fotos compartidas y las imágenes de portada de las fechas compartidas.

### Reportes de fotos compartidas

Si reportas una foto que compartió tu pareja, guardamos en Firebase Firestore información como el identificador de la foto reportada, el del elemento de la lista de deseos, los identificadores anónimos de los usuarios, la fecha y el estado del reporte. Usamos esta información para ocultar la foto reportada de tu pantalla, revisar las fotos compartidas con contenido inapropiado y operar el servicio de forma segura.

### Información publicitaria

La app usa Google AdMob para mostrar anuncios. AdMob puede recopilar la siguiente información para personalizar la publicidad:

- Identificadores del dispositivo
- Dirección IP
- Información sobre impresiones de anuncios y clics

Para más información, consulta la [Política de Privacidad de Google](https://policies.google.com/privacy).

### Transparencia en el rastreo de apps
{: #app-tracking-transparency-1}

En iOS 14.5 y versiones posteriores, podemos pedirte permiso para el rastreo con el fin de personalizar los anuncios. El permiso es opcional y la app funciona normalmente si lo rechazas.

## Cómo usamos la información

La información recopilada se usa para:

- Guardar tu perfil, tus registros de texto y tus preferencias, y recuperar los datos guardados cuando te autenticas con el mismo identificador anónimo.
- Compartir datos con tu pareja en el modo de pareja.
- Mostrar, editar y guardar fechas importantes y permitir que las edites junto con tu pareja.
- Permitir que se compartan fotos en línea, gestionar los reportes y revisar las fotos compartidas con contenido inapropiado.
- Analizar el uso de la app y mejorar sus funciones y su calidad.
- Mostrar y optimizar anuncios.

## Divulgación a terceros

La app usa servicios de terceros como Firebase, Google Analytics y Google AdMob para la autenticación, el almacenamiento y la sincronización de datos (incluidas las fechas importantes), el uso compartido de fotos en línea, el análisis del uso de la app y la publicidad. Estos servicios pueden tratar la información según sus respectivas políticas de privacidad. La app no vende tu información personal ni la divulga a terceros para fines distintos de los descritos, salvo cuando lo exige la ley.

## Compras dentro de la app

La app ofrece suscripciones y una opción de pago único para acceder a las funciones Pro. Apple procesa la información de pago. La app no la recopila directamente.

## Recuperación de datos, desvinculación y eliminación de la cuenta

A continuación se describe cómo funcionan la recuperación de los registros de texto y las preferencias guardadas, la transferencia de los registros de texto y la eliminación de datos a partir de la versión 1.12.

Para recuperar datos en línea debes autenticarte con el mismo identificador anónimo y los datos deben estar guardados en el servidor. La app no ofrece un inicio de sesión para recuperar datos en un dispositivo nuevo. Los cambios sin enviar y las fotos de logros guardadas solo en tu dispositivo no pueden recuperarse en línea en un dispositivo vacío. Si una transferencia del sistema operativo conserva tanto los archivos de las fotos como las referencias que les corresponden, la app los mantiene. Esto no garantiza que la transferencia del sistema operativo se complete ni que se pueda recuperar la autenticación.

Al deshacer el vínculo, los textos compartidos de la lista de deseos y de los logros se conservan en modo de solo lectura. Cuando cada persona se conecta, la app transfiere esos textos a su espacio personal. Las tareas compartidas, las fechas importantes compartidas y sus portadas quedan sujetas a eliminación, y las fotos compartidas dejan de estar disponibles para su visualización. Deshacer el vínculo por sí solo no elimina las fechas importantes personales, sus portadas ni las fotos de logros guardadas en tu dispositivo.

Al eliminar tu cuenta, la app elimina tu perfil en la nube, tus textos personales, tus preferencias, tus registros de transferencia y tus fechas importantes personales con sus portadas. Después elimina tu cuenta de autenticación y tus datos personales del dispositivo. El texto compartido se conserva para que se transfiera a la persona con la que tenías el vínculo. Incluye el identificador anónimo de quien hizo la contribución original.

Se conserva un registro de la cuenta eliminada asociado a tu identificador anónimo para impedir que se vuelvan a crear datos para esa cuenta. Durante la eliminación se conserva información como el destino anterior de los datos compartidos, para que el proceso pueda reanudarse. Una vez completada la eliminación, solo se conserva un registro mínimo que no contiene textos, preferencias ni el destino de los datos compartidos.

Si la eliminación se interrumpe, puedes volver a intentarlo. Solo se da por terminada cuando se han borrado correctamente los datos del dispositivo. Si falla la eliminación de datos compartidos, es posible que queden datos en línea. Poner fin al acceso compartido no implica el borrado físico de los datos en todos los espacios de almacenamiento.

## Privacidad de menores

La app no recopila a sabiendas información personal de menores de 13 años.

## Cambios en esta política

Esta Política de privacidad puede actualizarse cuando sea necesario. Anunciaremos en esta página los cambios importantes.

## Contacto

Si tienes preguntas o inquietudes sobre tu privacidad, escríbenos al siguiente correo electrónico.

📧 **[techgamelife.net@gmail.com](mailto:techgamelife.net@gmail.com)**
