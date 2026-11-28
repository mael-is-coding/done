import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import LineBreak from './linebreak';
import StyledButton from './styled-button';
import StyledTextInput from './styled-text-input';
import Title from './title';

export default function AdHocTaskForm() {
    const [ taskTitle, setTaskTitle ] = useState<string>('New Ad Hoc Task');
    const [ taskDesc, setTaskDesc ] = useState<string>('Description');

    function SaveForm() {
        console.log(`FORM : \ntitle : ${taskTitle}\ndesc : ${taskDesc}`);
    }

    return <View style={style.fullScreen}>
        <Title text={taskTitle.length == 0 ? "New Ad Hoc Task" : taskTitle} />
        <LineBreak />

        <StyledTextInput
            i_title="name"
            i_placeholder="Task's name"
            i_setState={setTaskTitle}
        />
        <LineBreak />

        <StyledTextInput
            i_title="description"
            i_placeholder="Task's description"
            i_setState={setTaskDesc}
            multiline
            editable
        />
        <LineBreak />

        <StyledButton callback={SaveForm}/>
    </View>
}

const style = StyleSheet.create({

    title: {
        fontWeight: 'bold',
        fontSize: 40
    },

    fullScreen: {
        flex: 1
    }
})