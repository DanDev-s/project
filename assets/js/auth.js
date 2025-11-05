// Sistema de gerenciamento de usuários
class UserManager {
    constructor() {
        this.users = this.carregarUsuarios();
    }
    
    carregarUsuarios() {
        const usuariosSalvos = localStorage.getItem('usuarios');
        return usuariosSalvos ? JSON.parse(usuariosSalvos) : [];
    }
    
    salvarUsuarios() {
        localStorage.setItem('usuarios', JSON.stringify(this.users));
    }
    
    emailExiste(email) {
        return this.users.some(user => user.email === email);
    }

    // ✅ MÉTODO PARA EXCLUIR UM USUÁRIO
    excluirUsuario(id) {
        const index = this.users.findIndex(usuario => usuario.id === id);
        if (index !== -1) {
            this.users.splice(index, 1); // ✅ CORRIGIDO: this.users
            this.salvarUsuarios();
            return { sucesso: true, mensagem: 'Usuário removido com sucesso' };
        }
        return { sucesso: false, erro: 'Usuário não encontrado' };
    }

    // ✅ MÉTODO PARA LIMPAR TODOS
    limparTodosUsuarios() {
        this.users = []; // ✅ CORRIGIDO: this.users
        this.salvarUsuarios();
        return { sucesso: true, mensagem: 'Todos os usuários foram removidos' };
    }

    atualizarDados() {
        this.users = this.carregarUsuarios();
        console.log('Dados atualizados! usuarios:', this.users.length);
    }
    
    cadastrarUsuario(nome, email, senha) {
        if (this.emailExiste(email)) {
            return { sucesso: false, erro: 'Email já cadastrado' };
        }
        
        const novoUsuario = {
            id: Date.now(),
            nome: nome,
            email: email,
            senha: senha,
            dataCadastro: new Date().toISOString()
        };
        
        this.users.push(novoUsuario);
        this.salvarUsuarios();
        return { sucesso: true };
    }
}

// Instância global do gerenciador
const userManager = new UserManager();