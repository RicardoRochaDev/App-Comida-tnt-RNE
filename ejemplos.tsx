
export function Cuadrado(props: { color : string }){
    console.Log(props);
    return <View style={[styles.cuadrado, { backgroundColor: props.color}]}
}

//FORMA CORRECTA
//defino la variable color como "red" por defecto, es el que usa si no le mando nada
type CuadradoProps = {
    color ?: string;
};

export function Cuadrado({ color = "red" }: CuadradoProps) {
    return <View style={[styles.cuadrado, { backgroundColor: color }]} />;
}

// es quivalente al de arriba, no hay una forma correcta ponele...
export const Cuadrado = ({ color = "red" }: CuadradoProps) => {
    return <View style={[styles.cuadrado, {backgroundColor: color }]} />;
}

/////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////




/////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////


//normalmente se define este evento dentro del componente que lo use y de esta forma.
const click = () => {
    alert("Hola");
};
// MyScrollView seria como mi componente cascara y adentro le digo que renderize lo que hay en los hijos
function MyScrollView(props) {
    return (
        <View>
            <Text>{props.titulo}</Text>
            <ScrollView
                horizontal
                style={styles.scrollView}
            >
                {props.children}
            </ScroLLView>
        </View>
    );
}

///////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////




//NO SE USA, SE EJECUTA APENAS DE RENDERIZEN LA PANTALLA, A MENOS QUE SEA EL CONPORTAMIENTO ESPERADO.
onPress={pressConPosicion(i)}

//ASI SE USA CUANDO QUIERO PASAR UN PARAMETRO
onPress={() => {pressConPosicion(i)}}

///////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////
/////////////////////////////////////////////////////////////////////


export default function Paso1Scren (){
    const router = useRouter();

    const navToIndex = () => {
        router.back();
    }.
