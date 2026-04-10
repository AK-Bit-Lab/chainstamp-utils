/**
 * ChainStamp Utils - reusable helpers for the ChainStamp ecosystem.
 */

const VERSION = "0.1.0";

function stripHexPrefix(value) {
  if (typeof value !== "string") {
    throw new TypeError("Expected a string hex value.");
  }
  if (value.startsWith("0x") || value.startsWith("0X")) {
    return value.slice(2);
  }
  return value;
}

function hexToBytes(hexValue) {
  const normalized = stripHexPrefix(hexValue).trim();
  if (!/^[a-fA-F0-9]*$/.test(normalized)) {
    throw new Error("Invalid hex value.");
  }
  if (normalized.length % 2 !== 0) {
    throw new Error("Hex value must have an even number of characters.");
  }

  const out = new Uint8Array(normalized.length / 2);
  for (let i = 0; i < normalized.length; i += 2) {
    out[i / 2] = Number.parseInt(normalized.slice(i, i + 2), 16);
  }
  return out;
}

function bytesToHex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

function toBytes(value) {
  if (value instanceof Uint8Array) {
    return value;
  }
  if (value instanceof ArrayBuffer) {
    return new Uint8Array(value);
  }
  if (typeof value === "string") {
    return new TextEncoder().encode(value);
  }
  throw new TypeError("Expected a string, Uint8Array, or ArrayBuffer.");
}

function toUint(value) {
  const output = typeof value === "bigint" ? value : BigInt(value);
  if (output < 0n) {
    throw new Error("Unsigned integer values must be non-negative.");
  }
  return output;
}

function ensure32ByteHash(hash) {
  const bytes = typeof hash === "string" ? hexToBytes(hash) : toBytes(hash);
  if (bytes.length !== 32) {
    throw new Error(`Hash must be exactly 32 bytes, received ${bytes.length}.`);
  }
  return bytes;
}

async function sha256Bytes(input) {
  const bytes = toBytes(input);

  if (globalThis.crypto && globalThis.crypto.subtle) {
    const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
    const digest = await globalThis.crypto.subtle.digest("SHA-256", buffer);
    return new Uint8Array(digest);
  }

  const { createHash } = await import("node:crypto");
  return new Uint8Array(createHash("sha256").update(bytes).digest());
}

async function sha256Hex(input) {
  return bytesToHex(await sha256Bytes(input));
}

module.exports = {
  VERSION,
  stripHexPrefix,
  hexToBytes,
  bytesToHex,
  toBytes,
  toUint,
  ensure32ByteHash,
  sha256Bytes,
  sha256Hex,
};
