import { Redirect } from 'expo-router';

export default function RootIndex() {
  // Redirige automáticamente a la pantalla de perfiles en milisegundos
  return <Redirect href="/perfiles" />;
}