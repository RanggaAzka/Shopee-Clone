import { router, useLocalSearchParams } from 'expo-router';
import {
  ArrowLeft,
  MessageCircle,
  ShoppingCart,
  Star,
  Store
} from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import {
  Image,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type productsType = {
  id: number;
  image: string;
  price: number;
  category: string;
  description: string;
  title: string;
};

export default function detailproduct() {
  const parameter = useLocalSearchParams();
  const product: productsType = JSON.parse(parameter.product as string);
  const [data, setData] = useState<productsType[]>([]);
  const [liked, setLiked] = React.useState(false);


  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => response.json())
      .then(result => setData(result));
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      {/* ================= HEADER ================= */}
      <View
        style={{
          backgroundColor: '#fff',
          paddingTop:
            Platform.OS === 'ios'
              ? 50
              : (StatusBar.currentHeight ?? 24) + 12,
          paddingBottom: 12,
          paddingHorizontal: 16,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 0.5,
          borderColor: '#eee',
        }}
      >
        <TouchableOpacity onPress={() => router.back()}>
          <ArrowLeft size={22} color="#333" />
        </TouchableOpacity>

        <Text style={{ fontWeight: '700', fontSize: 16 }}>Detail Produk</Text>

        <TouchableOpacity onPress={() => setLiked(!liked)}>
          <ShoppingCart size={22} color="#f4511e" />
        </TouchableOpacity>
      </View>


      {/* ================= CONTENT ================= */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 90 }} // ← penting!
      >

        {/* ================= IMAGE ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            alignItems: 'center',
            paddingVertical: 24,
          }}
        >
          <Image
            source={{ uri: product.image }}
            style={{
              width: 260,
              height: 260,
              resizeMode: 'contain',
            }}
          />
        </View>

        {/* ================= PRICE & TITLE ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: 16,
            paddingTop: 12,
            paddingBottom: 16,
            borderBottomWidth: 8,
            borderColor: '#f5f5f5',
          }}
        >
          <Text
            style={{
              color: '#f4511e',
              fontSize: 22,
              fontWeight: '800',
              marginBottom: 6,
            }}
          >
            ${product.price}
          </Text>

          <Text
            style={{
              fontSize: 15,
              fontWeight: '600',
              color: '#222',
              lineHeight: 22,
            }}
          >
            {product.title}
          </Text>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 8,
            }}
          >
            <Star size={14} color="#fbbf24" fill="#fbbf24" />
            <Text style={{ marginLeft: 4, fontSize: 12, color: '#666' }}>
              4.8 | Terjual 1k+
            </Text>
          </View>
        </View>

        {/* ================= STORE INFO ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: 16,
            paddingVertical: 16,
            borderBottomWidth: 8,
            borderColor: '#f5f5f5',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View
              style={{
                backgroundColor: '#f4511e',
                width: 48,
                height: 48,
                borderRadius: 24,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Store size={24} color="#fff" />
            </View>

            <View style={{ marginLeft: 12 }}>
              <Text style={{ fontWeight: '700', fontSize: 14 }}>
                Toko Resmi Shopee
              </Text>
              <Text style={{ fontSize: 11, color: '#777', marginTop: 2 }}>
                ⭐ 4.9 | Aktif 2 jam lalu
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={{
              borderWidth: 1,
              borderColor: '#f4511e',
              borderRadius: 16,
              paddingHorizontal: 14,
              paddingVertical: 6,
            }}
          >
            <Text style={{ color: '#f4511e', fontSize: 12, fontWeight: '600' }}>
              Kunjungi Toko
            </Text>
          </TouchableOpacity>
        </View>

        {/* ================= INFO ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: 16,
            paddingVertical: 16,
            borderBottomWidth: 8,
            borderColor: '#f5f5f5',
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: '700',
              marginBottom: 10,
            }}
          >
            Informasi Produk
          </Text>

          <View style={{ flexDirection: 'row', marginBottom: 8 }}>
            <Text style={{ width: 100, fontSize: 12, color: '#777' }}>
              Kategori
            </Text>
            <Text style={{ fontSize: 12, color: '#333' }}>
              {product.category}
            </Text>
          </View>

          <View style={{ flexDirection: 'row' }}>
            <Text style={{ width: 100, fontSize: 12, color: '#777' }}>
              Kondisi
            </Text>
            <Text style={{ fontSize: 12, color: '#333' }}>Baru</Text>
          </View>
        </View>

        {/* ================= DESCRIPTION ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            paddingHorizontal: 16,
            paddingVertical: 16,
            borderBottomWidth: 8,
            borderColor: '#f5f5f5',
          }}
        >
          <Text
            style={{
              fontSize: 14,
              fontWeight: '700',
              marginBottom: 10,
            }}
          >
            Deskripsi Produk
          </Text>

          <Text
            style={{
              fontSize: 13,
              color: '#444',
              lineHeight: 20,
            }}
          >
            {product.description}
          </Text>
        </View>

        {/* ================= PRODUK LAIN DARI TOKO INI ================= */}
        <View
          style={{
            backgroundColor: '#fff',
            paddingVertical: 16,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              paddingHorizontal: 16,
              marginBottom: 12,
            }}
          >
            <Text style={{ fontWeight: '700', fontSize: 14 }}>
              Produk Lain dari Toko Ini
            </Text>
            <TouchableOpacity>
              <Text style={{ color: '#f4511e', fontSize: 12 }}>Lihat Semua</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16 }}
          >
            {[
              {
                id: 1,
                image: 'https://images.unsplash.com/photo-1519744792095-2f2205e87b6f',
                title: 'Leather Backpack Casual',
                price: 89.99,
              },
              {
                id: 2,
                image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10',
                title: 'Stylish Travel Bag',
                price: 72.5,
              },
              {
                id: 3,
                image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519',
                title: 'Minimalist Laptop Bag',
                price: 65.0,
              },
              {
                id: 4,
                image: 'https://images.unsplash.com/photo-1585386959984-a4155224a1c1',
                title: 'Outdoor Hiking Backpack',
                price: 99.0,
              },
            ].map((item) => (
              <View
                key={item.id}
                style={{
                  width: 120,
                  marginRight: 12,
                }}
              >
                <View
                  style={{
                    backgroundColor: '#fafafa',
                    borderRadius: 12,
                    padding: 10,
                    alignItems: 'center',
                  }}
                >
                  <Image
                    source={{ uri: item.image }}
                    style={{
                      width: 80,
                      height: 80,
                      resizeMode: 'contain',
                    }}
                  />
                </View>

                <Text
                  numberOfLines={2}
                  style={{
                    fontSize: 12,
                    marginTop: 6,
                    color: '#333',
                  }}
                >
                  {item.title}
                </Text>

                <Text
                  style={{
                    fontWeight: '700',
                    fontSize: 13,
                    color: '#f4511e',
                    marginTop: 4,
                  }}
                >
                  ${item.price}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>

        <View
          style={{
            backgroundColor: '#fff',
            marginTop: 12,
            padding: 16,
          }}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <Text style={{ fontWeight: '600', fontSize: 14 }}>Beli Lagi</Text>
            <TouchableOpacity>
              <Text style={{ color: '#ee4d2d', fontSize: 13 }}>Lihat Semua</Text>
            </TouchableOpacity>

          </View>

          <View
            style={{
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
            }}
          >
            {data.slice(0, 6).map((products) => (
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
                    backgroundColor: '#fff',
                    borderRadius: 6,
                    marginBottom: 12,
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: '#eee',
                  }}
                >
                  {/* Image */}
                  <View
                    style={{
                      backgroundColor: '#fafafa',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 10,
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

                  {/* Info */}
                  <View style={{ padding: 10 }}>
                    <Text
                      style={{
                        fontSize: 11,
                        color: '#999',
                        marginBottom: 4,
                        textTransform: 'capitalize',
                      }}
                    >
                      {products.category}
                    </Text>

                    <Text
                      style={{
                        fontSize: 15,
                        fontWeight: 'bold',
                        color: '#ee4d2d',
                        marginBottom: 6,
                      }}
                    >
                      ${products.price}
                    </Text>

                    <Text
                      style={{
                        fontSize: 12,
                        color: '#555',
                        lineHeight: 16,
                      }}
                      numberOfLines={2}
                    >
                      {products.description}
                    </Text>
                  </View>
                </View>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* ================= BOTTOM BAR ================= */}
      <View
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          backgroundColor: '#fff',
          borderTopWidth: 0.5,
          borderColor: '#eee',
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 10,
          paddingHorizontal: 12,
        }}
      >
        <TouchableOpacity
          style={{
            width: 56,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <MessageCircle size={22} color="#f4511e" />
          <Text style={{ fontSize: 10, color: '#f4511e', marginTop: 2 }}>
            Chat
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            width: 56,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <ShoppingCart size={22} color="#f4511e" />
          <Text style={{ fontSize: 10, color: '#f4511e', marginTop: 2 }}>
            Keranjang
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: '#f4511e',
            marginLeft: 12,
            borderRadius: 24,
            alignItems: 'center',
            justifyContent: 'center',
            height: 44,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 14, fontWeight: '700' }}>
            Beli Sekarang
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
