import { View, Text, Image, StyleSheet } from "react-native"
import { Subtitle } from "../components/subtitle"
import { Title } from "../components/title"
import { Button } from "../components/button"

const Screen = () => {
    const currencyCotation = () => {

    }

    return(
        <View style={styles.container}>
            <Image 
                style={styles.currencyImage}
                source={require('../assets/dolar.png')}
                resizeMode="contain"
            />

            <View style={styles.infoArea}>
                <Subtitle label="O dólar americano está:" />
                <Title price={99} />
                <Button 
                    label="Atualizar"
                    onPress={currencyCotation}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        backgroundColor: '#0B1C2D'
    },
    currencyImage: {
        width: 200,
        height: 180,
        marginBottom: 20
    },
    infoArea: {
        justifyContent: 'center',
        alignItems: 'center',
        gap: 30
    }
})

export default Screen