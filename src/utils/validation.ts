export type Errors = Record<string, string>;

export function validateAuth(email: string, password: string): Errors {
  const errors: Errors = {};
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Geçerli bir e-posta girin.';
  if (password.length < 6) errors.password = 'Şifre en az 6 karakter olmalı.';
  return errors;
}

export function validateShelf(name: string, category: string, location: string, level: string): Errors {
  const errors: Errors = {};
  if (name.trim().length < 2) errors.name = 'Ürün adı en az 2 karakter olmalı.';
  if (!category.trim()) errors.category = 'Kategori boş olamaz.';
  if (!location.trim()) errors.location = 'Raf konumu boş olamaz.';
  if (!/^\d{1,3}$/.test(level) || Number(level) > 100) errors.level = 'Doluluk 0-100 arası tam sayı olmalı.';
  return errors;
}
