import { Text, StyleSheet } from "react-native"

type Props = {
    price: number
}

export const Title = ({ price }: Props) => {
    return(
        <Text style={styles.label}>R$ {price.toFixed(2)}</Text>
    )
}

const styles = StyleSheet.create({
    label: {
        color: '#FFF',
        fontSize: 50,
        fontWeight: 'bold'
    }
})