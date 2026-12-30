import AuthForm from '../components/AuthForm';
import { register } from '../services/auth';

export default function RegisterScreen() {
  return <AuthForm title="Personel Kaydı" buttonText="Kayıt Ol" onSubmit={register} />;
}
