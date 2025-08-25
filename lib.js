//Chave usada para salvar arquivos no LocalStorage
const memoriaInterna = "registroDe::Jogos"

//Função para chamar os dados salvos no localStorage se existirem, caso não retornar um array vazio
const carregarJogos = () => {                           
const dados = localStorage.getItem(memoriaInterna)
return dados ? JSON.parse(dados) : []
 }

 //Função para transformar o array ogos em uma string e dessa forma permitir o seu armazenamento no localStorage
const salvarJogos = jogos => localStorage.setItem(memoriaInterna,JSON.stringify(jogos))

//Função para remover todos os jogos salvos dentro do localStorage
const apagarJogos = () => {
localStorage.removeItem(memoriaInterna)
console.log("Registro de jogos apagado")
}

//Função para resetar todos os jogos começando sempre pelos dados iniciais 
const resetarJogos = () => {
    
const jogos =     [
{id: 1, nome: "The Witcher 3: Wild Hunt", empresa: "CD Projekt Red", categoria: "RPG de Ação", Ano: 2015, Preço: 129.99, nota: 93, plataforma: "PC"},
{id: 2, nome: "Red Dead Redemption 2", empresa: "Rockstar Games", categoria: "Ação-Aventura", Ano: 2018, Preço: 299.90, nota: 97, plataforma: "PS4"},
{id: 3, nome: "The Legend of Zelda: Breath of the Wild", empresa: "Nintendo", categoria: "Ação-Aventura", Ano: 2017, Preço: 299.00, nota: 97, plataforma: "Nintendo Switch"},
{id: 4, nome: "Elden Ring", empresa: "FromSoftware", categoria: "RPG de Ação", Ano: 2022, Preço: 249.90, nota: 96, plataforma: "PC"},
{id: 5, nome: "God of War Ragnarök", empresa: "Santa Monica Studio", categoria: "Ação-Aventura", Ano: 2022, Preço: 349.90, nota: 94, plataforma: "PS5"},
{id: 6, nome: "Baldur's Gate 3", empresa: "Larian Studios", categoria: "RPG", Ano: 2023, Preço: 199.99, nota: 96, plataforma: "PC"},
{id: 7, nome: "Hades", empresa: "Supergiant Games", categoria: "Roguelike", Ano: 2020, Preço: 73.99, nota: 93, plataforma: "PC"},
{id: 8, nome: "Celeste", empresa: "Maddy Makes Games", categoria: "Plataforma", Ano: 2018, Preço: 36.99, nota: 94, plataforma: "PC"},
{id: 9, nome: "Stardew Valley", empresa: "ConcernedApe", categoria: "Simulação", Ano: 2016, Preço: 24.99, nota: 89, plataforma: "PC"},
{id: 10, nome: "Bloodborne", empresa: "FromSoftware", categoria: "RPG de Ação", Ano: 2015, Preço: 99.50, nota: 92, plataforma: "PS4"},
{id: 11, nome: "Persona 5 Royal", empresa: "Atlus", categoria: "JRPG", Ano: 2019, Preço: 299.90, nota: 95, plataforma: "PS4"},
{id: 12, nome: "Super Mario Odyssey", empresa: "Nintendo", categoria: "Plataforma", Ano: 2017, Preço: 299.00, nota: 97, plataforma: "Nintendo Switch"},
{id: 13, nome: "Hollow Knight", empresa: "Team Cherry", categoria: "Metroidvania", Ano: 2017, Preço: 46.99, nota: 90, plataforma: "PC"},
{id: 14, nome: "Sekiro: Shadows Die Twice", empresa: "FromSoftware", categoria: "Ação-Aventura", Ano: 2019, Preço: 274.00, nota: 90, plataforma: "PC"},
{id: 15, nome: "Disco Elysium - The Final Cut", empresa: "ZA/UM", categoria: "RPG", Ano: 2021, Preço: 113.99, nota: 97, plataforma: "PC"},
{id: 16, nome: "It Takes Two", empresa: "Hazelight Studios", categoria: "Plataforma de Ação", Ano: 2021, Preço: 199.00, nota: 89, plataforma: "PC"},
{id: 17, nome: "Marvel's Spider-Man 2", empresa: "Insomniac Games", categoria: "Ação-Aventura", Ano: 2023, Preço: 349.90, nota: 90, plataforma: "PS5"},
{id: 18, nome: "Cyberpunk 2077", empresa: "CD Projekt Red", categoria: "RPG de Ação", Ano: 2020, Preço: 199.90, nota: 86, plataforma: "PC"},
{id: 19, nome: "Ghost of Tsushima", empresa: "Sucker Punch Productions", categoria: "Ação-Aventura", Ano: 2020, Preço: 249.50, nota: 83, plataforma: "PS4"},
{id: 20, nome: "The Last of Us Part I", empresa: "Naughty Dog", categoria: "Ação-Aventura", Ano: 2022, Preço: 249.90, nota: 88, plataforma: "PS5"},
{id: 21, nome: "Ori and the Will of the Wisps", empresa: "Moon Studios", categoria: "Metroidvania", Ano: 2020, Preço: 129.00, nota: 90, plataforma: "Xbox One"},
{id: 22, nome: "Psychonauts 2", empresa: "Double Fine Productions", categoria: "Plataforma", Ano: 2021, Preço: 249.95, nota: 89, plataforma: "PC"},
{id: 23, nome: "Forza Horizon 5", empresa: "Playground Games", categoria: "Corrida", Ano: 2021, Preço: 249.00, nota: 92, plataforma: "Xbox Series X"},
{id: 24, nome: "Metroid Dread", empresa: "MercurySteam", categoria: "Metroidvania", Ano: 2021, Preço: 299.00, nota: 88, plataforma: "Nintendo Switch"},
{id: 25, nome: "Deathloop", empresa: "Arkane Studios", categoria: "Ação em Primeira Pessoa", Ano: 2021, Preço: 299.90, nota: 88, plataforma: "PS5"},
{id: 26, nome: "Returnal", empresa: "Housemarque", categoria: "Roguelike de Tiro", Ano: 2021, Preço: 349.90, nota: 86, plataforma: "PS5"},
{id: 27, nome: "Final Fantasy VII Remake Intergrade", empresa: "Square Enix", categoria: "JRPG de Ação", Ano: 2021, Preço: 349.90, nota: 89, plataforma: "PS5"},
{id: 28, nome: "Resident Evil Village", empresa: "Capcom", categoria: "Survival Horror", Ano: 2021, Preço: 179.90, nota: 84, plataforma: "PC"},
{id: 29, nome: "Sifu", empresa: "Sloclap", categoria: "Beat 'em up", Ano: 2022, Preço: 113.99, nota: 81, plataforma: "PC"},
{id: 30, nome: "Tunic", empresa: "Andrew Shouldice", categoria: "Ação-Aventura", Ano: 2022, Preço: 88.99, nota: 85, plataforma: "PC"},
{id: 31, nome: "Stray", empresa: "BlueTwelve Studio", categoria: "Aventura", Ano: 2022, Preço: 149.50, nota: 83, plataforma: "PS5"},
{id: 32, nome: "Cuphead", empresa: "Studio MDHR", categoria: "Run and Gun", Ano: 2017, Preço: 36.99, nota: 88, plataforma: "PC"},
{id: 33, nome: "Divinity: Original Sin 2 - Definitive Edition", empresa: "Larian Studios", categoria: "RPG", Ano: 2017, Preço: 90.99, nota: 93, plataforma: "PC"},
{id: 34, nome: "Alan Wake 2", empresa: "Remedy Entertainment", categoria: "Survival Horror", Ano: 2023, Preço: 224.99, nota: 89, plataforma: "PC"},
{id: 35, nome: "Dave the Diver", empresa: "MINTROCKET", categoria: "Aventura", Ano: 2023, Preço: 59.99, nota: 90, plataforma: "PC"},
{id: 36, nome: "Outer Wilds", empresa: "Mobius Digital", categoria: "Aventura", Ano: 2019, Preço: 73.99, nota: 85, plataforma: "PC"},
{id: 37, nome: "Deep Rock Galactic", empresa: "Ghost Ship Games", categoria: "FPS", Ano: 2020, Preço: 88.99, nota: 85, plataforma: "PC"},
{id: 38, nome: "Nier: Automata", empresa: "PlatinumGames", categoria: "RPG de Ação", Ano: 2017, Preço: 169.90, nota: 88, plataforma: "PC"},
{id: 39, nome: "The Great Ace Attorney Chronicles", empresa: "Capcom", categoria: "Visual Novel", Ano: 2021, Preço: 169.90, nota: 87, plataforma: "PC"},
{id: 40, nome: "Monster Hunter: World", empresa: "Capcom", categoria: "RPG de Ação", Ano: 2018, Preço: 129.99, nota: 90, plataforma: "PC"},
{id: 41, nome: "Control Ultimate Edition", empresa: "Remedy Entertainment", categoria: "Ação-Aventura", Ano: 2020, Preço: 184.90, nota: 85, plataforma: "PC"},
{id: 42, nome: "Dead Cells", empresa: "Motion Twin", categoria: "Roguelike", Ano: 2018, Preço: 47.49, nota: 89, plataforma: "PC"},
{id: 43, nome: "Valheim", empresa: "Iron Gate AB", categoria: "Sobrevivência", Ano: 2021, Preço: 37.99, nota: 86, plataforma: "PC"},
{id: 44, nome: "Dragon Quest XI S: Echoes of an Elusive Age - Definitive Edition", empresa: "Square Enix", categoria: "JRPG", Ano: 2018, Preço: 169.90, nota: 91, plataforma: "PC"},
{id: 45, nome: "Into the Breach", empresa: "Subset Games", categoria: "Estratégia por Turnos", Ano: 2018, Preço: 28.99, nota: 90, plataforma: "PC"},
{id: 46, nome: "Subnautica", empresa: "Unknown Worlds Entertainment", categoria: "Sobrevivência", Ano: 2018, Preço: 57.99, nota: 87, plataforma: "PC"},
{id: 47, nome: "Sea of Stars", empresa: "Sabotage Studio", categoria: "RPG", Ano: 2023, Preço: 104.90, nota: 87, plataforma: "PC"},
{id: 48, nome: "What Remains of Edith Finch", empresa: "Giant Sparrow", categoria: "Aventura", Ano: 2017, Preço: 59.90, nota: 89, plataforma: "PC"},
{id: 49, nome: "Slay the Spire", empresa: "MegaCrit", categoria: "Roguelike", Ano: 2019, Preço: 73.99, nota: 89, plataforma: "PC"},
{id: 50, nome: "Undertale", empresa: "tobyfox", categoria: "RPG", Ano: 2015, Preço: 19.99, nota: 92, plataforma: "PC"},
]

salvarJogos(jogos) 
console.log("Jogos iniciais salvos")
return jogos

}

