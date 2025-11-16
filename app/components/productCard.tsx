import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import React from 'react';

interface ProductCardProps {
  product: any;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const nutriments = product?.nutriments || {};
  const nutrimentsEstimated = product?.nutriments_estimated || {};

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Image du produit */}
        {product?.image_front_url ? (
          <Image
            source={{ uri: product.image_front_url }}
            style={styles.image}
            resizeMode="contain"
          />
        ) : null}

        {/* Infos générales */}
        <View style={styles.section}>
          <Text style={styles.title}>Nom du produit :</Text>
          <Text>{product?.product_name || '-'}</Text>

          <Text style={styles.title}>Marque :</Text>
          <Text>{product?.brands || '-'}</Text>

          <Text style={styles.title}>Quantité :</Text>
          <Text>{product?.product_quantity ? `${product.product_quantity} g` : '-'}</Text>

          <Text style={styles.title}>Pays d’achat :</Text>
          <Text>{product?.purchase_places || '-'}</Text>
        </View>

        {/* Nutriments */}
        <View style={styles.section}>
          <Text style={styles.title}>Nutriments (pour 100 g) :</Text>
          <Text>Énergie : {nutriments['energy-kcal_100g'] ?? '-'} kcal</Text>
          <Text>Matières grasses : {nutriments.fat_100g ?? '-'} g</Text>
          <Text>dont saturées : {nutriments['saturated-fat_100g'] ?? '-'} g</Text>
          <Text>Glucides : {nutriments.carbohydrates_100g ?? '-'} g</Text>
          <Text>dont sucres : {nutriments.sugars_100g ?? '-'} g</Text>
          <Text>Protéines : {nutriments.proteins_100g ?? '-'} g</Text>
          <Text>Sel : {nutriments.salt_100g ?? '-'} g</Text>
          <Text>Sodium : {nutriments.sodium_100g ?? '-'} g</Text>
          <Text>
            Fibres : ~
            {nutrimentsEstimated.fiber_100g
              ? nutrimentsEstimated.fiber_100g.toFixed(1)
              : '0'} g
          </Text>
          <Text>
            Fruits/légumes/noix :{' '}
            {nutrimentsEstimated['fruits-vegetables-nuts-estimate-from-ingredients_100g'] ?? '0'} %
          </Text>
        </View>

        {/* Scores et labels */}
        <View style={styles.section}>
          <Text style={styles.title}>Scores et labels :</Text>
          <Text>
            Nutri-Score : {product?.nutriscore_grade?.toUpperCase() ?? '-'} (2023)
          </Text>
          <Text>
            Ecoscore : {product?.ecoscore_grade?.toUpperCase() ?? '-'} /{' '}
            {product?.ecoscore_score ?? '-'}
          </Text>
          <Text>Nova group : {product?.nova_group ?? '-'} (aliment transformé)</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 10,
    shadowColor: '#000',
    width: '100%',
  },
  content: {
    padding: 10,
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: 200,
    marginBottom: 10,
    borderRadius: 10,
  },
  section: {
    marginBottom: 15,
  },
  title: {
    fontWeight: 'bold',
    marginTop: 5,
  },
});

export default ProductCard;
