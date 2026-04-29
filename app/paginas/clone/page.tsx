export default function Clone() {
  return (
    <main className="min-h-screen bg-white text-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Tutorial Git - Passo a Passo
        </h1>

        {/* BLOCO 1 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            1 - Clonar o repositório
          </h2>

          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git clone {"url do repositorio"} {"nome do projeto"}</code>
          </div>

          <h3 className="font-medium">1.1 - Entrar na pasta do projeto</h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>cd /nome do projeto</code>
          </div>

          <h3 className="font-medium">1.2 - Instalar o projeto</h3>
          <div className="bg-black text-white p-4 rounded-lg">
            <code>npm install</code>
          </div>
        </section>

        {/* BLOCO 2 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            2 - Enviar os dados para o repositório
          </h2>

          <h3 className="font-medium">2.1 - Criar o repositório no GitHub</h3>

          <h3 className="font-medium mt-4">
            2.2 - Iniciar o git no projeto
          </h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git init</code>
          </div>

          <h3 className="font-medium">
            2.3 - Verificar o repositório remoto
          </h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git remote -v</code>
          </div>

          <h3 className="font-medium">
            2.4 - Remover o repositório remoto (se necessário)
          </h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git remote remove origin</code>
          </div>

          <h3 className="font-medium">
            2.5 - Adicionar o repositório particular
          </h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git remote add origin {"url do repositorio"}</code>
          </div>

          <h3 className="font-medium">2.6 - OBS: Forçar a branch main</h3>
          <div className="bg-black text-white p-4 rounded-lg">
            <code>git branch -M main</code>
          </div>
        </section>

        {/* BLOCO 3 */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">
            3 - Enviar os arquivos para o git
          </h2>

          <h3 className="font-medium">3.1 - Empacotar os arquivos</h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git add .</code>
          </div>

          <h3 className="font-medium">
            3.2 - Criar a versão do commit
          </h3>
          <div className="bg-black text-white p-4 rounded-lg mb-4">
            <code>git commit -m {"versao 1"}</code>
          </div>

          <h3 className="font-medium">3.3 - Enviar os arquivos</h3>
          <div className="bg-black text-white p-4 rounded-lg">
            <code>git push -u origin main</code>
          </div>
        </section>

        {/* BOTÃO */}
        <div className="text-center mt-10">
          <button className="bg-blue-900 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition">
            Próximo Passo
          </button>
        </div>
      </div>
    </main>
  );
}