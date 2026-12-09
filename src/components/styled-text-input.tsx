import { Dispatch, SetStateAction } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';

export default function StyledTextInput({i_title, i_placeholder, i_setState, multiline, editable}:{
    i_title: string,
    i_placeholder: string,
    i_setState: Dispatch<SetStateAction<string>>
    multiline?: true,
    editable?: true
}) {
    return <View>
        <Text style={style.input_title}>{i_title}</Text>
        <TextInput 
            style={style.text_input}
            placeholder={i_placeholder}
            onChangeText={i_setState}
            multiline={multiline}
            editable={editable}
        />
    </View>
} 

const style = StyleSheet.create({
    input_title: {
        position: 'absolute',
        top: -10,
        left: 10,
        backgroundColor: '#fff',
        zIndex: 1
    },

    text_input: {
        position: 'relative',
        borderColor: '#cc6dfc',
        borderWidth: 2
    }
})