//Função para adicionar um jogo
const addJogo = (jogos, novoJogo) => {
    const verificaId = jogos.find(jogo => jogo.id === novoJogo.id)
    if (verificaId) {
        console.log("Esse id já está sendo utilizado, tente outro número por favor")
        return jogos
    }
    return[...jogos,novoJogo]
}

//Função para atualizar um jogo caso encontre o id
const attJogo = (jogos,id,atualizar) => 
    jogos.map(jogo => (jogo.id === id ? {...jogo,...atualizar } : jogo))

//Função para remover um jogo pelo id
const removerJogo = (jogos,id) => 
    jogos.filter(jogo => jogo.id != id)

//Função para listar um jogo de forma resumida
const listagemMin = jogos => 
    jogos.map(jogo => ``)

//Função para filtrar jogos por empresa
const filtroAno = (jogos,ano) =>
    jogos.filter(jogo => jogo.ano === ano)

//Função para filtrar jogos por categoria
const filtroCategoria = (jogos, categoria) =>
    jogos.filter(jogo => jogo.categoria === categoria)

//Função para contar quantos jogos tem por categoria
const contarJogos = (jogos) =>
  jogos.reduce((acc, jogo) => {
    acc[jogo.categoria] = (acc[jogo.categoria] || 0) + 1
    return acc
  }, {})

//Exportar tudo como um único objeto
export const Registro = {
    carregarJogos,
    salvarJogos,
    apagarJogos,
    resetarJogos,
    addJogo,
    attJogo,
    removerJogo,
    listagemMin,
    filtroAno,
    filtroCategoria,
    contarJogos
}
