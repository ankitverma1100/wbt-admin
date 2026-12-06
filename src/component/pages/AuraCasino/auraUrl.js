const TOKEN_PREFIX = "ant999-";

export function buildAuraUrl(baseUrl, token, operatorId, destination) {
  const base = baseUrl.trim().replace(/\/+$/, "");
  const cleanToken = token.trim();
  const operator = operatorId.trim();
  if (!base || !cleanToken || !operator || !/^(?:lobby|\d+)$/.test(destination)) return "";
  const auraToken = cleanToken.startsWith(TOKEN_PREFIX) ? cleanToken : `${TOKEN_PREFIX}${cleanToken}`;
  return `${base}/${encodeURIComponent(auraToken)}/${encodeURIComponent(operator)}/${encodeURIComponent(destination)}`;
}
