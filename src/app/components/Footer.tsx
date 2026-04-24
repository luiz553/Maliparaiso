import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import logoImage from '../../imports/Logo_maliparaiso.png';

export function Footer() {
  return (
    <footer id="contato" className="bg-neutral-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <img src={logoImage} alt="Mali Paraíso" className="h-12 w-auto mb-6 brightness-0 invert" />
            <p className="text-neutral-400 mb-6">
              Elegância e sofisticação em cada detalhe. Descubra produtos exclusivos que refletem seu estilo.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.instagram.com/maliparaisoo/"
                className="bg-white/10 p-3 rounded-full hover:bg-[#E31E24] transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              {/* <a
                href="#"
                className="bg-white/10 p-3 rounded-full hover:bg-[#E31E24] transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a> */}
            </div>
          </div>

          <div>
            <h3 className="text-xl mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <button
                  onClick={() => {
                    const productsSection = document.getElementById('produtos');
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: 'smooth' });
                      setTimeout(() => {
                        const categoryButton = document.querySelector('[data-category="joias"]') as HTMLButtonElement;
                        if (categoryButton) categoryButton.click();
                      }, 500);
                    }
                  }}
                  className="text-neutral-400 hover:text-[#E31E24] transition-colors text-left"
                >
                  Joias
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const productsSection = document.getElementById('produtos');
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: 'smooth' });
                      setTimeout(() => {
                        const categoryButton = document.querySelector('[data-category="bolsas"]') as HTMLButtonElement;
                        if (categoryButton) categoryButton.click();
                      }, 500);
                    }
                  }}
                  className="text-neutral-400 hover:text-[#E31E24] transition-colors text-left"
                >
                  Bolsas
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    const productsSection = document.getElementById('produtos');
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: 'smooth' });
                      setTimeout(() => {
                        const categoryButton = document.querySelector('[data-category="oculos"]') as HTMLButtonElement;
                        if (categoryButton) categoryButton.click();
                      }, 500);
                    }
                  }}
                  className="text-neutral-400 hover:text-[#E31E24] transition-colors text-left"
                >
                  Óculos
                </button>
              </li>
              <li>
                <a href="#sobre" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Sobre Nós
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl mb-6">Atendimento</h3>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Trocas e Devoluções
                </a>
              </li>
              <li>
                <a href="#" className="text-neutral-400 hover:text-[#E31E24] transition-colors">
                  Perguntas Frequentes
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#E31E24] mt-1 flex-shrink-0" />
                <span className="text-neutral-400">
                  Rua Bom Jesus, Galeria N03<br />
                  Centro, Campo Alegre - AL
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#E31E24] flex-shrink-0" />
                <span className="text-neutral-400">(82) 9 9628-0560</span>
              </li>
              {/* <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#E31E24] flex-shrink-0" />
                <span className="text-neutral-400">contato@maliparaiso.com.br</span>
              </li> */}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-neutral-400">
            © 2026 Mali Paraíso. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
