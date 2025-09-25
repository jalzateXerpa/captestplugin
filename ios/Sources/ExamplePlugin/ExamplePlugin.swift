import Foundation
import Capacitor

/**
 * Please read the Capacitor iOS Plugin Development Guide
 * here: https://capacitorjs.com/docs/plugins/ios
 */
@objc(PokemonPlugin)
public class PokemonPlugin: CAPPlugin, CAPBridgedPlugin {
    public let identifier = "PokemonPlugin"
    public let jsName = "Pokemon"
    public let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "getRandomPokemon", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "getPokemonById", returnType: CAPPluginReturnPromise)
    ]
    
    // No implementamos métodos aquí - Capacitor automáticamente usará la implementación web
    // cuando no hay implementación nativa específica
}
