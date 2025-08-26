import React, { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

const FormularioPage = () => {
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [formData, setFormData] = useState({
    nomeEmpresa: '',
    areaAtuacao: '',
    cores: '',
    email: '',
    numeroContato: '',
    redesSociais: '',
    endereco: '',
    beneficios: '',
    siteReferencia: '',
    dominio: '',
    textosEspecificos: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Preparar dados para envio por email
    const emailBody = `
Novo formulário de criação de site recebido:

Nome da Empresa: ${formData.nomeEmpresa}
Área de Atuação: ${formData.areaAtuacao}
Cores Desejadas: ${formData.cores}
Email para o Site: ${formData.email}
Número de Contato: ${formData.numeroContato}
Redes Sociais: ${formData.redesSociais}
Endereço da Empresa: ${formData.endereco}
Benefícios do Produto/Serviço: ${formData.beneficios}
Site de Referência: ${formData.siteReferencia}
Domínio Existente: ${formData.dominio}
Textos Específicos: ${formData.textosEspecificos}

Data: ${new Date().toLocaleString('pt-BR')}
    `.trim();

    // Criar link mailto
    const mailtoLink = `mailto:arktrusmotion@gmail.com?subject=Novo Formulário de Criação de Site - ${formData.nomeEmpresa}&body=${encodeURIComponent(emailBody)}`;
    
    // Abrir cliente de email
    window.location.href = mailtoLink;
    
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section className="py-12 md:py-20 relative min-h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-green-500/30 rounded-3xl p-8 md:p-12">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-4">
                Formulário enviado com sucesso!
              </h3>
              <p className="text-gray-300 mb-8 text-lg">
                Recebemos suas informações e em breve entraremos em contato para dar início ao seu projeto.
              </p>
              
              <a
                href="https://wa.me/5519996058093?text=Olá%20Arktrus!%20Acabei%20de%20enviar%20o%20formulário%20de%20criação%20de%20site."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Continuar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-20 relative min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 pt-20">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-purple-300 bg-clip-text text-transparent mb-6 leading-tight pb-2">
            Formulário de Criação de Site
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Preencha as informações abaixo para criarmos seu site personalizado
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSubmit} className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-purple-500/20 rounded-3xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="nomeEmpresa" className="block text-white font-medium mb-2">
                  Nome da sua empresa *
                </label>
                <input
                  type="text"
                  id="nomeEmpresa"
                  name="nomeEmpresa"
                  required
                  value={formData.nomeEmpresa}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                  placeholder="Nome da empresa"
                />
              </div>
              
              <div>
                <label htmlFor="areaAtuacao" className="block text-white font-medium mb-2">
                  Área de atuação *
                </label>
                <input
                  type="text"
                  id="areaAtuacao"
                  name="areaAtuacao"
                  required
                  value={formData.areaAtuacao}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                  placeholder="Ex: Consultoria, E-commerce, Saúde"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="cores" className="block text-white font-medium mb-2">
                Quais cores gostaria que usássemos em seu site? *
              </label>
              <input
                type="text"
                id="cores"
                name="cores"
                required
                value={formData.cores}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="Ex: Azul e branco, Verde e dourado, Cores da marca"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="email" className="block text-white font-medium mb-2">
                  Qual seu email para inserirmos no site? *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                  placeholder="contato@empresa.com"
                />
              </div>
              
              <div>
                <label htmlFor="numeroContato" className="block text-white font-medium mb-2">
                  Qual seu número de contato que irá no site? *
                </label>
                <input
                  type="tel"
                  id="numeroContato"
                  name="numeroContato"
                  required
                  value={formData.numeroContato}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                  placeholder="(11) 99999-9999"
                />
              </div>
            </div>

            <div className="mb-6">
              <label htmlFor="redesSociais" className="block text-white font-medium mb-2">
                Escreva abaixo o seu Instagram e Facebook (caso tenha)
              </label>
              <input
                type="text"
                id="redesSociais"
                name="redesSociais"
                value={formData.redesSociais}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="@instagram, facebook.com/pagina"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="endereco" className="block text-white font-medium mb-2">
                Informe o endereço de sua empresa
              </label>
              <input
                type="text"
                id="endereco"
                name="endereco"
                value={formData.endereco}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="Rua, número, bairro, cidade - estado"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="beneficios" className="block text-white font-medium mb-2">
                Quais os benefícios que o cliente obtém ao comprar seu produto ou serviço? *
              </label>
              <textarea
                id="beneficios"
                name="beneficios"
                required
                rows={4}
                value={formData.beneficios}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors resize-none"
                placeholder="Descreva os principais benefícios e diferenciais do seu produto/serviço"
              ></textarea>
            </div>

            <div className="mb-6">
              <label htmlFor="siteReferencia" className="block text-white font-medium mb-2">
                Você tem algum site de referência de como gostaria que nos inspirássemos para fazer o seu? Nos envie o link aqui
              </label>
              <input
                type="url"
                id="siteReferencia"
                name="siteReferencia"
                value={formData.siteReferencia}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="https://exemplo.com"
              />
            </div>

            <div className="mb-6">
              <label htmlFor="dominio" className="block text-white font-medium mb-2">
                Você já tem domínio? Se sim, escreva abaixo o site em que você comprou
              </label>
              <input
                type="text"
                id="dominio"
                name="dominio"
                value={formData.dominio}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors"
                placeholder="Ex: GoDaddy, Registro.br, HostGator"
              />
            </div>

            <div className="mb-8">
              <label htmlFor="textosEspecificos" className="block text-white font-medium mb-2">
                Caso você queira colocar textos específicos no site, pode nos escrever aqui abaixo
              </label>
              <textarea
                id="textosEspecificos"
                name="textosEspecificos"
                rows={8}
                value={formData.textosEspecificos}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-gray-800/50 border border-purple-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-purple-400 transition-colors resize-none"
                placeholder="Cole aqui os textos que gostaria que fossem incluídos no site (títulos, descrições, copy, etc.)"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold py-4 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-3"
            >
              <Send className="w-5 h-5" />
              Enviar formulário
            </button>
            
            <p className="text-center text-gray-400 text-sm mt-4">
              * Campos obrigatórios
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default FormularioPage;