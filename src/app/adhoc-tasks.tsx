import AdHocTaskForm from '@/components/adhoc-task-form';
import FloatingAddButton from '@/components/floating_add_button';
import { useState } from 'react';
import { Modal, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AdHocTasks() {
    const [ modalVisible, setModalVisible ] = useState<boolean>(false);

    const cb = () => {setModalVisible(true)}

    return <SafeAreaView style={style.screen}>
            <Modal
                visible={modalVisible}
                animationType='fade'
                onRequestClose={() => setModalVisible(false)}
            >
                <AdHocTaskForm />
            </Modal>
            <FloatingAddButton callback={cb}></FloatingAddButton>
    </SafeAreaView>
}

const style = StyleSheet.create({
    screen: {
        flex: 1
        
    }
})
