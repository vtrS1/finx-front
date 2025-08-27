import { environment } from '../../environments/environment';

export const API = environment.API;

export const typeResponsibleMap: { [key: string]: string } = {
  Sócio: 'ASSOCIATE',
  'Responsável Financeiro': 'FINANCIAL',
  'Usuario Administrador': 'ADMIN',
  ASSOCIATE: 'Sócio',
  FINANCIAL: 'Responsável Financeiro',
  ADMIN: 'Usuario Administrador',
};

export function passwordMatchValidator(group: any) {
  const password = group.get('password')?.value;
  const confirm = group.get('passwordConfirm')?.value;

  // Regex: 1 maiúscula, 1 número, 1 caractere especial, mínimo 8 caracteres
  const regex =
    /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?`~]).{8,}$/;

  const passwordControl = group.get('password');
  const confirmControl = group.get('passwordConfirm');

  // Apaga erros anteriores para evitar conflito
  passwordControl?.setErrors(null);
  confirmControl?.setErrors(null);

  // Verifica complexidade da senha
  if (password && !regex.test(password)) {
    passwordControl?.setErrors({ invalidStrength: true });
  }

  // Verifica se as senhas coincidem
  if (password && confirm && password !== confirm) {
    confirmControl?.setErrors({ notMatching: true });
  }

  return null;
}

export function abreviateFileName(
  name: string,
  maxLength: number = 30
): string {
  if (name.length <= maxLength) return name;

  const extIndex = name.lastIndexOf('.');
  const extension = extIndex !== -1 ? name.substring(extIndex) : '';
  const base = name.substring(0, extIndex);

  const visibleChars = maxLength - extension.length - 3; // 3 = "..."
  const start = base.substring(0, Math.floor(visibleChars / 2));
  const end = base.substring(base.length - Math.ceil(visibleChars / 2));

  return `${start}...${end}${extension}`;
}
