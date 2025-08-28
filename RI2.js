function telefone (DDD,Numero){
    this.DDD = DDD
    this.Numero = Numero
    function setNome (Nome){
        this.Nome = Nome
    }
    function setddd (ddd){
        this.ddd = ddd
    }
    function getNome(){
        return Nome
    }
    function getddd(){
        return ddd
    }
}
 
function endereco(Sigla,Stado,Rua,Num_casa){
    this.Sigla = Sigla
    this.Stado = Stado
    this.Rua = Rua
    this.Num_casa = Num_casa
    function setSigla (Sigla){
        this.Sigla = Sigla
    }
    function setStado (Stado){
        this.Stado = Stado
    }
    function setRua (Rua){
        this.Rua = Rua
    }
    function setNum_casa (Num_casa){
        this.Num_casa = Num_casa
    }
    function getSigla(){
        return Sigla
    }
    function getStado(){
        return Stado
    }
    function getRua(){
        return Rua
    }
    function getNum_casa(){
        return Num_casa
    }
}
 
function Cliente(Nome,telefone,Email,endereco){
    this.Nome = Nome
    this.telefone = telefone
    this.Email = Email
    this.endereco = endereco
    function setNome (Nome){
        this.Nome = Nome
    }
    function settelefone (telefone){
        this.telefone = telefone
    }
    function setEmail (Email){
        this.Email = Email
    }
    function setendereco (endereco){
        this.endereco = endereco
    }
    function getNome(){
        return Nome
    }
    function gettelefone(){
        return telefone
    }
    function getEmail(){
        return Email
    }
    function getendereco(){
        return endereco
    }
    this.info = `----------------
    informacao criente:
    ${Nome}
    -------------------
    -------------------
    telefone:
    DDD: ${telefone.DDD}
    Numero; ${telefone.Numero}
    -------------------
    Endereco:
    Rua:${endereco.Rua}
    Numero: ${endereco.Num_casa}
    Cidade: ${endereco.Stado}
    Estado: ${endereco.Sigla}
    -------------------`
}
var enderecoo = new endereco("SP", "São Paulo", "Rua das Flores", "123");
var telefonee = new telefone("21", "987654321");
var enderec = new endereco("AC","Rio Branco","Rua Astroloptecos","435")
var telefon = new telefone("11","40028922")
var Clientes = [
new Cliente("Gabriel Rosa",telefon,"oooo.gmail.com",enderec),
new Cliente("Ana Silva", telefon, "ana.silva@email.com", enderec)
]

teste = []
for(let x of Clientes){
    teste.push(x.Nome)
    console.log(x.info)
}

for(x in teste.sort()){
    console.log(teste[x])
}

