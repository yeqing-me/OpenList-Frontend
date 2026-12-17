export const getTarget = (proxy: any) => {
  return JSON.parse(JSON.stringify(proxy))
}

export const recordKeysToLowerCase = <T extends Record<string, any>>(
  obj: T,
): Record<string, any> => {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [
      k.toLowerCase(),
      v !== null && typeof v === "object" ? recordKeysToLowerCase(v) : v,
    ]),
  )
}
