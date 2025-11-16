import React, {useState} from "react";

import {Text, TextInput, TouchableOpacity, View} from 'react-native';

import { style } from "./styles";
import { themas } from "../../global/themes";
import {MaterialIcons} from '@expo/vector-icons';

import { calcularGastoRota } from "../../controlers/calculocombustivel";

export default function home(){

    const [origem, setOrigem] = useState("");
    const [destino, setDestino] = useState("");
    const [distancia, setDistancia] = useState("");
    const [kmPorLitro, setKmPorLitro] = useState("");
    const [valorCombustivel, setValorCombustivel] = useState("");
    const [resultado, setResultado] = useState<string | null>(null);

    const calcular = () => {

        const distanciaNum = parseFloat(distancia);
        const kmPorLitroNum = parseFloat(kmPorLitro);
        const valorCombustivelNum = parseFloat(valorCombustivel);

        const resposta = calcularGastoRota(distanciaNum, kmPorLitroNum, valorCombustivelNum);

        if (resposta.erro){
            alert(resposta.erro);
            return;
        }

        setResultado(resposta.custo ?? null);
    }

    return(
        <View style={style.container}>

            <View style={style.boxTop}>
                <Text style={style.textUser}> Bem vindo, Wessh!</Text>
                <MaterialIcons name="exit-to-app" size={40} color={themas.colors.textcolor} paddingRight={30}/>
            </View>

            <View style={style.boxMid}>
                <View style={style.titleMid}>
                    <Text style={style.textTitle}> Calcule sua rota </Text>
                </View>

                <View style={style.formMid}>
                    
                    <View style={style.row}>
                        <View style={[style.inputGroup, { marginRight: 10 }]}>
                            <Text>Origem</Text>
                            <TextInput style={style.input}
                                        value={origem}
                                        onChangeText={setOrigem}
                            />
                        </View>

                        <View style={style.inputGroup}>
                            <Text>Destino</Text>
                            <TextInput style={style.input}
                                        value={destino}
                                        onChangeText={setDestino}
                            />
                        </View>
                    </View>

                    <View style={style.inputGroupFull}>
                        <Text>Distância a ser percorrida</Text>
                        <TextInput style={style.inputFull} 
                                    keyboardType="numeric"
                                    value={distancia}
                                    onChangeText={setDistancia}
                        />
                    </View>

                    <View style={style.row}>
                        <View style={[style.inputGroup, { marginRight: 10 }]}>
                            <Text>Consumo km/l</Text>
                            <TextInput style={style.input}
                                        keyboardType="numeric"
                                        value={kmPorLitro}
                                        onChangeText={setKmPorLitro}
                            
                            />
                        </View>

                        <View style={style.inputGroup}>
                            <Text>Valor do por Litro</Text>
                            <TextInput style={style.input}
                                        keyboardType="numeric"
                                        value={valorCombustivel}
                                        onChangeText={setValorCombustivel}
                            />
                        </View>
                    </View>

                    <TouchableOpacity style={style.botao} onPress={calcular}>
                        <Text style={style.botaoTexto}>Calcular</Text>
                    </TouchableOpacity>  

                </View>

                <View style={style.resultMid}>
                    {resultado && (
                        <Text style={style.textResult}>
                            De {origem} até {destino}, você vai gastar
                                <Text style={style.textValue}> R$ {resultado} </Text>
                        </Text>
                    )}
                 </View>       

            </View>

            <View style={style.boxBotton}>
                    <MaterialIcons name="person" size={60} color={themas.colors.textcolor} />
                    <MaterialIcons name="home" size={60} color={themas.colors.textcolor} paddingLeft={80} />
                    <MaterialIcons name="location-on" size={60} color={themas.colors.textcolor} paddingLeft={80}/>
            </View>

        </View>
    );
}
