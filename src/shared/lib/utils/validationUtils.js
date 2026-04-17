export function validateEmail(email) {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email));
}

export function validatePhone(phone) {
  if (!phone) return false;
  const re = /^[0-9\s+\-()]+$/;
  return re.test(String(phone));
}
