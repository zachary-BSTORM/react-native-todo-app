import axios from 'axios';
import { CameraView } from 'expo-camera';
import { useState } from 'react';
import { Alert, Button, Text, View } from 'react-native';
import ProductCard from '../components/productCard';


// installer CameraView : npm install expo-camera


function ScanProduct() {

  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // État pour savoir si un code a déjà été scanné
  const [scanned, setScanned] = useState(false);
  
  // État pour stocker les informations du produit récupérées depuis l'API
  const [product, setProduct] = useState<any>(null);

  // Fonction appelée lorsqu'un code-barres est détecté par la caméra
  const handleBarCodeScanned = async ({ data, type }: { data: string; type: string }) => {
    // Marquer comme scanné pour arrêter la détection
    setScanned(true);
    
    try {
      // Appel à l'API Open Food Facts avec le code-barres scanné
      const response = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${data}.json`);
      
      // Vérifier si le produit existe dans la base de données
      if (response.data.status === 1) {
        // Stocker les données du produit
        setProduct(response.data.product);
        
      } else {
        // Produit non trouvé dans la base de données
        Alert.alert('Produit non trouvé');
        setProduct(null);
      }
    } catch (error) {
      // Gestion des erreurs de l'API
      setErrorMessage("Erreur Scan Product : " + error);
      
      setProduct(null);
    }
  };

  return (
    <View>
        <Text>Scanner un produit</Text>
        {errorMessage && <Text style={{ color: 'red' }}>{errorMessage}</Text>}

      {/* Afficher la caméra uniquement si aucun code n'a été scanné */}
      {!scanned && (
        <CameraView
          style={{ height: 300, width: 300 }}
          onBarcodeScanned={handleBarCodeScanned}
          // Types de codes-barres acceptés : EAN13 (produits alimentaires), UPC-E, QR codes
          barcodeScannerSettings={{ barcodeTypes: ['ean13', 'upc_e', 'qr'] }}
        />
      )}

      {/* Bouton pour réinitialiser et scanner un nouveau produit */}
      {scanned && (
        <Button
          title="Scanner à nouveau"
          onPress={() => {
            setScanned(false);
            setProduct(null);
          }}
        />
      )}

      {/* Afficher les informations du produit si elles ont été récupérées */}
      {product && (
          <ProductCard product={product} />
        )}
    </View>
  );
}


export default ScanProduct;