import { Text } from 'react-native';

export default function Title({text, size}:{ 
    text: string, 
    size?: number 
}) {
    return <Text style={{
        fontWeight: 'bold',
        fontSize: size || 45
    }}>{ text }</Text>
}
