export const EncodingTypes = {
  Base64: "Base64",
  ROT13: "ROT13",
  Reverse: "Reverse",
  None: "None"
} as const;
export type EncodingTypes = typeof EncodingTypes[keyof typeof EncodingTypes];


export class PageEncoding {
    
    // cache maps
    private static _encodeMap: Map<string, string> = new Map();
    private static _decodeMap: Map<string, string> = new Map();



    /**
     * Encode every word in a DOM element into Base64, preserving punctuation.
     * Words are cached in _encodeMap for reuse.
     */
    public static EncodeWordsInElement(element: HTMLElement, encodingType: EncodingTypes): void {
        if (!element) return;

        
        this._encodeMap.clear();

        let encode = (str: string): string => {
            return str;
        };
        switch (encodingType) {
            case EncodingTypes.Base64:
                encode = (str: string): string => {
                    return btoa(str);
                };
                break;
            case EncodingTypes.ROT13:
                encode = (str: string): string => {
                    return this.rot13(str);
                }
                break;
            case EncodingTypes.Reverse:
                encode = (str: string): string => {
                    return this.reverseString(str);
                } 
                break;
            case EncodingTypes.None:
            default:
                console.log("No encoding applied");
                break;
        }

        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

        while (walker.nextNode()) {
            const textNode = walker.currentNode as Text;
            const parts = textNode.nodeValue?.split(/(\w+)/g) ?? [];

            const encoded = parts.map(part => {
                if (/^\w+$/.test(part)) {
                    // Use cached value if available
                    if (!this._encodeMap.has(part)) {
                        this._encodeMap.set(part, encode(part));
                    }
                    return this._encodeMap.get(part)!;
                }
                return part;
            });

            textNode.nodeValue = encoded.join("");
        }

    }

    /**
     * Decode every Base64 word in a DOM element back into plain text,
     * using the reverse of the encode map.
     */
    public static DecodeWordsInElement(element: HTMLElement): void {
        if (!element) return;

        // Build reverse map for decoding
        this._decodeMap = new Map(
            Array.from(this._encodeMap.entries()).map(([k, v]) => [v, k])
        );
        
        const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);

        while (walker.nextNode()) {
            const textNode = walker.currentNode as Text;
            const parts = textNode.nodeValue?.split(/([A-Za-z0-9+/=]+)/g) ?? [];

            const decoded = parts.map(part => {
                if (this._decodeMap.has(part)) {
                    return this._decodeMap.get(part)!;
                }
                return part;
            });

            textNode.nodeValue = decoded.join("");
        }

        this.Reset()
    }

    /** Reset both encode and decode maps */
    public static Reset(): void {
        this._encodeMap.clear();
        this._decodeMap.clear();
    }


    /**
     * Applies ROT13 encoding/decoding to a string.
     * Works symmetrically: ROT13(ROT13(str)) === str
     */
    private static rot13(input: string): string {
        return input.replace(/[a-zA-Z]/g, (char) => {
            const base = char <= "Z" ? 65 : 97; // ASCII for 'A' or 'a'
            return String.fromCharCode(((char.charCodeAt(0) - base + 13) % 26) + base);
        });
    }

    /**
     * Reverses a string safely, handling Unicode characters (e.g., emoji).
     * Example: "A👩‍💻B" → "B👩‍💻A"
     */
    private static reverseString(input: string): string {
        // Use Array.from to split into full Unicode code points
        return Array.from(input).reverse().join("");
    }

}
