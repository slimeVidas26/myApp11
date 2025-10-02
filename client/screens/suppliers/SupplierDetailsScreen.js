import React , {useState , useEffect} from 'react'
import { TouchableOpacity,View, Text ,Image ,Dimensions,  FlatList,StyleSheet ,ActivityIndicator , TextInput} from 'react-native'

import * as Localization from 'expo-localization';
import { I18n } from 'i18n-js';
import { translation } from "../../i18n/supportedLanguages";
import { useQuery } from "@apollo/client";
import { GET_SUPPLIER_DETAILS } from '../../gql/Query';
// import AddSupplier from '../../screens/ediDcreens/AddSupplierScreen';

// Set the key-value pairs for the different languages you want to support.
const i18n = new I18n(translation);
  
  // Set the locale once at the beginning of your app.
  i18n.locale = Localization.locale;
  
  // When a value is missing from a language it'll fallback to another language with the key present.
  i18n.enableFallback = true;
  // To see the fallback mechanism uncomment line below to force app to use Japanese language.
  // i18n.locale = 'ja';
const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 40) / 2; // marge pour 2 colonnes

  export const SupplierDetailsScreen = ({navigation , route}) => {

    //const { number, name } = route.params;
    const { supplierId  } = route.params;
    console.log("route.params", route.params);
     const { loading, error, data } = useQuery(GET_SUPPLIER_DETAILS, {
    variables: { id: supplierId },
  });

  if (loading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;
    // const [search, setSearch] = useState('');
    // const [filteredSuppliers, setFilteredSuppliers] = useState([]);
  
    // useEffect(() => {
    //   if (data) {
    //     setFilteredSuppliers(data.suppliers);
    //   }
    // }, [data]);


    // const SupplierItem = ({ name, number }) => (
    //    <TouchableOpacity
    //     onPress={()=>navigation.goBack()}
    //   >
    //   <View style={styles.item}>
    //     <Text style={styles.name}>{name}</Text>
    //     <Text style={styles.number}>{number}</Text>
    //   </View>
    //   </TouchableOpacity>
    // );
  
    // const handleSearch = (text) => {
    //   setSearch(text);
    //   if (text) {
    //     const filteredData = data.suppliers.filter(item => 
    //       item.name.toLowerCase().includes(text.toLowerCase()) || 
    //       item.number.toString().includes(text)
    //     );
    //     setFilteredSuppliers(filteredData);
    //   } else {
    //     setFilteredSuppliers(data.suppliers);
    //   }
    // };
  
    // if (loading) return <ActivityIndicator size="large" color="#0000ff" />;
    // if (error) return <Text>Error: {error.message}</Text>;
    
    //   return (
        
    //     <View style={styles.container}>
    //    <TextInput
    //       style={styles.searchBar}
    //       placeholder="Search by name or number"
    //       value={search}
    //       onChangeText={handleSearch}
    //     />
  
    //   <FlatList
    //     data={filteredSuppliers}
    //     keyExtractor={item => item.id}
    //     renderItem={({ item }) => (
    //       <SupplierItem name={item.name} number={item.number} />
    //     )}
    //   />
    //    </View>
    // );

     return (
    <View style={styles.supplierSection}>
      <Text style={styles.supplierName}>
        {data.supplier.name}
      </Text>
      <FlatList
        data={data.supplier.products}
        keyExtractor={(item) => item.id}
        
        renderItem={({ item:product }) => (
         
            <View style={styles.productRow}>
                <Image
                  source={{uri: `http://192.168.1.176:4005/uploads/images/${product.picture}` }}
                  style={styles.productImage}
                />
                
          <View style={styles.productInfo}>
            <Text style={styles.productName}>{product.name}</Text>
            <Text style={styles.productPrice}>Price: {product.price}$</Text>
            <Text style={styles.productName}>Code: {product.code}</Text>
            <Text style={styles.productName}>Category: {product.category}</Text>
            <Text style={styles.productName}>In Stock: {product.inStock}</Text>
            <Text style={styles.productName}>Quantity Per Box: {product.quantityPerBox}</Text>
          </View>
          </View>
        )}
      />
    </View>
  );
   
  }
  
  const styles = StyleSheet.create({

    supplierSection: {
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  supplierName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    color: "#333",
  },
  productRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  productImage: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 15,
    resizeMode: "cover",
    backgroundColor: "#f0f0f0",
  },

  
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#222",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
    color: "#666",
  },
  });