import { Tabs } from "expo-router";

const _layout = () => {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Home',
                    headerShown: false
                }}
            />
            <Tabs.Screen
                name='search'
                options={{
                    title: 'search',
                    headerShow: false
                }}
            />

            <Tabs.Screen
                name='saved'
                options={{
                    title: 'saved',
                    headerShow: false
                }}
            />

            <Tabs.Screen
                name='profile'
                options={{
                    title: 'profile',
                    headerShow: false
                }}
            />

        </Tabs>
    )
}

export default _layout