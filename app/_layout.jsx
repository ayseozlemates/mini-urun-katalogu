import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitleAlign: 'center',
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerShadowVisible: true,
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Ürün Kataloğu' }} />
      <Stack.Screen name="urun/[id]" options={{ title: 'Ürün Detayı' }} />
    </Stack>
  );
}