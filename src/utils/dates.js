export const toISO = (d) => d.toISOString().slice(0, 10);

export const monthsAgo = (n) => {
  const d = new Date();
  d.setMonth(d.getMonth() - n);
  return d;
};