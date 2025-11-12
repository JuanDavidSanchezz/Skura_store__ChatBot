
// Objeto con todas las respuestas del chatbot
const responses = {
    // Saludos
    "hola": "¡Hola! 😊 Bienvenid@ a SKURA Store. ¿En qué puedo ayudarte hoy?",
    "buenos días": "¡Buenos días! ☀️ ¿Cómo puedo asistirte?",
    "buenas tardes": "¡Buenas tardes! 🌸 ¿En qué te puedo ayudar?",
    "buenas noches": "¡Buenas noches! 🌙 ¿Qué necesitas?",

    // 1. ¿Qué es Skura Store?
    "qué es skura": "¡Bienvenid@ a Skura Store! 🌸\n\nSomos tu tienda especializada en cuidado de la piel y belleza.\n\nAquí encontrarás:\n• Productos para skincare\n• Jabones artesanales\n• Maquillaje\n• Kits de cuidado facial\n\n¿Qué te gustaría ver primero?",
    "que es skura": "¡Bienvenid@ a Skura Store! 🌸\n\nSomos tu tienda especializada en cuidado de la piel y belleza.\n\nAquí encontrarás:\n• Productos para skincare\n• Jabones artesanales\n• Maquillaje\n• Kits de cuidado facial\n\n¿Qué te gustaría ver primero?",
    "qué venden": "¡Bienvenid@ a Skura Store! 🌸\n\nSomos tu tienda especializada en cuidado de la piel y belleza.\n\nAquí encontrarás:\n• Productos para skincare\n• Jabones artesanales\n• Maquillaje\n• Kits de cuidado facial\n\n¿Qué te gustaría ver primero?",
    "que venden": "¡Bienvenid@ a Skura Store! 🌸\n\nSomos tu tienda especializada en cuidado de la piel y belleza.\n\nAquí encontrarás:\n• Productos para skincare\n• Jabones artesanales\n• Maquillaje\n• Kits de cuidado facial\n\n¿Qué te gustaría ver primero?",
    "qué es skura store": "¡Bienvenid@ a Skura Store! 🌸\n\nSomos tu tienda especializada en cuidado de la piel y belleza.\n\nAquí encontrarás:\n• Productos para skincare\n• Jabones artesanales\n• Maquillaje\n• Kits de cuidado facial\n\n¿Qué te gustaría ver primero?",
    "que es skura store": "¡Bienvenid@ a Skura Store! 🌸\n\nSomos tu tienda especializada en cuidado de la piel y belleza.\n\nAquí encontrarás:\n• Productos para skincare\n• Jabones artesanales\n• Maquillaje\n• Kits de cuidado facial\n\n¿Qué te gustaría ver primero?",

    // Productos específicos
    "productos": "¡Bienvenid@ a Skura Store! 🌸 Aquí tienes nuestros productos con precios aproximados en COP:\n\n1. 💆‍♀️ Skincare (desde $35,000)\n2. 🧼 Jabones artesanales (desde $12,000)\n3. 💄 Maquillaje (desde $25,000)\n4. 🎁 Kits de cuidado facial (desde $65,000)\n\n¿Sobre qué categoría te gustaría más información?",
    "producto": "¡Bienvenid@ a Skura Store! 🌸 Aquí tienes nuestros productos con precios aproximados en COP:\n\n1. 💆‍♀️ Skincare (desde $35,000)\n2. 🧼 Jabones artesanales (desde $12,000)\n3. 💄 Maquillaje (desde $25,000)\n4. 🎁 Kits de cuidado facial (desde $65,000)\n\n¿Sobre qué categoría te gustaría más información?",
    "skincare": "💆‍♀️ Línea de Skincare (precios aproximados en COP):\n\n• Limpiador facial: $35,000\n• Tónico facial: $42,000\n• Crema hidratante: $48,000\n• Serum facial: $55,000\n• Protector solar: $52,000\n\n¿Te gustaría más detalles de algún producto o ver promociones?",
    "jabones": "🧼 Jabones Artesanales (precios aproximados en COP):\n\n• Jabón de carbón activado: $12,000\n• Jabón de avena y miel: $12,000\n• Jabón de té verde: $12,000\n• Jabón de coco y vainilla: $15,000\n• Jabón exfoliante: $15,000\n\n¿Te interesa alguno en especial?",
    "maquillaje": "💄 Línea de Maquillaje (precios aproximados en COP):\n\n• Base de maquillaje: $65,000\n• Labial mate: $25,000\n• Rubor en crema: $28,000\n• Paleta de sombras: $45,000\n• Máscara de pestañas: $32,000\n\n¿Qué producto te gustaría conocer mejor?",
    "kits": "🎁 Kits de Cuidado Facial (precios aproximados en COP):\n\n• Kit básico (limpieza + hidratación): $65,000\n• Kit anti-edad: $120,000\n• Kit para piel grasa: $95,000\n• Kit para piel seca: $95,000\n• Kit viajero: $85,000\n\n¿Te gustaría más información de algún kit en particular?",

    // 2. Precios
    "precio": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",
    "precios": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",
    "cuánto cuesta": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",
    "cuanto cuesta": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",
    "cuánto cuestan": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",
    "cuanto cuestan": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",
    "cuales son los precios": "💲 Aquí tienes un resumen de nuestros precios aproximados en COP:\n\n• 🧼 Jabones artesanales: desde $12,000\n• 💆‍♀️ Productos de skincare: desde $35,000\n• 💄 Maquillaje: desde $25,000\n• 🎁 Kits de cuidado facial: desde $65,000\n\n¿De qué categoría te gustaría más información?",

    // 3. Cómo hacer un pedido
    "hacer pedido": "¡Hacer tu pedido es fácil! Solo debes:\n\n1. Elegir el producto\n2. Enviar tu nombre y ciudad\n3. Confirmar el medio de pago\n\n¿Deseas que te ayude a hacer tu pedido ahora? Responde 'Sí' o 'No por ahora'",
    "cómo pedir": "¡Hacer tu pedido es fácil! Solo debes:\n\n1. Elegir el producto\n2. Enviar tu nombre y ciudad\n3. Confirmar el medio de pago\n\n¿Deseas que te ayude a hacer tu pedido ahora? Responde 'Sí' o 'No por ahora'",
    "como pedir": "¡Hacer tu pedido es fácil! Solo debes:\n\n1. Elegir el producto\n2. Enviar tu nombre y ciudad\n3. Confirmar el medio de pago\n\n¿Deseas que te ayude a hacer tu pedido ahora? Responde 'Sí' o 'No por ahora'",
    "quiero pedir": "¡Hacer tu pedido es fácil! Solo debes:\n\n1. Elegir el producto\n2. Enviar tu nombre y ciudad\n3. Confirmar el medio de pago\n\n¿Deseas que te ayude a hacer tu pedido ahora? Responde 'Sí' o 'No por ahora'",
    "sí": "¡Okey, te contactaré para ayudarte! 😊 Un asesor se comunicará contigo pronto.",
    "si": "¡Okey, te contactaré para ayudarte! 😊 Un asesor se comunicará contigo pronto.",
    "no por ahora": "¡Perfecto! Cuando estés list@, aquí estaré para ayudarte 😊",

    // 4. Envíos y domicilios
    "envío": "🚚 Realizamos envíos a todo Colombia con los siguientes tiempos:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",
    "envios": "🚚 Realizamos envíos a todo Colombia con los siguientes tiempos:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",
    "domicilio": "🏠 Realizamos envíos a todo Colombia con los siguientes tiempos:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",
    "domicilios": "🏠 Realizamos envíos a todo Colombia con los siguientes tiempos:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",
    "hacen envíos": "🚚 ¡Sí, realizamos envíos a todo el país!\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",
    "hacen domicilios": "🏠 ¡Sí, realizamos envíos a todo el país!\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",
    "envíos": "🚚 Realizamos envíos a todo Colombia con los siguientes tiempos:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?",

    // 5. Formas de pago
    "métodos de pago": "Aceptamos los siguientes métodos de pago:\n\n• Nequi\n• Bancolombia\n• Transferencia\n• Pago contra entrega (según zona)\n\n¿Con cuál método deseas pagar?",
    "pago": "Aceptamos los siguientes métodos de pago:\n\n• Nequi\n• Bancolombia\n• Transferencia\n• Pago contra entrega (según zona)\n\n¿Con cuál método deseas pagar?",
    "pagos": "Aceptamos los siguientes métodos de pago:\n\n• Nequi\n• Bancolombia\n• Transferencia\n• Pago contra entrega (según zona)\n\n¿Con cuál método deseas pagar?",
    "cómo pagar": "Aceptamos los siguientes métodos de pago:\n\n• Nequi\n• Bancolombia\n• Transferencia\n• Pago contra entrega (según zona)\n\n¿Con cuál método deseas pagar?",
    "como pagar": "Aceptamos los siguientes métodos de pago:\n\n• Nequi\n• Bancolombia\n• Transferencia\n• Pago contra entrega (según zona)\n\n¿Con cuál método deseas pagar?",

    // 6. Tiempo de entrega - Respuesta directa
    "tiempo_entrega": "⏱️ Tiempos de entrega:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24–48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2–5 días hábiles\n\n¿Te gustaría hacer un pedido o necesitas más información?",
    
    // Preguntas específicas con respuestas directas
    "¿cuál es la demora de entrega de mi pedido?": "tiempo_entrega",
    "cuánto tarda en llegar mi pedido": "tiempo_entrega",
    "cuanto tarda en llegar mi pedido": "tiempo_entrega",
    "demora de entrega": "tiempo_entrega",
    "cuál es la demora": "tiempo_entrega",
    
    // Redirecciones a la respuesta de tiempo de entrega
    "cuándo llega mi pedido": "tiempo_entrega",
    "cuando llega mi pedido": "tiempo_entrega",
    "tiempo entrega de mi pedido": "tiempo_entrega",
    "demora": "tiempo_entrega",
    "tiempo de entrega de mi pedido": "tiempo_entrega",
    "cuánto demora en llegar mi pedido": "tiempo_entrega",
    "cuanto demora en llegar mi pedido": "tiempo_entrega",
    "cuánto tarda": "tiempo_entrega",
    "cuanto tarda": "tiempo_entrega",
    "tiempo de entrega": "tiempo_entrega",
    "tiempo entrega": "tiempo_entrega",
    "plazo de entrega": "tiempo_entrega",
    "días de entrega": "tiempo_entrega",
    
    // Respuestas para botones de preguntas rápidas
    "ver productos": "¡Claro! Aquí están nuestras categorías de productos:\n\n1. 💆‍♀️ Skincare\n2. 🧼 Jabones artesanales\n3. 💄 Maquillaje\n4. 🎁 Kits de cuidado facial\n\n¿Sobre cuál categoría te gustaría más información?",
    "hacer pedido": "¡Hacer tu pedido es fácil! Solo necesito que me indiques:\n\n1. El producto que deseas\n2. Tu nombre completo\n3. Tu ciudad\n4. Método de pago\n\n¿Te gustaría que te ayude con el pedido ahora?",
    "precios": "💲 Aquí tienes un resumen de precios:\n\n• Jabones artesanales: desde $12,000\n• Productos de skincare: desde $35,000\n• Maquillaje: desde $25,000\n• Kits de cuidado facial: desde $65,000\n\n¿De qué producto te gustaría saber más?",
    "promociones": "✨ ¡Tenemos estas ofertas especiales! ✨\n\n• 2x1 en jabones los martes\n• 15% de descuento en tu primera compra con el código BIENVENIDO15\n• Kit viajero con 20% de descuento\n• Envío gratis en compras superiores a $150,000\n\n¿Te interesa alguna de estas promociones?",
    "sí, conectar": "¡Perfecto! Un asesor se pondrá en contacto contigo en los próximos minutos. Mientras tanto, ¿hay algo más en lo que pueda ayudarte?",
    "seguir con el bot": "¡Perfecto! Estoy aquí para ayudarte. ¿En qué más puedo asistirte?",
    "piel seca": "Para piel seca te recomiendo nuestro Kit Hidratación Intensa que incluye:\n• Limpiador hidratante\n• Tónico sin alcohol\n• Crema hidratante rica en ácido hialurónico\n• Mascarilla de noche\n\n¿Te gustaría más información o ver el precio?",
    "piel grasa": "Para piel grasa te recomiendo nuestro Kit Piel Libre de Brillo que incluye:\n• Gel limpiador purificante\n• Tónico astringente\n• Crema ligera oil-free\n• Mascarilla de arcilla\n\n¿Te gustaría más información o ver el precio?",
    "manchas": "Para manchas te recomiendo nuestro Kit Iluminador que incluye:\n• Sérum con vitamina C\n• Crema despigmentante\n• Protector solar con color\n• Mascarilla iluminadora\n\n¿Te gustaría más información o ver el precio?",
    "acné": "Para acné te recomiendo nuestro Kit Anti-Imperfecciones que incluye:\n• Gel limpiador con ácido salicílico\n• Tónico regulador\n• Crema matificante\n• Tratamiento localizado\n\n¿Te gustaría más información o ver el precio?",
    "anti-edad": "Para prevención de signos de la edad te recomiendo nuestro Kit Anti-Edad que incluye:\n• Sérum con retinol\n• Contorno de ojos\n• Crema nutritiva con ácido hialurónico\n• Mascarilla reafirmante\n\n¿Te gustaría más información o ver el precio?",

    // 7. Promociones y ofertas
    "promoción": "✨ ¡Tenemos estas ofertas especiales!\n\n• 2x1 en jabones los martes\n• 15% de descuento en tu primera compra con el código BIENVENIDO15\n• Kit viajero con 20% de descuento\n• Envío gratis en compras superiores a $150,000\n\n¿Te interesa alguna de estas promociones?",
    "promociones": "✨ ¡Sí! Aquí tienes nuestras promociones actuales:\n\n• 🧼 2x1 en jabones artesanales todos los martes\n• 🎁 15% de descuento en tu primera compra (código: BIENVENIDO15)\n• ✈️ Kit viajero con 20% de descuento\n• 🚚 Envío gratis en compras superiores a $150,000\n• 🎉 Descuentos por compras al por mayor\n\n¿Te gustaría más información sobre alguna de estas ofertas?",
    "ofertas": "✨ ¡Sí! Aquí tienes nuestras ofertas actuales:\n\n• 🧼 2x1 en jabones artesanales todos los martes\n• 🎁 15% de descuento en tu primera compra (código: BIENVENIDO15)\n• ✈️ Kit viajero con 20% de descuento\n• 🚚 Envío gratis en compras superiores a $150,000\n• 🎉 Descuentos por compras al por mayor\n\n¿Te gustaría más información sobre alguna de estas ofertas?",
    "descuentos": "✨ ¡Sí! Aquí tienes nuestras ofertas actuales:\n\n• 🧼 2x1 en jabones artesanales todos los martes\n• 🎁 15% de descuento en tu primera compra (código: BIENVENIDO15)\n• ✈️ Kit viajero con 20% de descuento\n• 🚚 Envío gratis en compras superiores a $150,000\n• 🎉 Descuentos por compras al por mayor\n\n¿Te gustaría más información sobre alguna de estas ofertas?",
    "tienen promociones": "✨ ¡Sí! Aquí tienes nuestras promociones actuales:\n\n• 🧼 2x1 en jabones artesanales los días martes\n• 🎁 15% de descuento en tu primera compra (código: BIENVENIDO15)\n• ✈️ Kit viajero con 20% de descuento\n• 🚚 Envío gratis en compras superiores a $150,000\n• 🎉 Descuentos especiales por compras al por mayor\n\n¿Te gustaría más información sobre alguna de estas ofertas?",
    "tienen ofertas": "✨ ¡Sí! Aquí tienes nuestras ofertas actuales:\n\n• 🧼 2x1 en jabones artesanales los días martes\n• 🎁 15% de descuento en tu primera compra (código: BIENVENIDO15)\n• ✈️ Kit viajero con 20% de descuento\n• 🚚 Envío gratis en compras superiores a $150,000\n• 🎉 Descuentos especiales por compras al por mayor\n\n¿Te gustaría más información sobre alguna de estas ofertas?",
    "código de descuento": "🎁 ¡Claro! Aquí tienes códigos de descuento activos:\n\n• BIENVENIDO15 - 15% de descuento en tu primera compra\n• SKURA10 - 10% de descuento en tu segunda compra\n• KIT20 - 20% de descuento en kits de viaje\n\nLos códigos se aplican al finalizar tu compra. ¿Necesitas ayuda con algo más?",
    "codigo de descuento": "🎁 ¡Claro! Aquí tienes códigos de descuento activos:\n\n• BIENVENIDO15 - 15% de descuento en tu primera compra\n• SKURA10 - 10% de descuento en tu segunda compra\n• KIT20 - 20% de descuento en kits de viaje\n\nLos códigos se aplican al finalizar tu compra. ¿Necesitas ayuda con algo más?",

    // 8. Hablar con asesor
    "asesor": "Claro, puedo conectarte con un asesor humano.\n\nAntes de transferirte, cuéntame:\n¿Sobre qué tema necesitas ayuda?\n\n• Pedido\n• Producto\n• Otro",
    "hablar con alguien": "Claro, puedo conectarte con un asesor humano.\n\nAntes de transferirte, cuéntame:\n¿Sobre qué tema necesitas ayuda?\n\n• Pedido\n• Producto\n• Otro",
    "humano": "Claro, puedo conectarte con un asesor humano.\n\nAntes de transferirte, cuéntame:\n¿Sobre qué tema necesitas ayuda?\n\n• Pedido\n• Producto\n• Otro",

    // 9. Horario de atención
    "horario": "Nuestro horario es:\n\nLunes a Sábado: 9:00 a.m. - 8:00 p.m.\nDomingos: 10:00 a.m. - 6:00 p.m.\n\nPuedes escribirnos cuando quieras, el bot responde 24/7 💬",
    "horarios": "Nuestro horario es:\n\nLunes a Sábado: 9:00 a.m. - 8:00 p.m.\nDomingos: 10:00 a.m. - 6:00 p.m.\n\nPuedes escribirnos cuando quieras, el bot responde 24/7 💬",
    "abierto": "Nuestro horario es:\n\nLunes a Sábado: 9:00 a.m. - 8:00 p.m.\nDomingos: 10:00 a.m. - 6:00 p.m.\n\nPuedes escribirnos cuando quieras, el bot responde 24/7 💬",
    "atención": "Nuestro horario es:\n\nLunes a Sábado: 9:00 a.m. - 8:00 p.m.\nDomingos: 10:00 a.m. - 6:00 p.m.\n\nPuedes escribirnos cuando quieras, el bot responde 24/7 💬",
    "horario de atención": "Nuestro horario es:\n\nLunes a Sábado: 9:00 a.m. - 8:00 p.m.\nDomingos: 10:00 a.m. - 6:00 p.m.\n\nPuedes escribirnos cuando quieras, el bot responde 24/7 💬",

    // 10. Cambios y devoluciones
    "cambios": "🔄 Política de cambios y devoluciones:\n\n✅ Aceptamos cambios por:\n   • Defectos de fábrica\n   • Producto equivocado\n   • Daños en el transporte\n\n⏰ Plazo: 3 días hábiles después de recibido\n\n❌ No aplica para:\n   • Productos abiertos o usados\n   • Cambios por arrepentimiento\n\n¿Necesitas realizar un cambio?",
    "cambio": "🔄 Política de cambios y devoluciones:\n\n✅ Aceptamos cambios por:\n   • Defectos de fábrica\n   • Producto equivocado\n   • Daños en el transporte\n\n⏰ Plazo: 3 días hábiles después de recibido\n\n❌ No aplica para:\n   • Productos abiertos o usados\n   • Cambios por arrepentimiento\n\n¿Necesitas realizar un cambio?",
    "devoluciones": "🔄 Política de cambios y devoluciones:\n\n✅ Aceptamos devoluciones por:\n   • Productos defectuosos\n   • Errores en el pedido\n   • Daños durante el envío\n\n⏰ Plazo: 3 días hábiles después de recibido\n\n📦 El producto debe estar en su empaque original y sin uso\n\n¿Necesitas ayuda con una devolución?",
    "devolución": "🔄 Política de cambios y devoluciones:\n\n✅ Aceptamos devoluciones por:\n   • Productos defectuosos\n   • Errores en el pedido\n   • Daños durante el envío\n\n⏰ Plazo: 3 días hábiles después de recibido\n\n📦 El producto debe estar en su empaque original y sin uso\n\n¿Necesitas ayuda con una devolución?",
    "política de cambios": "📝 Nuestra política de cambios y devoluciones:\n\n🔄 Cambios:\n   • Aceptamos cambios por defectos o errores\n   • Plazo: 3 días hábiles después de recibido\n   • Producto debe estar nuevo y en su empaque original\n\n💵 Reembolsos:\n   • Se realizan según el método de pago original\n   • Tiempo de procesamiento: 3-5 días hábiles\n\n¿Tienes alguna otra pregunta sobre nuestra política?",
    "tienen cambios o devoluciones": "🔄 Sí, contamos con políticas claras de cambios y devoluciones:\n\n✅ Cambios aceptados por:\n   • Defectos de fábrica\n   • Producto equivocado\n   • Daños en el transporte\n\n⏰ Plazo: 3 días hábiles después de recibido\n\n❌ No aplica para:\n   • Productos abiertos o usados\n   • Cambios por arrepentimiento\n\n¿Necesitas más información o ayuda con un cambio?",
    "política de devolución": "Sí, contamos con políticas de cambios.\n\n• Cambios por defectos de fábrica\n• Tiempo para solicitar cambio: 3 días después de recibido\n• No aplican cambios si el producto fue abierto o usado",

    // Respuestas por defecto
    "default": "¡Hola! Soy el asistente de SKURA Store. Puedo ayudarte con información sobre nuestros productos, precios, envíos y más. ¿En qué puedo ayudarte hoy? 😊",
    "gracias": "¡De nada! 😊 ¿Hay algo más en lo que pueda ayudarte?",
    "adios": "¡Hasta luego! 😊 Recuerda que estoy aquí para ayudarte cuando lo necesites. ¡Que tengas un excelente día! ✨",
    "chao": "¡Hasta luego! 😊 Recuerda que estoy aquí para ayudarte cuando lo necesites. ¡Que tengas un excelente día! ✨",
    "hasta luego": "¡Hasta luego! 😊 Recuerda que estoy aquí para ayudarte cuando lo necesites. ¡Que tengas un excelente día! ✨"
};

