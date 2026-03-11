const baseUrl = 'https://economia.awesomeapi.com.br/json/last/'

export const getUsdQuotation = async () => {
    try{
        const request = await fetch(baseUrl + 'USD-BRL')
        const json = await request.json()

        if(json.USDBRL){
            const quotation = parseFloat(json.USDBRL.ask)
            console.log(quotation)
            return quotation
        }

        return 0
    }catch(error){
        return 0
    }
}

export const getEurQuotation = async () => {
    try{
        const request = await fetch(baseUrl + 'EUR-BRL')
        const json = await request.json()

        if(json.EURBRL){
            const quotation = parseFloat(json.EURBRL.ask)
            console.log(quotation)
            return quotation
        }

        return 0
    }catch(error){
        return 0
    }
}