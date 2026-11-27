import FloatingAddButton from '@/components/floating_add_button';
import { SafeAreaView } from 'react-native-safe-area-context';

function ServiceCallPlaceholder() {
    console.log("the button works");
}

export default function AdHocTasks() {
    return <SafeAreaView>
        <FloatingAddButton callback={ServiceCallPlaceholder}></FloatingAddButton>
    </SafeAreaView>
}
