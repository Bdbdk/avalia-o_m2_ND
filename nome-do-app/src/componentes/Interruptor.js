import { useState } from 'react';
import { View, Text, Button, StyleSheet, } from 'react-native';

export default function Interruptor(props) {
    const [ligado, setLigado] = useState(false);

    return (
        <View>
            <Text>{props.nome} - {ligado ? 'Desligar' : 'Ligar'}</Text>
            <Button title={!ligado ? 'Desligar' : 'Ligar'}
                onPress={() => setLigado(!ligado)} />
        </View>
    )

}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    }, titulo: {
        fontSize: 30,
        fontWeight: 'bold',
    }

})