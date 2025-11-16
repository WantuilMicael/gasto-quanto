import { Double, Float } from "react-native/Libraries/Types/CodegenTypes";

export interface CalculoResposta{
    custo?: string;
    erro?: string;
}

export function calcularGastoRota(
    distancia: Double,
    kmPorLitro: Double,
    valorCombustivel: Double
): CalculoResposta {

    const d = Number(distancia);
    const km = Number(kmPorLitro);
    const valor = Number(valorCombustivel)

    if (!d || !km || !valor) {
        return {erro: "Preencha todos os campos corretamente!"}
    }

    const litros = d / km;
    const custo = litros * valor;

    return {custo: custo.toFixed(2)};

}