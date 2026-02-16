/**
 * SAFE LOGGER
 */

function safeStringify(obj) {
  try {
    return JSON.stringify(obj);
  } catch {
    return "{}";
  }
}

export function logInfo(message, metadata = {}) {

  console.log(
    safeStringify({
      level: "INFO",
      message,
      metadata,
      timestamp: new Date().toISOString()
    })
  );
}

export function logError(message, metadata = {}) {

  console.error(
    safeStringify({
      level: "ERROR",
      message,
      metadata,
      timestamp: new Date().toISOString()
    })
  );
}
