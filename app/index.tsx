import { View, Text, Image, StyleSheet } from "react-native"
import { Subtitle } from "../components/subtitle"
import { Title } from "../components/title"
import { Button } from "../components/button"
import { useEffect, useState } from "react"
import { getUsdQuotation } from "../services/awesome-api"

const Screen = () => {
    const [quotationValue, setQuotationValue] = useState<number>(0)
    const [loading, setLoading] = useState(false)

    const currencyCotation = async () => {
        setLoading(true)
        const response = await getUsdQuotation()
        setQuotationValue(response)
        setLoading(false)
    }

    useEffect(() => {
        currencyCotation()
    }, [])

    return(
        <View style={styles.container}>
            <Image 
                style={styles.currencyImage}
                source={require('../assets/dolar.png')}
                resizeMode="contain"
            />

            {loading &&
                <Subtitle label="Carregando..." />
            }

            {!loading && 
                <View style={styles.infoArea}>
                    <Subtitle label="O dólar americano está valendo:" />
                    <Title price={quotationValue} />
                    <Button 
                        label="Atualizar"
                        onPress={currencyCotation}
                    />
                </View>
            }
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