// 1. A INTERFACE (O Contrato)


interface JatoParaOMeuPenis {
    jato(): void;
}


// 2. A CLASSE PAI (que estava no arquivo common.ts)


class Jato implements JatoParaOMeuPenis {
    public jato(): void {
        console.log("Atirando líquido... 💦");
    }
}


// 3. A CLASSE PRINCIPAL (Usando Composição)
class Penis {
   
    private _jato: JatoParaOMeuPenis;


   
    constructor(algumaCoisaQueTenhaJato: JatoParaOMeuPenis) {
        this._jato = algumaCoisaQueTenhaJato;
    }


    public endurecer(): void {
        console.log("Ficou duro!");
    }


    public amolecer(): void {
        console.log("Ficou mole!");
    }


    public ficarPequenoNoFrio(): void {
        console.log("Encolheu no frio!");
    }


    public executarJato(): void {
       
        this._jato.jato();
    }
}


// 4. A CLASSE FILHA (Usando Herança)


class Mangueira extends Jato {}


// ==========================================
// TESTANDO NA PRÁTICA
// ==========================================


// Criamos as instâncias (Objetos)
const myPenis = new Penis(new Jato());
const myMangueira = new Mangueira();


// Chamando os métodos (AGORA COM OS PARÊNTESES!)
myPenis.executarJato(); // Imprime: Atirando líquido...
myMangueira.jato();     // Imprime: Atirando líquido...
myPenis.endurecer();    // Imprime: Ficou duro!