// Función para agregar mensajes al chat
function addMessage(text, isUser = false, quickReplies = []) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user' : 'bot'}`;
    
    if (!isUser) {
        const avatar = document.createElement('div');
        avatar.className = 'bot-avatar';
        avatar.textContent = 'S';
        messageDiv.appendChild(avatar);
    }
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = text.replace(/\n/g, '<br>');
    messageDiv.appendChild(contentDiv);
    
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.appendChild(messageDiv);
    
    if (quickReplies && quickReplies.length > 0) {
        const quickRepliesDiv = document.createElement('div');
        quickRepliesDiv.className = 'quick-replies';
        
        quickReplies.forEach(reply => {
            const btn = document.createElement('button');
            btn.className = 'quick-reply-btn';
            btn.textContent = reply;
            btn.onclick = () => handleUserInput(reply);
            quickRepliesDiv.appendChild(btn);
        });
        
        chatMessages.appendChild(quickRepliesDiv);
    }
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Obtener referencias a los elementos del DOM
const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

// Función para mostrar el indicador de escritura
function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typing';
    
    const avatar = document.createElement('div');
    avatar.className = 'bot-avatar';
    avatar.textContent = 'S';
    
    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.innerHTML = '<span></span><span></span><span></span>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(indicator);
    
    const chatMessages = document.getElementById('chatMessages');
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para eliminar el indicador de escritura
function removeTypingIndicator() {
    const typing = document.getElementById('typing');
    if (typing) typing.remove();
}

