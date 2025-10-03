export interface categoriaResponse{
    id: number;
    nome: string;
}
/* 
Request: é a comunicação com o back-end 

Request (classe): é uma representação do que será enviado para o back-end 
response => é o retorno do back end (dados consultados de uma tabela)
*/

export interface categoriaCadastroRequest {
    nome: string;
}