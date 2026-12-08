class MeuErro extends Error{
    constructor(message: string){
        super(message);
    }
}

try{
    if(10>11){
        throw new MeuErro("Eu quis dizer, vc não quiz... ");
    }
    if(10 ==='10'){
        throw new Error("Tipos diferentes.")
    }

}catch(e: unknown){ 
    if (e instanceof MeuErro){ //específica

    }
    if(e instanceof Error){//genérica
    
    }

}finally{ // O que deve ser executado independente de qualquer coisa
    console.log("Aconteça o que acontecer isso vai aparecer no terminal.")
}