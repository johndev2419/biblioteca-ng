export interface AutorResponse {
    id: number;
    nome: string;
    nacionalidade: string;
    datanascimento: string;
}


export interface AutorCadastroRequest {
    nome: string;
    nacionalidade: string;
    datanascimento: string;
}