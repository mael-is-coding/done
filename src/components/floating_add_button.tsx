import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Pressable, StyleSheet } from 'react-native';

export default function FloatingAddButton(
    { callback, color } : { 
        callback: ({...args}) => void, 
        color?: string 
    }
) {
    return <Pressable
        onPress={callback}
        style={styles.pressable_area}
    >
        <FontAwesome name="pencil" size={25} color={color ? color : "#fff" } style={styles.icon} />
    </Pressable>
}

const styles = StyleSheet.create({
    pressable_area: {
        position: 'absolute',
        bottom: 40,
        right: 40,
        width: 65,
        height: 65,
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#cc6dfc',
        borderRadius: 10
    },

    icon: {
        padding: 20
    }
})