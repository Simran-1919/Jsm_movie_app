import { Tabs } from "expo-router";
import { Image, ImageBackground, Text, View } from "react-native";
import { images } from "@/aiassets/constants/images";
import { icons } from "@/aiassets/constants/icons";

type TabIconProps = {
    focused: boolean;
    icon: any;
    label: string;
};

const TabIcon = ({ focused, icon, label }: TabIconProps) => {
    if (focused) {
        return (
            <ImageBackground
                source={images.highlight}
                style={{
                    width: 110,
                    height: 50,
                    flexDirection: "row",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 25, // half of height for rounded pill shape
                    overflow: "hidden",
                    marginTop: 20,
                }}
            >
                <Image
                    source={icon}
                    style={{ tintColor: "#151312", width: 24, height: 24 }}
                />
                <Text
                    style={{
                        color: "#000000",
                        fontSize: 16,
                        fontWeight: "600",
                        marginLeft: 8,
                    }}
                >
                    {label}
                </Text>
            </ImageBackground>
        );
    }

    return (
        <View className="size-full justify-center items-center mt-4 rounded-full">
            <Image
                source={icon}
                style={{ tintColor: "#A8B5DB", width: 20, height: 20 }}
            />
        </View>
    );
};

const _layout = () => {
    return (
        <Tabs
            screenOptions={{
                tabBarShowLabel: false,
                tabBarItemStyle: {
                    width: '100%',
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                },
                tabBarStyle: {
                    backgroundColor: '#0f0D23',
                    borderRadius: 50,
                    marginHorizontal: 20,
                    marginBottom: 36,
                    height: 52,
                    position: 'absolute',
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: '#0f0d23',
                }
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
                        <TabIcon focused={focused} icon={icons.home} label="Home" />
                    ),
                }}
            />

            <Tabs.Screen
                name="search"
                options={{
                    title: "Search",
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
                        <TabIcon focused={focused} icon={icons.search} label="Search" />
                    ),
                }}
            />

            <Tabs.Screen
                name="saved"
                options={{
                    title: "Saved",
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
                        <TabIcon focused={focused} icon={icons.save} label="Saved" />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Profile",
                    headerShown: false,
                    tabBarIcon: ({ focused, color, size }: { focused: boolean; color: string; size: number }) => (
                        <TabIcon focused={focused} icon={icons.person} label="Profile" />
                    ),
                }}
            />
        </Tabs>
    );
};

export default _layout;
