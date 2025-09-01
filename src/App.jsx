import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, MapPin, Code, Database, Smartphone, GitBranch, ExternalLink, Download, Menu, X, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const skills = {
    frontend: [
      { name: 'HTML5', level: 80 },
      { name: 'CSS3', level: 60 },
      { name: 'JavaScript', level: 60 },
      { name: 'Vite-React', level: 60 },
      { name: 'TailwindCSS', level: 50 }
    ],
    backend: [
      { name: 'Node.js', level: 60 },
      { name: 'Express', level: 60 },
      { name: 'PHP', level: 30 },
      { name: 'Python', level: 50 }
    ],
    mobile: [
      { name: 'Dart/Flutter', level: 40 }
    ],
    tools: [
      { name: 'Git/GitHub', level: 70 }
    ]
  };

  const SkillBar = ({ name, level }) => (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-300">{name}</span>
        <span className="text-sm text-purple-400">{level}%</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2">
        <div 
          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        ></div>
      </div>
    </div>
  );

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-gray-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              N'GBABOU
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['accueil', 'apropos', 'competences', 'projets', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize hover:text-purple-400 transition-colors ${
                    activeSection === item ? 'text-purple-400' : ''
                  }`}
                >
                  {item === 'apropos' ? 'À propos' : item === 'competences' ? 'Compétences' : item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 py-4 bg-gray-800/95 rounded-lg">
              {['accueil', 'apropos', 'competences', 'projets', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 capitalize hover:text-purple-400 transition-colors"
                >
                  {item === 'apropos' ? 'À propos' : item === 'competences' ? 'Compétences' : item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="accueil" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-pink-600/20"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1 mb-6">
              <div className="w-full h-full rounded-full bg-gray-900 flex items-center justify-center">
                <span className="text-4xl font-bold">NB</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              N'GBABOU Bawiloussim
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              Développeur Web Full-Stack
            </p>
            <div className="flex items-center justify-center space-x-4 text-gray-400 mb-8">
              <MapPin size={20} />
              <span>Accra (Ghana) | Lomé (Togo)</span>
            </div>
          </div>
          
          <div className="flex justify-center space-x-6 mb-12">
            <a href="mailto:bawiloussimngbabou1@gmail.com" className="p-3 bg-purple-600/20 hover:bg-purple-600/40 rounded-full transition-colors">
              <Mail size={24} />
            </a>
            <a href="https://github.com/Bawiloussim/" target="_blank" rel="noopener noreferrer" className="p-3 bg-purple-600/20 hover:bg-purple-600/40 rounded-full transition-colors">
              <Github size={24} />
            </a>
            <a href="https://www.linkedin.com/in/n-gbabou-bawiloussim-2424a627a/" target="_blank" rel="noopener noreferrer" className="p-3 bg-purple-600/20 hover:bg-purple-600/40 rounded-full transition-colors">
              <Linkedin size={24} />
            </a>
          </div>

          <button 
            onClick={() => scrollToSection('apropos')}
            className="animate-bounce"
          >
            <ChevronDown size={32} className="text-purple-400" />
          </button>
        </div>
      </section>

      {/* À propos */}
      <section id="apropos" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            À Propos
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-lg text-gray-300 leading-relaxed mb-6">
                  Développeur Web Full-Stack passionné, avec une solide base en mathématiques et une expérience dans l'enseignement. 
                  Actuellement en master de Développement d'Applications, je conçois et déploie des applications web modernes, 
                  performantes et centrées sur l'utilisateur.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Master en Développement d'Applications (en cours) - Lucas University</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Licence en Mathématiques - Université de Kara (Togo) - 2024</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                    <span className="text-gray-300">Formation Full-Stack - Power Project Learning (PLP)</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-700/50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-purple-400">Expérience Professionnelle</h3>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-medium text-gray-200">Professeur de Mathématiques</h4>
                      <p className="text-gray-400 text-sm">Lycée des Étoiles d'Anié (Togo) & Collège Saint Pierre Claver (Accra, Ghana)</p>
                      <p className="text-gray-300 text-sm mt-2">Enseignement niveau secondaire I et II, développement de pédagogies innovantes</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-gray-700/50 p-6 rounded-xl">
                  <h3 className="text-xl font-semibold mb-4 text-purple-400">Langues</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-300">Français</span>
                      <span className="text-purple-400">C1 (Avancé)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-300">Anglais</span>
                      <span className="text-purple-400">B1 (Intermédiaire)</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Compétences */}
      <section id="competences" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Compétences Techniques
          </h2>
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Frontend */}
            <div className="bg-gray-800/50 p-6 rounded-xl hover:bg-gray-800/70 transition-colors">
              <div className="flex items-center mb-6">
                <Code className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Front-end</h3>
              </div>
              {skills.frontend.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>

            {/* Backend */}
            <div className="bg-gray-800/50 p-6 rounded-xl hover:bg-gray-800/70 transition-colors">
              <div className="flex items-center mb-6">
                <Database className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Back-end</h3>
              </div>
              {skills.backend.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>

            {/* Mobile */}
            <div className="bg-gray-800/50 p-6 rounded-xl hover:bg-gray-800/70 transition-colors">
              <div className="flex items-center mb-6">
                <Smartphone className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Mobile</h3>
              </div>
              {skills.mobile.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>

            {/* Outils */}
            <div className="bg-gray-800/50 p-6 rounded-xl hover:bg-gray-800/70 transition-colors">
              <div className="flex items-center mb-6">
                <GitBranch className="text-purple-400 mr-3" size={24} />
                <h3 className="text-xl font-semibold">Outils</h3>
              </div>
              {skills.tools.map((skill, index) => (
                <SkillBar key={index} name={skill.name} level={skill.level} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projets */}
      <section id="projets" className="py-20 bg-gray-800/50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Projets
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-gray-800/70 rounded-xl p-8 hover:bg-gray-800/90 transition-colors group">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
                    Application E-commerce MERN
                  </h3>
                  <p className="text-gray-400 mb-4">Projet personnel</p>
                </div>
                <a 
                  href="https://shop-app-mern-plp.vercel.app/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 bg-purple-600/20 hover:bg-purple-600/40 rounded-lg transition-colors"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                Développement d'un site e-commerce complet utilisant la pile MERN Stack (MongoDB, Express, React, Node.js). 
                Intégration de TailwindCSS pour un design moderne et responsive avec une expérience utilisateur optimisée.
              </p>
              
              <div className="flex flex-wrap gap-2">
                {['React', 'Node.js', 'Express', 'MongoDB', 'TailwindCSS', 'JavaScript'].map((tech, index) => (
                  <span key={index} className="px-3 py-1 bg-purple-600/20 text-purple-300 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Contact
          </h2>
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xl text-gray-300 mb-12">
              Intéressé par une collaboration ? N'hésitez pas à me contacter !
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <a 
                href="mailto:bawiloussimngbabou1@gmail.com" 
                className="bg-gray-800/50 p-6 rounded-xl hover:bg-gray-800/70 transition-colors group"
              >
                <Mail className="text-purple-400 mx-auto mb-4 group-hover:scale-110 transition-transform" size={32} />
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-gray-400">bawiloussimngbabou1@gmail.com</p>
              </a>
              
              <div className="bg-gray-800/50 p-6 rounded-xl">
                <MapPin className="text-purple-400 mx-auto mb-4" size={32} />
                <h3 className="text-xl font-semibold mb-2">Localisation</h3>
                <p className="text-gray-400">Accra (Ghana) | Lomé (Togo)</p>
              </div>
            </div>
            
            <div className="flex justify-center space-x-6">
              <a 
                href="https://github.com/Bawiloussim/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 bg-gray-800/50 hover:bg-purple-600/40 rounded-xl transition-colors group"
              >
                <Github className="group-hover:scale-110 transition-transform" size={28} />
              </a>
              <a 
                href="https://www.linkedin.com/in/n-gbabou-bawiloussim-2424a627a/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 bg-gray-800/50 hover:bg-purple-600/40 rounded-xl transition-colors group"
              >
                <Linkedin className="group-hover:scale-110 transition-transform" size={28} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-center">
        <p className="text-gray-400">
          © 2025 N'GBABOU Bawiloussim. Tous droits réservés.
        </p>
      </footer>
    </div>
  );
};

export default Portfolio;