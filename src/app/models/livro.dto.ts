export interface LivroCadastroRequest{
    titulo: string;
    autorId: number | null;
    categoriaId: number | null;
    anoPublicado: number | null;
    isbn: string;
    quantidade: number | null;
    descricao: string;
    resumo: string; 
}