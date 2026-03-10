import { Pressable, Text, StyleSheet } from "react-native"

type Props = {
    label: string,
    onPress: () => void
}

export const Button = ({ label, onPress }: Props) => {
    return(
        <Pressable
            style={styles.container}
            onPress={onPress}
        >
            <Text style={styles.buttonText}>{label}</Text>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 30,
        paddingVertical: 10,
        backgroundColor: '#C0E864',
        borderRadius: 10
    },
    buttonText: {
        color: '#000',
        fontSize: 17,
        fontWeight: 'bold'
    }
})