import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import {
  Coins,
  Flame,
  Gamepad2,
  Headphones,
  Home,
  Package,
  Search,
  Shirt,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Star,
  Ticket,
  Tv,
  Utensils,
  Wallet
} from 'lucide-react-native';
import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

type productsType = {
  id: number;
  title?: string;
  image: string;
  price: number;
  category: string;
  description: string;
};

export default function index() {
  const [data, setData] = useState<productsType[]>([]);
  const [filteredData, setFilteredData] = useState<productsType[]>([]);
  const [searchText, setSearchText] = useState('');
  const [cart, setCart] = useState<productsType[]>([]);
  const { width } = Dimensions.get('window');

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(result => {
        setData(result);
        setFilteredData(result);
      });
  }, []);

  /* ================= LOAD CART ================= */
  useEffect(() => {
    const loadCart = async () => {
      const storedCart = await AsyncStorage.getItem('cart');
      if (storedCart) setCart(JSON.parse(storedCart));
    };
    loadCart();
  }, []);

  /* ================= SEARCH LOGIC ================= */
  const handleSearch = (text: string) => {
    setSearchText(text);
    if (text.trim() === '') {
      setFilteredData(data);
    } else {
      const lower = text.toLowerCase();
      const filtered = data.filter(item =>
        item.title?.toLowerCase().includes(lower) ||
        item.description.toLowerCase().includes(lower) ||
        item.category.toLowerCase().includes(lower)
      );
      setFilteredData(filtered);
    }
  };

  const addToCart = async (product: productsType) => {
    const storedCart = await AsyncStorage.getItem('cart');
    const cartArray = storedCart ? JSON.parse(storedCart) : [];
    const updatedCart = [...cartArray, product];
    await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  /* ================= BANNER AUTO SLIDE ================= */
  const bannerImages = [
  'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f',
  'https://images.unsplash.com/photo-1512436991641-6745cdb1723f',
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
];


  const scrollRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (currentIndex + 1) % bannerImages.length;
      scrollRef.current?.scrollTo({
        x: nextIndex * 384,
        animated: true,
      });
      setCurrentIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      <StatusBar barStyle="light-content" backgroundColor="#f4511e" />

      {/* ================= HEADER ================= */}
      <View
        style={{
          backgroundColor: '#f4511e',
          paddingTop:
            Platform.OS === 'ios'
              ? 50
              : (StatusBar.currentHeight ?? 24) + 12,
          paddingBottom: 16,
          paddingHorizontal: 16,
        }}
      >
        {/* Search Bar & Cart */}
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View
            style={{
              flex: 1,
              backgroundColor: '#fff',
              borderRadius: 22,
              paddingHorizontal: 14,
              paddingVertical: 8,
              marginRight: 12,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Search size={18} color="#999" />
            <TextInput
              value={searchText}
              onChangeText={handleSearch}
              placeholder="Cari di Shopee"
              placeholderTextColor="#999"
              style={{
                flex: 1,
                marginLeft: 8,
                fontSize: 13,
                color: '#333',
                padding: 0,
              }}
            />
          </View>

          <Pressable
            onPress={() => router.push('/')}
            style={{ position: 'relative' }}
          >
            <ShoppingCart size={26} color="#fff" />
            {cart.length > 0 && (
              <View
                style={{
                  position: 'absolute',
                  top: -6,
                  right: -10,
                  backgroundColor: '#ff3b30',
                  minWidth: 18,
                  height: 18,
                  borderRadius: 9,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: 4,
                }}
              >
                <Text style={{ color: '#fff', fontSize: 11, fontWeight: '700' }}>
                  {cart.length}
                </Text>
              </View>
            )}
          </Pressable>
        </View>

        {/* Shortcut Menu */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 18,
          }}
        >
          {[
            { icon: Package, label: 'Pesanan' },
            { icon: Ticket, label: 'Voucher' },
            { icon: Wallet, label: 'ShopeePay' },
            { icon: Coins, label: 'Koin' },
            { icon: Tv, label: 'Live' },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <View key={index} style={{ alignItems: 'center', width: '20%' }}>
                <View
                  style={{
                    backgroundColor: '#fff',
                    width: 46,
                    height: 46,
                    borderRadius: 23,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 6,
                  }}
                >
                  <Icon size={22} color="#f4511e" />
                </View>
                <Text style={{ color: '#fff', fontSize: 11 }}>
                  {item.label}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {/* ================= CONTENT ================= */}
      <ScrollView
        contentContainerStyle={{
          paddingBottom: Platform.OS === 'ios' ? 140 : 110,
        }}
      >
        {/* ================= BANNER ================= */}
        <ScrollView
  ref={scrollRef}
  horizontal
  pagingEnabled
  showsHorizontalScrollIndicator={false}
  snapToInterval={width}
  decelerationRate="fast"
  contentContainerStyle={{ paddingHorizontal: 12, marginTop: 12 }}
>
  {bannerImages.map((img, index) => (
    <Image
      key={index}
      source={{ uri: img }}
      style={{
        width: width - 24,
        height: 160,
        marginRight: 12,
        borderRadius: 14,
      }}
    />
  ))}
</ScrollView>

        {/* ================= KATEGORI ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            marginTop: 12,
            paddingVertical: 16,
            paddingHorizontal: 8,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {[
              { icon: Flame, label: 'Flash Sale' },
              { icon: Gamepad2, label: 'Game' },
              { icon: Smartphone, label: 'Elektronik' },
              { icon: Shirt, label: 'Fashion' },
              { icon: Utensils, label: 'Food' },
              { icon: ShoppingBag, label: 'Market' },
              { icon: Home, label: 'Rumah' },
              { icon: Headphones, label: 'Aksesoris' },
              { icon: Sparkles, label: 'Beauty' },
              { icon: Star, label: 'Favorit' },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <View
                  key={index}
                  style={{
                    width: '20%',
                    alignItems: 'center',
                    marginBottom: 18,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: '#f4511e',
                      width: 46,
                      height: 46,
                      borderRadius: 23,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: 6,
                    }}
                  >
                    <Icon size={20} color="#fff" />
                  </View>
                  <Text
                    style={{
                      fontSize: 11,
                      textAlign: 'center',
                      color: '#333',
                    }}
                  >
                    {item.label}
                  </Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* ================= FLASH SALE ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            marginTop: 12,
            paddingVertical: 16,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: 16,
              marginBottom: 12,
              alignItems: 'center',
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Flame size={18} color="#f4511e" />
              <Text
                style={{
                  fontWeight: '700',
                  fontSize: 16,
                  marginLeft: 6,
                }}
              >
                Flash Sale
              </Text>
            </View>
            <TouchableOpacity>
              <Text style={{ color: '#f4511e', fontWeight: '600', fontSize: 13 }}>
                Lihat Semua
              </Text>
            </TouchableOpacity>

          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {filteredData.slice(0, 6).map((products) => (
              <View
                key={products.id}
                style={{
                  width: 130,
                  marginRight: 12,
                }}
              >
                <Pressable
                  onPress={() =>
                    router.push({
                      pathname: "/detailproduct",
                      params: { product: JSON.stringify(products) },
                    })
                  }
                >
                  <View
                    style={{
                      backgroundColor: '#fafafa',
                      borderRadius: 14,
                      padding: 10,
                      alignItems: 'center',
                    }}
                  >
                    <Image
                      source={{ uri: products.image }}
                      style={{
                        width: 80,
                        height: 80,
                        resizeMode: 'contain',
                      }}
                    />
                  </View>

                  <Text
                    style={{
                      fontWeight: '700',
                      marginTop: 6,
                      color: '#f4511e',
                      fontSize: 13,
                    }}
                  >
                    ${products.price}
                  </Text>

                  <View
                    style={{
                      backgroundColor: '#ffe6e0',
                      height: 6,
                      borderRadius: 3,
                      marginTop: 4,
                    }}
                  >
                    <View
                      style={{
                        width: `${Math.floor(Math.random() * 80 + 10)}%`,
                        height: 6,
                        backgroundColor: '#f4511e',
                        borderRadius: 3,
                      }}
                    />
                  </View>
                </Pressable>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* ================= PRODUK GRID ================= */}
        <View style={{ marginTop: 12, paddingHorizontal: 12 }}>
          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {filteredData.map((products) => (
              <Pressable
                key={products.id}
                onPress={() =>
                  router.push({
                    pathname: "/detailproduct",
                    params: { product: JSON.stringify(products) },
                  })
                }
                style={{ width: '48%' }}
              >
                <View
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 16,
                    marginBottom: 16,
                    overflow: 'hidden',
                    elevation: 2,
                    shadowColor: '#000',
                    shadowOpacity: 0.05,
                    shadowRadius: 4,
                  }}
                >
                  <View
                    style={{
                      backgroundColor: '#fafafa',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 14,
                    }}
                  >
                    <Image
                      source={{ uri: products.image }}
                      style={{
                        width: 110,
                        height: 110,
                        resizeMode: 'contain',
                      }}
                    />
                  </View>

                  <View style={{ padding: 12 }}>
                    <Text
                      numberOfLines={2}
                      style={{
                        fontSize: 13,
                        color: '#333',
                        marginBottom: 6,
                        lineHeight: 18,
                      }}
                    >
                      {products.description}
                    </Text>

                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: '700',
                        color: '#f4511e',
                        marginBottom: 6,
                      }}
                    >
                      ${products.price}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{ fontSize: 11, color: '#999' }}>
                        ⭐ 4.8 | Terjual 1k+
                      </Text>
                    </View>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
