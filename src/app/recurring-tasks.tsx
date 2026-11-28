import { StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ReccurringTasks() {
    return <SafeAreaView>
        <View style={style.screen}></View>
    </SafeAreaView>
}

const style = StyleSheet.create({
    screen: {
        flex: 1
    }
})