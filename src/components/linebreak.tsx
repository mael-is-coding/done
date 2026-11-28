import { Text } from "react-native";

export default function LineBreak({ amount }:{ 
        amount?: number,
    }) 
    {
    const text_elements: React.JSX.Element[] = [];
    for (let idx = 0; idx < (amount || 1); idx++) {
        text_elements.push(<Text key={idx}></Text>);
    }

    return <>{text_elements.map((text) => text)}</>
}