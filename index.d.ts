export declare const VERSION: string;

export type BytesLike = string | Uint8Array | ArrayBuffer;

export declare function stripHexPrefix(value: string): string;
export declare function hexToBytes(hexValue: string): Uint8Array;
export declare function bytesToHex(bytes: Uint8Array): string;
export declare function toBytes(value: BytesLike): Uint8Array;
export declare function toUint(value: bigint | number): bigint;
export declare function ensure32ByteHash(hash: BytesLike): Uint8Array;
export declare function sha256Bytes(input: BytesLike): Promise<Uint8Array>;
export declare function sha256Hex(input: BytesLike): Promise<string>;
