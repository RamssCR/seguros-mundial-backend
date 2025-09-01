/**
 * Parses an object into a SOAP request format.
 * @param key - The key for the SOAP request.
 * @param object - The object to be parsed.
 * @returns The parsed SOAP request.
 * @example
 * const soapRequest = parseToSoap('JsonEntrada', { key: 'value' });
 */
export const parseToSoap = (
  key: string,
  object: Record<string, unknown>,
): Record<string, string> => ({
  [key]: JSON.stringify(object)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;'),
})