// Función para encontrar la respuesta adecuada
function findResponse(input) {
    const normalized = input.toLowerCase().trim();
    
    // Respuestas contextuales inteligentes
    const contextualResponses = {
        // Saludos
        saludos: {
            keywords: ['hola', 'hey', 'buenos dias', 'buenas tardes', 'buenas noches', 'hi', 'hello'],
            response: {
                text: '¡Hola! 😊 ¿Cómo estás?\n\n¿En qué puedo ayudarte hoy?',
                quickReplies: ['Ver productos', 'Hacer pedido', 'Precios', 'Envíos']
            }
        },
        // Despedidas
        despedidas: {
            keywords: ['gracias', 'chao', 'adios', 'bye', 'hasta luego'],
            response: {
                text: '¡Gracias a ti por visitarnos! 💕\n\nCuando necesites algo, aquí estaré.\n\n¡Que tengas un hermoso día! ✨'
            }
        },
        // Afirmaciones
        afirmaciones: {
            keywords: ['si', 'sí', 'claro', 'ok', 'dale', 'vale'],
            response: {
                text: '¡Perfecto! 😊\n\n¿Qué producto te interesa?',
                quickReplies: ['Jabones', 'Skincare', 'Maquillaje', 'Kits']
            }
        },
        // Negaciones
        negaciones: {
            keywords: ['no', 'nada', 'no gracias', 'tal vez despues', 'luego'],
            response: {
                text: 'No hay problema 😊\n\nCuando quieras, aquí estoy para ayudarte.\n\n¿Hay algo más en lo que pueda asistirte?'
            }
        },
        // Ciudades colombianas - respuesta contextual
        ciudades: {
            keywords: ['bogota', 'medellin', 'cali', 'barranquilla', 'cartagena', 'cucuta', 'bucaramanga', 
                     'pereira', 'santa marta', 'ibague', 'pasto', 'manizales', 'neiva', 'villavicencio',
                     'armenia', 'valledupar', 'monteria', 'sincelejo', 'popayan', 'tunja', 'florencia',
                     'riohacha', 'quibdo', 'leticia', 'aguachica', 'cesar', 'bogotá', 'medellín', 'barranquilla',
                     'cartagena de indias', 'bucaramanga', 'santa marta', 'ibagué', 'pasto', 'manizales',
                     'neiva', 'villavicencio', 'armenia', 'valledupar', 'montería', 'sincelejo', 'popayán',
                     'tunja', 'florencia', 'riohacha', 'quibdó', 'leticia', 'aguachica', 'cesar'],
            response: function(city) {
                const localCities = ['bogota', 'bogotá', 'medellin', 'medellín', 'cali', 'barranquilla', 'aguachica'];
                const isLocal = localCities.includes(city.toLowerCase().trim());
                const timeEstimate = isLocal ? '24-48 horas' : '2-5 días hábiles';
                
                return {
                    text: `¡Perfecto! Sí hacemos envíos a ${city.charAt(0).toUpperCase() + city.slice(1).toLowerCase()} 📦✨\n\n🚚 Tiempo estimado de entrega: ${timeEstimate}\n💰 El costo del envío lo confirmamos al hacer el pedido.\n\n¿Te gustaría hacer tu pedido ahora?`,
                    quickReplies: ['Sí, hacer pedido', 'Ver productos primero', 'Consultar precios']
                };
            }
        },
        // Información de contacto
        contacto: {
            keywords: ['telefono', 'whatsapp', 'numero', 'celular', 'contacto', 'llamar'],
            response: {
                text: '📱 Para comunicarte directamente con nosotros:\n\n¿Prefieres que te conecte con un asesor ahora?',
                quickReplies: ['Sí, conectar', 'Seguir con el bot']
            }
        },
        // Recomendaciones
        recomendaciones: {
            keywords: ['recomienda', 'sugieres', 'mejor', 'que me aconsejas', 'cual es bueno'],
            response: {
                text: '¡Me encanta ayudarte a escoger! 💕\n\n¿Qué tipo de piel tienes o qué buscas mejorar?',
                quickReplies: ['Piel seca', 'Piel grasa', 'Manchas', 'Acné', 'Anti-edad']
            }
        },
        // Calidad y certificaciones
        calidad: {
            keywords: ['calidad', 'certificado', 'natural', 'organico', 'vegano', 'cruelty free'],
            response: {
                text: '✨ Todos nuestros productos son:\n\n🌿 De alta calidad\n🐰 Cruelty-free\n💚 Con ingredientes naturales\n\n¿Te interesa algún producto en particular?',
                quickReplies: ['Jabones', 'Skincare', 'Kits']
            }
        }
    };
    
    // Palabras clave para respuestas estándar
    const keywords = {
        'que es skura': ['que es', 'quienes son', 'sobre ustedes', 'inicio'],
        'precios': ['precio', 'costo', 'vale', 'cuanto', 'cuestan'],
        'hacer pedido': ['pedido', 'comprar', 'ordenar', 'quiero'],
        'envios': ['envio', 'domicilio', 'entrega', 'envian'],
        'métodos de pago': ['pago', 'pagar', 'metodo', 'método', 'forma de pago', 'medios de pago', 'formas de pago'],
        'tiempo_entrega': ['tiempo', 'demora', 'tarda', 'cuando llega', 'cuánto tarda', 'cuanto tarda', 'tiempo de entrega', 'tiempo entrega', 'cuánto demora', 'cuanto demora', 'llegar pedido', 'entrega pedido'],
        'promociones': ['promocion', 'oferta', 'descuento', 'promo', '2x1'],
        'asesor': ['asesor', 'humano', 'persona'],
        'horario': ['horario', 'hora', 'atencion', 'abren', 'cierran'],
        'cambios': ['cambio', 'devolucion', 'garantia'],
        'jabones': ['jabon'],
        'skincare': ['skincare', 'piel', 'facial', 'crema', 'serum'],
        'maquillaje': ['maquillaje', 'makeup', 'labial', 'sombra'],
        'kits': ['kit', 'combo', 'set']
    };
    
    // 1. Verificar preguntas sobre tiempo de entrega primero
    const tiempoEntregaPhrases = [
        'tiempo en llegar',
        'cuanto tarda',
        'cuando llega',
        'tiempo de entrega',
        'cuánto demora',
        'cuanto demora',
        'llegar pedido',
        'entrega pedido'
    ];
    
    if (tiempoEntregaPhrases.some(phrase => normalized.includes(phrase))) {
        return {
            text: 'El tiempo de entrega depende de tu ciudad:\n\n📍 Zona local (Bogotá, Medellín, Cali, Barranquilla, Aguachica):\n   • 24-48 horas hábiles\n\n🌎 Otras ciudades de Colombia:\n   • 2-5 días hábiles\n\n¿En qué ciudad te encuentras?',
            quickReplies: []
        };
    }
    
    // 2. Verificar coincidencias exactas con frases completas
    const exactPhraseMatch = Object.entries(responses).find(([phrase]) => {
        return phrase.toLowerCase() === normalized;
    });

    if (exactPhraseMatch) {
        const [key, response] = exactPhraseMatch;
        return {
            text: typeof response === 'string' ? response : response.text,
            quickReplies: response.quickReplies || []
        };
    }

    // 3. Verificar coincidencias con palabras clave principales
    const mainKeywords = ['precios?', 'promociones?', 'ofertas?', 'env[íi]os?', 'domicilios?', 'cambios?', 'devoluciones?'];
    const mainKeywordMatch = mainKeywords.find(keyword => new RegExp(`\\b${keyword}\\b`, 'i').test(normalized));
    
    if (mainKeywordMatch) {
        let responseKey = '';
        
        if (/precios?/i.test(mainKeywordMatch)) responseKey = 'precios';
        else if (/promociones?|ofertas?/i.test(mainKeywordMatch)) responseKey = 'promociones';
        else if (/env[íi]os?|domicilios?/i.test(mainKeywordMatch)) responseKey = 'envios';
        else if (/cambios?|devoluciones?/i.test(mainKeywordMatch)) responseKey = 'cambios';
        
        if (responseKey && responses[responseKey]) {
            const response = responses[responseKey];
            return {
                text: typeof response === 'string' ? response : response.text,
                quickReplies: response.quickReplies || []
            };
        }
    }
    
    // 4. Si no se encontró coincidencia con palabras clave principales, buscar en el resto
    const keywordMatch = Object.entries(keywords).find(([key, keyPhrases]) => 
        keyPhrases.some(phrase => {
            const regex = new RegExp(`\\b${phrase}\\b`, 'i');
            return regex.test(normalized);
        })
    );

    if (keywordMatch) {
        const [key] = keywordMatch;
        const response = responses[key] in responses ? responses[responses[key]] : responses[key];
        if (response) {
            return {
                text: typeof response === 'string' ? response : response.text,
                quickReplies: response.quickReplies || []
            };
        }
    }
    
    // Manejar pregunta específica sobre tiempo de entrega
    if (normalized.includes('tiempo en llegar') || 
        normalized.includes('cuanto tarda') || 
        normalized.includes('cuando llega') ||
        normalized.includes('tiempo de entrega')) {
        return {
            text: 'El tiempo de entrega depende de tu ciudad:\n\nZona local: 24–48 horas\nNacional: 2–5 días hábiles\n\n¿En qué ciudad te encuentras?',
            quickReplies: []
        };
    }
    
    // 2. Verificar respuestas contextuales después
    for (const [key, data] of Object.entries(contextualResponses)) {
        // Verificar si alguna de las palabras clave coincide exactamente
        const hasMatch = data.keywords.some(keyword => 
            new RegExp(`\\b${keyword}\\b`, 'i').test(normalized) ||
            normalized === keyword
        );
        
        if (hasMatch) {
            if (key === 'ciudades') {
                // Para ciudades, necesitamos encontrar la ciudad específica
                const cityMatch = data.keywords.find(city => 
                    new RegExp(`\\b${city}\\b`, 'i').test(normalized)
                );
                
                if (cityMatch) {
                    return typeof data.response === 'function' 
                        ? data.response(cityMatch)
                        : data.response;
                }
            } else {
                return data.response;
            }
        }
    }
    
    // 3. Si no se encuentra ninguna coincidencia, devolver la respuesta por defecto
    return {
        text: 'Entiendo que necesitas ayuda 😊\n\n¿Podrías decirme qué información buscas?\n\nPuedo ayudarte con:',
        quickReplies: ['Productos', 'Precios', 'Hacer pedido', 'Envíos', 'Hablar con asesor']
    };
}

