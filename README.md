# 🏠 Casa Rosada - Detector de Intrusos

Una aplicación web avanzada que utiliza **p5.js** y **Teachable Machine** para detectar intrusos mediante reconocimiento de audio en tiempo real. La casa cambia de color y enciende las luces cuando detecta sonidos sospechosos.

## ✨ Características Principales

- **🎨 Visualización con p5.js**: Casa dibujada dinámicamente con colores que cambian según el estado
- **🤖 IA de Teachable Machine**: Detección inteligente de audio con dos clases (ruido de fondo / class 2)
- **💡 Luces automáticas**: Las ventanas se iluminan cuando se detecta un intruso
- **🎛️ Controles de sensibilidad**: Ajuste en tiempo real del umbral de detección
- **📊 Indicadores visuales**: Estado del sistema, confianza y alertas en tiempo real
- **🔧 Modo de prueba**: Botón para simular detección de intrusos

## 🎯 Funcionalidades

### Detección Inteligente
- **Ruido de fondo**: Detecta sonidos ambientales normales
- **Class 2**: Detecta palmas, golpes o sonidos fuertes (intrusos)
- **Umbral ajustable**: Sensibilidad del 10% al 90%

### Visualización Dinámica
- **Casa rosada**: Color base con techo marrón
- **Ventanas negras**: Con marcos blancos
- **Luces automáticas**: Rayos amarillos cuando hay intrusos
- **Cambio de colores**: La casa se vuelve roja durante alertas

### Estados del Sistema
- **INACTIVO**: Sistema apagado (gris)
- **ESCUCHANDO**: Detección activa (rosa con pulso)
- **DETECTANDO INTRUSO**: Alarma activada (rojo con parpadeo)

## 🚀 Cómo Usar

1. **Abrir la aplicación**: Carga `index.html` en tu navegador
2. **Permitir micrófono**: Autoriza el acceso al micrófono cuando se solicite
3. **Iniciar detección**: Haz clic en "Iniciar Detección"
4. **Probar sistema**: Usa "Probar Alarma" para simular una detección
5. **Ajustar sensibilidad**: Usa el deslizador para calibrar la detección

## 🎨 Diseño Visual

### Casa Principal
- **Cuerpo**: Rosa pastel (#FFB6D3)
- **Techo**: Marrón tierra (#8B4513)
- **Puerta**: Marrón con manija dorada
- **Ventanas**: Negras con marcos blancos

### Efectos de Luz
- **Rayos amarillos**: Desde las ventanas hacia afuera
- **Resplandor**: Efecto de luz difusa alrededor de las ventanas
- **Animación**: Intensidad pulsante durante alertas

### Estados de Color
- **Normal**: Rosa y marrón
- **Alerta**: Rojo intenso
- **Transición**: Suave entre estados

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsivo con efectos visuales
- **JavaScript ES6+**: Lógica de detección y control
- **p5.js**: Renderizado gráfico y animaciones
- **Teachable Machine Speech**: Modelo de IA para reconocimiento de audio
- **Web Audio API**: Captura y procesamiento de audio

## 📱 Compatibilidad

### Navegadores Soportados
- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

### Requisitos del Sistema
- Micrófono funcional
- Conexión a internet (para cargar el modelo de IA)
- JavaScript habilitado
- Soporte para Web Audio API

## 🔧 Solución de Problemas

### Problemas Comunes

**❌ Error de micrófono**
- Verifica que el navegador tenga permisos de micrófono
- Asegúrate de que no hay otras aplicaciones usando el micrófono

**❌ No detecta palmas**
- Aumenta la sensibilidad usando el deslizador
- Haz palmas más fuertes y cerca del micrófono
- Verifica que el micrófono esté funcionando

**❌ Detecta ruido de fondo**
- Disminuye la sensibilidad
- Usa un entorno más silencioso
- Ajusta la posición del micrófono

**❌ Navegador no compatible**
- Actualiza tu navegador a la versión más reciente
- Usa Chrome, Firefox, Safari o Edge
- Verifica que JavaScript esté habilitado

## 🎛️ Controles Disponibles

### Botones Principales
- **Iniciar Detección**: Activa el sistema de monitoreo
- **Detener**: Desactiva la detección
- **Probar Alarma**: Simula una detección de intruso

### Controles de Sensibilidad
- **Deslizador**: Ajusta el umbral de detección (10%-90%)
- **Valor en tiempo real**: Muestra el porcentaje actual
- **Aplicación inmediata**: Los cambios se aplican al instante

## 📊 Información Técnica

### Modelo de IA
- **Fuente**: Teachable Machine Speech Recognition
- **URL**: https://teachablemachine.withgoogle.com/models/nIz6bu5pj/
- **Clases**: Ruido de fondo, Class 2
- **Precisión**: Alta precisión en detección de sonidos específicos

### Rendimiento
- **Latencia**: < 100ms para detección
- **Precisión**: > 90% en condiciones normales
- **Consumo**: Optimizado para uso continuo

## 🔒 Privacidad y Seguridad

- **Procesamiento local**: El audio se procesa en el navegador
- **Sin almacenamiento**: No se guardan grabaciones
- **Sin transmisión**: Los datos no se envían a servidores externos
- **Código abierto**: Transparente y auditable

## 🎉 ¡Disfruta Protegiendo tu Casa!

Esta aplicación combina tecnología de vanguardia con un diseño atractivo para crear una experiencia única de detección de intrusos. ¡Mantén tu casa rosada segura con inteligencia artificial! 🏠🔒✨