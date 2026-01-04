// axios.d.ts
import 'axios'; // Important: Importez axios pour étendre ses types

declare module 'axios' {
  /**
   * Étend l'interface InternalAxiosRequestConfig d'Axios pour inclure la propriété '_retry'.
   * Cette propriété est utilisée en interne par l'intercepteur pour marquer les requêtes
   * qui ont déjà été tentées de rafraîchir le jeton, afin d'éviter des boucles infinies.
   */
  export interface InternalAxiosRequestConfig {
    _retry?: boolean; // La propriété est optionnelle
  }
}