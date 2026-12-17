import { useLocalSearchParams, useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { products } from '../../data/products';

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.errorTitle}>Ürün Bulunamadı</Text>
          <Text style={styles.errorText}>
            "{id}" koduna sahip bir ürün bulunamadı. Lütfen ürün listesine geri dönün.
          </Text>
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Text style={styles.backButtonText}>Ürün Listesine Dön</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const inStock = Number(product.stock) > 0;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {product.image ? (
          <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
        ) : null}

        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price} TL</Text>

        <Text style={[styles.stock, inStock ? styles.inStock : styles.outOfStock]}>
          {inStock ? `Stokta (${product.stock} adet)` : 'Stokta yok'}
        </Text>

        <Text style={styles.description}>{product.description}</Text>

        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Ürün Listesine Dön</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
  },
  image: {
    width: '100%',
    height: 190,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
    marginBottom: 4,
  },
  category: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#111827',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  stock: {
    fontSize: 14,
    fontWeight: '600',
  },
  inStock: {
    color: '#15803D',
  },
  outOfStock: {
    color: '#B91C1C',
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#374151',
    marginTop: 4,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B91C1C',
  },
  errorText: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
  backButton: {
    marginTop: 8,
    backgroundColor: '#111827',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
});