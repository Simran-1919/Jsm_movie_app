import { Tabs } from "expo-router";
import { Image, View } from "react-native";
import { images } from "@/aiassets/constants/images";

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarStyle: {
                    backgroundColor: '#1A1A1A',
                    borderTopWidth: 0,
                    height: 75,
                    paddingBottom: 10,
                    paddingTop: 8,
                },
                tabBarItemStyle: {
                    borderRadius: 10,
                    marginHorizontal: 4,
                },
                tabBarActiveTintColor: '#FFD700',
                tabBarInactiveTintColor: '#888888',
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '600',
                    marginTop: 4,
                },
            }}
        >
            {/* 🏠 Home Tab */}
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false,
                    tabBarIcon: ({ focused }: { focused: boolean }) => (
                        <View style={{
                            width: 50,
                            height: 38,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 8,
                            backgroundColor: focused ? '#333333' : 'transparent',
                        }}>
                            <Image
                                source={images.home}
                                resizeMode="contain"
                                style={{
                                    width: 24,
                                    height: 24,
                                    tintColor: focused ? '#FFD700' : '#555555',
                                }}
                            />
                        </View>
                    ),
                }}
            />

            {/* 🔍 Search Tab */}
            <Tabs.Screen
                name="search"
                options={{
                    title: 'Search',
                    headerShown: false,
                    tabBarIcon: ({ focused }: { focused: boolean }) => (
                        <View style={{
                            width: 50,
                            height: 38,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 8,
                            backgroundColor: focused ? '#333333' : 'transparent',
                        }}>
                            <Image
                                source={images.search}
                                resizeMode="contain"
                                style={{
                                    width: 24,
                                    height: 24,
                                    tintColor: focused ? '#FFD700' : '#555555',
                                }}
                            />
                        </View>
                    ),
                }}
            />

            {/* 💾 Saved Tab */}
            <Tabs.Screen
                name="saved"
                options={{
                    title: 'Saved',
                    headerShown: false,
                    tabBarIcon: ({ focused }: { focused: boolean }) => (
                        <View style={{
                            width: 50,
                            height: 38,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 8,
                            backgroundColor: focused ? '#333333' : 'transparent',
                        }}>
                            <Image
                                source={images.saved}
                                resizeMode="contain"
                                style={{
                                    width: 24,
                                    height: 24,
                                    tintColor: focused ? '#FFD700' : '#555555',
                                }}
                            />
                        </View>
                    ),
                }}
            />

            {/* 👤 Profile Tab */}
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    headerShown: false,
                    tabBarIcon: ({ focused }: { focused: boolean }) => (
                        <View style={{
                            width: 50,
                            height: 38,
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderRadius: 8,
                            backgroundColor: focused ? '#333333' : 'transparent',
                        }}>
                            <Image
                                source={images.profile}
                                resizeMode="contain"
                                style={{
                                    width: 24,
                                    height: 24,
                                    tintColor: focused ? '#FFD700' : '#555555',
                                }}
                            />
                        </View>
                    ),
                }}
            />
        </Tabs>
    );
};

export default _layout;