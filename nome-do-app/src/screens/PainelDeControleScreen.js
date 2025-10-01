import { StyleSheet, Text, View } from 'react-native';
import Interruptor from '../componentes/Interruptor'

export default function screens() {
    return (
                   <View style={styles.container}>
            
                        <View style={styles.titulo}>
                            <Text>Painel de Controle da Casa</Text>
                        </View>
            
                        <Interruptor nome={'Sala'}/>
                        <Interruptor nome={'Cozinha'}/>
                        <Interruptor nome={'Quarto'}/>

                    </View>

    )
}


const styles = StyleSheet.create({
    container: {
        flex:1,
        padding: 20,
    }, titulo: {
        fontSize: 20,
        fontWeight: 'bold',
    }

})