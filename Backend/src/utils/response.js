export const success = (res, message, data = {}) =>
  res.json({ success: true, message, data });

export const failure = (res, message, code = 400) =>
  res.status(code).json({ success: false, message });

