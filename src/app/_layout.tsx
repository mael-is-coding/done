import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

const ICON_SIZE=27

export default function RootLayout() {
  return <Tabs screenOptions={{tabBarActiveTintColor: '#cc6dfc'}}>
    <Tabs.Screen 
      name="index"
      options={{
        title: "Dashboard",
        tabBarIcon: ({color}) => <FontAwesome name="table" color={color?.toString()} size={ICON_SIZE} />
      }}
    />
    <Tabs.Screen
      name="recurring-tasks" 
      options={{
        title: "Recurring Tasks",
        tabBarIcon: ({ color }) => <FontAwesome name="calendar" color={color?.toString()} size={ICON_SIZE} />
      }}
    />
    <Tabs.Screen
      name="adhoc-tasks"
      options={{
        title: "Ad Hoc Tasks",
        tabBarIcon: ({ color }) => <FontAwesome name="clock-o" color={color?.toString()} size={ICON_SIZE} />
      }}
    />
  </Tabs>;
}
