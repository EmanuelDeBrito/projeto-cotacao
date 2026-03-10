import { Text, StyleSheet } from "react-native"

type Props = {
    label: string
}

export const Subtitle = ({ label }: Props) => {
    return(
        <Text style={styles.label}>{label}</Text>
    )
}

const styles = StyleSheet.create({
    label: {
        color: '#CCC',
        fontSize: 26
    }
})