// Función para manejar la entrada del usuario

function handleUserInput(text) {
    const input = (typeof text === 'string' ? text : '').trim();
    if (!input) return;
    
    addMessage(input, true);
    
    // Limpiar el input si es un mensaje directo
    const userInput = document.getElementById('userInput');
    if (userInput && text === userInput.value) {
        userInput.value = '';
    }
    
    showTypingIndicator();
    
    setTimeout(() => {
        removeTypingIndicator();
        const response = findResponse(input);
        addMessage(response.text, false, response.quickReplies || []);
    }, 1000);
}

// Inicialización del chat
document.addEventListener('DOMContentLoaded', function() {
    // Obtener referencias a los elementos del DOM
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');

    // Mensaje de bienvenida
    setTimeout(() => {
        addMessage(
            '¡Hola! Bienvenid@ a SKURA STORE 🌸\n\nSoy tu asistente virtual. ¿En qué puedo ayudarte hoy?',
            false,
            ['Ver productos', 'Hacer pedido', 'Precios', 'Promociones']
        );
    }, 500);

    // Manejadores de eventos
    if (sendBtn) {
        sendBtn.addEventListener('click', function() {
            handleUserInput(userInput.value);
        });
    }
    
    if (userInput) {
        userInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && userInput.value.trim() !== '') {
                handleUserInput(userInput.value);
            }
        });
    }
});
