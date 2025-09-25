#!/bin/bash

# Script para instalar el plugin de Pokémon localmente
# Uso: ./scripts/install-local.sh [ruta-a-tu-aplicacion]

set -e

PLUGIN_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
APP_DIR="$1"

echo "🦄 Instalando Plugin de Pokémon Localmente"
echo "=========================================="

# Verificar que estamos en el directorio correcto
if [ ! -f "$PLUGIN_DIR/package.json" ]; then
    echo "❌ Error: No se encontró package.json en $PLUGIN_DIR"
    exit 1
fi

# Construir el plugin
echo "🔨 Construyendo el plugin..."
cd "$PLUGIN_DIR"
npm run build

# Crear enlace simbólico
echo "🔗 Creando enlace simbólico..."
npm link

# Si se proporcionó una ruta de aplicación, instalar ahí
if [ -n "$APP_DIR" ]; then
    if [ ! -d "$APP_DIR" ]; then
        echo "❌ Error: El directorio $APP_DIR no existe"
        exit 1
    fi
    
    echo "📱 Instalando en la aplicación en $APP_DIR..."
    cd "$APP_DIR"
    
    # Verificar que es una aplicación Capacitor
    if [ ! -f "capacitor.config.ts" ] && [ ! -f "capacitor.config.js" ]; then
        echo "⚠️  Advertencia: No se encontró capacitor.config en $APP_DIR"
        echo "   Asegúrate de que sea una aplicación Capacitor válida"
    fi
    
    # Instalar el plugin
    npm link xerpacaptest
    
    # Sincronizar con Capacitor
    echo "🔄 Sincronizando con Capacitor..."
    npx cap sync
    
    echo "✅ ¡Plugin instalado exitosamente!"
    echo ""
    echo "📝 Para usar el plugin en tu código:"
    echo "   import { Pokemon } from 'xerpacaptest';"
    echo ""
    echo "🚀 Para abrir en Android Studio:"
    echo "   npx cap open android"
    echo ""
    echo "🍎 Para abrir en Xcode:"
    echo "   npx cap open ios"
else
    echo "✅ ¡Plugin construido y enlazado exitosamente!"
    echo ""
    echo "📝 Para instalar en una aplicación:"
    echo "   cd /ruta/a/tu/aplicacion"
    echo "   npm link xerpacaptest"
    echo "   npx cap sync"
fi

echo ""
echo "🎉 ¡Listo! El plugin está disponible globalmente."
