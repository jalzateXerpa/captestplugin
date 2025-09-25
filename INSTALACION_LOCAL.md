# 🔗 Instalación Local del Plugin de Pokémon

Esta guía te muestra cómo instalar el plugin de Pokémon localmente en una aplicación nativa (Android Studio o Xcode) sin usar npm.

## 📋 Prerrequisitos

- Node.js instalado
- Capacitor CLI instalado globalmente: `npm install -g @capacitor/cli`
- Android Studio (para Android)
- Xcode (para iOS)

## 🚀 Método 1: Enlace Simbólico (Recomendado)

### Paso 1: Construir el Plugin

```bash
# En el directorio del plugin
cd /Users/jxerpa/Documents/Xerpa/capacitorPluginTest/xerpacaptest
npm run build
```

### Paso 2: Crear Enlace Simbólico

```bash
# Crear enlace simbólico global
npm link

# Verificar que se creó correctamente
npm list -g --depth=0 | grep xerpacaptest
```

### Paso 3: Instalar en tu Aplicación

```bash
# En el directorio de tu aplicación Capacitor
cd /ruta/a/tu/aplicacion

# Instalar el plugin usando el enlace simbólico
npm link xerpacaptest

# Sincronizar con Capacitor
npx cap sync
```

## 🔧 Método 2: Instalación Directa con Ruta Local

### Paso 1: Construir el Plugin

```bash
# En el directorio del plugin
cd /Users/jxerpa/Documents/Xerpa/capacitorPluginTest/xerpacaptest
npm run build
```

### Paso 2: Instalar en tu Aplicación

```bash
# En el directorio de tu aplicación Capacitor
cd /ruta/a/tu/aplicacion

# Instalar usando la ruta local
npm install /Users/jxerpa/Documents/Xerpa/capacitorPluginTest/xerpacaptest

# Sincronizar con Capacitor
npx cap sync
```

## 📱 Configuración para Aplicaciones Nativas

### Para Android Studio

1. **Abrir en Android Studio:**
   ```bash
   npx cap open android
   ```

2. **Verificar que el plugin esté disponible:**
   - El plugin aparecerá en `android/app/src/main/java/com/xerpa/xerpacaptest/`
   - Los archivos nativos se sincronizarán automáticamente

3. **Usar en tu código:**
   ```typescript
   import { Pokemon } from 'xerpacaptest';
   
   // Obtener Pokémon aleatorio
   const pokemon = await Pokemon.getRandomPokemon();
   ```

### Para Xcode (iOS)

1. **Abrir en Xcode:**
   ```bash
   npx cap open ios
   ```

2. **Verificar que el plugin esté disponible:**
   - El plugin aparecerá en `ios/App/App/`
   - Los archivos nativos se sincronizarán automáticamente

3. **Usar en tu código:**
   ```typescript
   import { Pokemon } from 'xerpacaptest';
   
   // Obtener Pokémon aleatorio
   const pokemon = await Pokemon.getRandomPokemon();
   ```

## 🔄 Actualización del Plugin

Cuando hagas cambios en el plugin:

```bash
# En el directorio del plugin
npm run build

# En el directorio de tu aplicación
npx cap sync
```

## 🐛 Solución de Problemas

### Error: "Module not found"

```bash
# Verificar que el enlace simbólico existe
npm list -g --depth=0 | grep xerpacaptest

# Si no existe, recrear el enlace
npm link
```

### Error: "Plugin not found"

```bash
# Verificar que el plugin esté en package.json
cat package.json | grep xerpacaptest

# Si no está, reinstalar
npm link xerpacaptest
npx cap sync
```

### Error: "Build failed"

```bash
# Limpiar y reconstruir
npm run clean
npm run build
npx cap sync
```

## 📝 Estructura del Plugin

```
xerpacaptest/
├── src/
│   ├── definitions.ts    # Definiciones TypeScript
│   ├── index.ts         # Registro del plugin
│   └── web.ts           # Implementación web (usada en todas las plataformas)
├── android/             # Código nativo Android (solo puente)
├── ios/                 # Código nativo iOS (solo puente)
└── dist/                # Archivos compilados
```

## ✅ Verificación

Para verificar que la instalación fue exitosa:

```typescript
// En tu aplicación
import { Pokemon } from 'xerpacaptest';

async function testPlugin() {
  try {
    const pokemon = await Pokemon.getRandomPokemon();
    console.log('Plugin funcionando:', pokemon);
  } catch (error) {
    console.error('Error:', error);
  }
}
```

## 🎯 Ventajas de la Instalación Local

- ✅ **Desarrollo en tiempo real**: Los cambios se reflejan inmediatamente
- ✅ **Debugging fácil**: Puedes debuggear el plugin directamente
- ✅ **Sin dependencias externas**: No necesitas publicar en npm
- ✅ **Control total**: Puedes modificar el plugin según tus necesidades
