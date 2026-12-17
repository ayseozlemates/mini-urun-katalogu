import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

export default function ProductCard({ product, onPress }) {
  const inStock = Number(product.stock) > 0;

  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
    >
      {product.image ? (
        <Image source={{ uri: product.image }} style={styles.image} resizeMode="cover" />
      ) : null}

      <View style={styles.topRow}>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>{product.price} TL</Text>
      </View>

      <View style={styles.bottomRow}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={[styles.stock, inStock ? styles.inStock : styles.outOfStock]}>
          {inStock ? 'Stokta' : 'Stokta yok'}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    gap: 10,
  },
  cardPressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    height: 150,
    borderRadius: 10,
    backgroundColor: '#F3F4F6',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  name: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  price: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1D4ED8',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: {
    fontSize: 13,
    color: '#4B5563',
  },
  stock: {
    fontSize: 13,
    fontWeight: '600',
  },
  inStock: {
    color: '#15803D',
  },
  outOfStock: {
    color: '#B91C1C',
  },
});