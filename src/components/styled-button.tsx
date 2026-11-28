import { Pressable, StyleSheet, Text } from 'react-native';

export default function StyledButton(
    { callback } : { 
        callback: ({...args}) => void
    }
) {
    return <Pressable
        onPress={callback}
        style={styles.pressable_area}
    >
        <Text style={styles.text}>Save</Text>
    </Pressable>
}

const styles = StyleSheet.create({
    pressable_area: {
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: '#cc6dfc',
        borderRadius: 10
    },

    text: {
        color: '#fff',
        fontWeight: 'bold',
    }
})