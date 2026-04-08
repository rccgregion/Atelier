
/**
 * Atelier Nova | Security Service
 * Implements defenses against XSS, Mass Assignment, and Endpoint Fuzzing.
 */

export const SecurityService = {
  /**
   * Sanitizes strings to prevent XSS. 
   */
  sanitize: (input: string): string => {
    if (!input) return '';
    const map: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      "/": '&#x2F;',
    };
    return input.replace(/[&<>"'/]/ig, (match) => map[match]);
  },

  /**
   * PREVENTS MASS ASSIGNMENT:
   * Only allows permitted fields to be passed to the state/backend.
   */
  whitelist: <T extends object>(data: any, allowedKeys: (keyof T)[]): Partial<T> => {
    const sanitized: Partial<T> = {};
    if (!data || typeof data !== 'object') return sanitized;
    allowedKeys.forEach(key => {
      if (Object.prototype.hasOwnProperty.call(data, key)) {
        sanitized[key] = data[key];
      }
    });
    return sanitized;
  },

  /**
   * ENDPOINT PROTECTION (Throttling):
   */
  throttle: (() => {
    const lastCalls = new Map<string, number>();
    return (endpointId: string, limitMs: number = 2000): boolean => {
      const now = Date.now();
      const lastCall = lastCalls.get(endpointId) || 0;
      if (now - lastCall < limitMs) return false;
      lastCalls.set(endpointId, now);
      return true;
    };
  })(),

  /**
   * Validates URLs to prevent malicious protocols like 'javascript:'
   */
  isSafeUrl: (url: string): boolean => {
    if (!url) return false;
    try {
      const parsed = new URL(url);
      // Only allow web protocols
      return ['http:', 'https:'].includes(parsed.protocol);
    } catch (e) {
      // Handle relative URLs if necessary, otherwise return false
      return url.startsWith('/') || url.startsWith('#');
    }
  },

  /**
   * Strict validation for uploaded files
   */
  validateImageFile: (file: File): { valid: boolean; error?: string } => {
    const MAX_SIZE = 5 * 1024 * 1024; // 5MB
    const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    
    if (file.size > MAX_SIZE) return { valid: false, error: "File exceeds 5MB security ceiling." };
    if (!ALLOWED_TYPES.includes(file.type)) return { valid: false, error: "Invalid file format. JPG, PNG, WEBP, or GIF only." };
    
    return { valid: true };
  }
};
