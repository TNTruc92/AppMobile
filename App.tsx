import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';

export default function App() {
  return (
  <SafeAreaView style={styles.container}>

    {/* HEADER */}
    <View style={styles.header}>

      <TouchableOpacity style={styles.circle}>
        <Text style={styles.icon}>←</Text>
      </TouchableOpacity>

      <View style={styles.rightMenu}>

        <TouchableOpacity style={styles.circle}>
          <Text style={styles.icon}>🔍</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.circle}>
          <Text style={styles.icon}>▦</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.greenCircle}>
          <Text style={styles.icon}>☰</Text>
        </TouchableOpacity>

      </View>

    </View>

    {/* TITLE */}
    <View style={styles.titleContainer}>
      <Text style={styles.title}>T-Shirt</Text>
      <Text style={styles.subTitle}>170 Product</Text>
    </View>

    {/* PRODUCT 1 */}
    <View style={styles.productCard}>

      <View style={styles.imageBox}>
        <Image
          source={{ uri: 'https://aothun24h.vn/UserFile/editor/ao-thun-nam-nu-va-nhung-khac-biet-thu-vi-0409.jpg' }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.productName}>T-Shirt Hathem</Text>
        <Text style={styles.price}>$30.00</Text>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      </View>

    </View>

    {/* PRODUCT 2 */}
    <View style={styles.productCard}>

      <View style={styles.imageBox}>
        <Image
          source={{ uri: 'https://aothun24h.vn/UserFile/editor/ao-thun-nu-0409.jpg' }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.productName}>Jacket Reffle Women</Text>
        <Text style={styles.price}>$50.00</Text>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      </View>

    </View>

    {/* PRODUCT 3 */}
    <View style={styles.productCard}>

      <View style={styles.imageBox}>
        <Image
          source={{ uri: 'https://aothun24h.vn/UserFile/editor/ao-thun-nam-040901.jpg' }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.productName}>T-Shirt Hathem</Text>
        <Text style={styles.price}>$25.00</Text>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      </View>

    </View>

    {/* PRODUCT 4 */}
    <View style={styles.productCard}>

      <View style={styles.imageBox}>
        <Image
          source={{ uri: 'https://pos.nvncdn.com/492284-9176/ps/20241218_TxnCyB4Lgp.jpeg?v=1734513305' }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.productName}>T-Shirt Hathem</Text>
        <Text style={styles.price}>$15.00</Text>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      </View>

    </View>

    {/* PRODUCT 5 */}
    <View style={styles.productCard}>

      <View style={styles.imageBox}>
        <Image
          source={{ uri: 'https://aothun24h.vn/UserFile/editor/ao-thun-nam-co-tim-0409.jpg' }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.productName}>T-Shirt Hathem</Text>
        <Text style={styles.price}>$10.00</Text>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      </View>

    </View>

{/* PRODUCT 6 */}
    <View style={styles.productCard}>

      <View style={styles.imageBox}>
        <Image
          source={{ uri: 'https://assets.adidas.com/images/h_2000,f_auto,q_auto,fl_lossy,c_fill,g_auto/f62456e0375f4283b84c7551f75ce6a9_9366/Ao_Polo_Waffle_Ngan_Tay_trang_JV9265_25_model.jpg' }}
          style={{
            width: '100%',
            height: '100%',
          }}
          resizeMode="cover"
        />
      </View>

      <View style={styles.info}>
        <Text style={styles.productName}>Polo Shirt</Text>
        <Text style={styles.price}>$10.00</Text>
      </View>

      <View style={styles.rightSide}>
        <TouchableOpacity>
          <Text style={styles.heart}>♡</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrowButton}>
          <Text style={styles.arrow}>➜</Text>
        </TouchableOpacity>
      </View>

    </View>
  </SafeAreaView>
);
}



const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',

    paddingHorizontal: 20,
    marginTop: 15,
    marginBottom: 20,
  },

  rightMenu: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  circle: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: '#FFFFFF',

    justifyContent: 'center',
    alignItems: 'center',

    borderWidth: 1,
    borderColor: '#E5E5E5',

    marginLeft: 10,
  },

  greenCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,

    backgroundColor: '#73F34B',

    justifyContent: 'center',
    alignItems: 'center',

    marginLeft: 10,
  },

  icon: {
    fontSize: 20,
    color: '#000',
  },

  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginHorizontal: 20,
    marginBottom: 20,
  },

  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#000',
  },

  subTitle: {
    textAlign: 'right',
    fontWeight: 'bold',
    fontSize: 20,
    color: '#0f0a0a',
    marginTop: 4,
  },

  productCard: {
    flexDirection: 'row',
    alignItems: 'center',

    backgroundColor: '#F8F8F8',

    borderRadius: 22,

    paddingVertical: 12,
    paddingHorizontal: 14,

    marginHorizontal: 20,
    marginBottom: 15,
  },

  imageBox: {
    width: 70,
    height: 70,

    borderRadius: 15,

    backgroundColor: '#DDDDDD',

    justifyContent: 'center',
    alignItems: 'center',
  },

  info: {
    flex: 1,
    marginLeft: 15,
  },

  productName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111',
  },

  price: {
    fontSize: 16,
    color: '#777',
    marginTop: 6,
  },

  rightSide: {
    justifyContent: 'space-between',
    alignItems: 'center',

    height: 70,
  },

  heart: {
    fontSize: 24,
    color: '#222',
  },

  arrowButton: {
    width: 42,
    height: 42,

    borderRadius: 21,

    backgroundColor: '#73F34B',

    justifyContent: 'center',
    alignItems: 'center',
  },

  arrow: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
});
