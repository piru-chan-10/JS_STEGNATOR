/**
 * @Author  : piru_chann :)
 * @Context : Vanilla JS browser steganography implementation (Canvas LSB)
 */

export class STEGNATOR {
    /**
     * Load an image File/Blob into an HTMLImageElement.
     * @param {File|Blob} file
     * @returns {Promise<HTMLImageElement>}
     */
    static loadImage(file) {
        return new Promise((resolve, reject) => {
            const url = URL.createObjectURL(file);
            const img = new Image();
            img.onload = () => {
                URL.revokeObjectURL(url);
                resolve(img);
            };
            img.onerror = () => {
                URL.revokeObjectURL(url);
                reject(new Error("Failed to load image."));
            };
            img.src = url;
        });
    }

    /**
     * Embed a UTF-8 message into an image File and return a PNG Blob.
     * @param {File|Blob} file
     * @param {string} message
     * @returns {Promise<Blob>}
     */
    static async stegnateImage(file, message) {
        const img = await STEGNATOR.loadImage(file);
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        const encoder = new TextEncoder();
        const bytes = encoder.encode(message);
        const payload = [];
        for (const byte of bytes) {
            const binary = byte.toString(2).padStart(8, "0");
            for (const bit of binary) {
                payload.push(Number(bit));
            }
        }
        // Null terminator (8 zero bits)
        for (let i = 0; i < 8; i++) payload.push(0);

        // RGB capacity (excluding alpha)
        const capacity = canvas.width * canvas.height * 3;
        if (payload.length > capacity) {
            throw new Error(
                `Message is too large for this image! (${payload.length} bits needed, ${capacity} available)`
            );
        }

        // Embed message into RGB channels
        let payloadIndex = 0;
        for (let i = 0; i < data.length && payloadIndex < payload.length; i++) {
            if ((i + 1) % 4 === 0) continue; // Skip alpha channel
            data[i] = (data[i] & ~1) | payload[payloadIndex];
            payloadIndex++;
        }

        ctx.putImageData(imageData, 0, 0);

        return new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) resolve(blob);
                else reject(new Error("Failed to export PNG."));
            }, "image/png");
        });
    }

    /**
     * Decode a UTF-8 message from a stegnated PNG File.
     * @param {File|Blob} file
     * @returns {Promise<string>}
     */
    static async decodeImage(file) {
        const img = await STEGNATOR.loadImage(file);
        const canvas = document.createElement("canvas");
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        const bytes = [];
        let byte = [];

        for (let i = 0; i < data.length; i++) {
            if ((i + 1) % 4 === 0) continue; // Skip alpha channel
            byte.push(data[i] & 1);

            if (byte.length === 8) {
                if (byte.every((val) => val === 0)) break; // Null terminator
                bytes.push(parseInt(byte.join(""), 2));
                byte = [];
            }
        }

        return new TextDecoder("utf-8").decode(new Uint8Array(bytes));
    }
}
