'use client';

import React from 'react';
import { Mail, User, MapPin, FileText, MessageSquare, Target, Globe, Ruler, Palette, Smile, Laugh, Volume2 } from 'lucide-react';
import { InfoIcon } from './infoIcon';

export default function EmailGeneratorForm() {
  const [formData, setFormData] = React.useState({
    name: '',
    destination: '',
    object: '',
    contexte: '',
    objectif: '',
    language: 'français',
    size: 'automatique',
    style: 'Auto',
    ton: 'Neutre',
    humor: 'Auto',
    emoji: 'Auto',
    content: ''
  });

  const [showContent, setShowContent] = React.useState(false);
  const [isGenerating, setIsGenerating] = React.useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    
    // Simulation de génération d'email par IA
    setTimeout(() => {
      const generatedContent = `Objet: ${formData.object}\n\nBonjour ${formData.destination},\n\nJe me permets de vous contacter concernant ${formData.contexte}.\n\nL'objectif de ce message est de ${formData.objectif}.\n\nDans l'attente de votre retour,\nCordialement,\n${formData.name}`;
      
      setFormData(prev => ({ ...prev, content: generatedContent }));
      setShowContent(true);
      setIsGenerating(false);
    }, 1500);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      destination: '',
      object: '',
      contexte: '',
      objectif: '',
      language: 'français',
      size: 'automatique',
      style: 'Auto',
      ton: 'Neutre',
      humor: 'Auto',
      emoji: 'Auto',
      content: ''
    });
    setShowContent(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-indigo-100 p-3 sm:p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-2xl p-4 sm:p-8">
        <div className="text-center mb-8">
          <Mail className="w-16 h-16 mx-auto text-blue-600 mb-4" />
          <h1 className="text-3xl font-bold text-gray-800">Générateur d&apos;Email IA</h1>
          <p className="text-gray-600 mt-2">Créez des emails professionnels en quelques clics</p>
        </div>

        <div className="space-y-6">
          <div className="row">
          {/* Name */}
          <div className='col-md-6'>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <User className="w-5 h-5 mr-2 text-blue-600" />
              Nom
              <InfoIcon description="Votre nom complet qui apparaîtra comme expéditeur de l'email" />
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Ex: Jean Dupont"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Destination */}
          <div className='col-md-6'>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <MapPin className="w-5 h-5 mr-2 text-blue-600" />
              Destinataire
              <InfoIcon description="Le nom ou l'entreprise du destinataire de votre email" />
            </label>
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="Ex: Marie Martin, Directrice RH chez TechCorp"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>
          </div>


          {/* Object */}
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <FileText className="w-5 h-5 mr-2 text-blue-600" />
              Objet
              <InfoIcon description="Le sujet principal de votre email, ce qui apparaîtra dans la ligne d'objet" />
            </label>
            <input
              type="text"
              name="object"
              value={formData.object}
              onChange={handleChange}
              placeholder="Ex: Demande de rendez-vous pour discuter d'une collaboration"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Contexte */}
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <MessageSquare className="w-5 h-5 mr-2 text-blue-600" />
              Contexte
              <InfoIcon description="Les informations de fond et la situation qui motivent cet email" />
            </label>
            <textarea
              name="contexte"
              value={formData.contexte}
              onChange={handleChange}
              placeholder="Ex: Suite à notre conversation téléphonique du 15 janvier concernant le projet de développement web..."
              rows={4}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
            />
          </div>

          {/* Objectif */}
          <div>
            <label className="flex items-center text-sm font-semibold text-gray-700 mb-2">
              <Target className="w-5 h-5 mr-2 text-blue-600" />
              Objectif
              <InfoIcon description="Ce que vous souhaitez obtenir avec cet email (réponse, action, information)" />
            </label>
            <input
              type="text"
              name="objectif"
              value={formData.objectif}
              onChange={handleChange}
              placeholder="Ex: Obtenir un rendez-vous pour présenter notre proposition"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            />
          </div>

          {/* Selects Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {/* Language */}
            <div>
              <label className="flex items-center text-xs font-semibold text-gray-700 mb-2">
                <Globe className="w-4 h-4 mr-1 text-blue-600" />
                <span className="truncate">Langue</span>
                <InfoIcon description="La langue dans laquelle l'email sera rédigé" />
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="français">Français</option>
                <option value="anglais">Anglais</option>
                <option value="espagnol">Espagnol</option>
              </select>
            </div>

            {/* Size */}
            <div>
              <label className="flex items-center text-xs font-semibold text-gray-700 mb-2">
                <Ruler className="w-4 h-4 mr-1 text-blue-600" />
                <span className="truncate">Taille</span>
                <InfoIcon description="La longueur souhaitée pour votre email" />
              </label>
              <select
                name="size"
                value={formData.size}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="automatique">Auto</option>
                <option value="court">Court</option>
                <option value="moyen">Moyen</option>
                <option value="long">Long</option>
              </select>
            </div>

            {/* Style */}
            <div>
              <label className="flex items-center text-xs font-semibold text-gray-700 mb-2">
                <Palette className="w-4 h-4 mr-1 text-blue-600" />
                <span className="truncate">Style</span>
                <InfoIcon description="Le ton et le niveau de formalité de votre email" />
              </label>
              <select
                name="style"
                value={formData.style}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="Auto">Auto</option>
                <option value="formel">Formel</option>
                <option value="informel">Informel</option>
                <option value="professionnel">Pro</option>
              </select>
            </div>

            {/* Ton */}
            <div>
              <label className="flex items-center text-xs font-semibold text-gray-700 mb-2">
                <Volume2 className="w-4 h-4 mr-1 text-blue-600" />
                <span className="truncate">Ton</span>
                <InfoIcon description="Le ton général de votre message" />
              </label>
              <select
                name="ton"
                value={formData.ton}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="Neutre">Neutre</option>
                <option value="Amical">Amical</option>
                <option value="Agressif">Agressif</option>
              </select>
            </div>

            {/* Humor */}
            <div>
              <label className="flex items-center text-xs font-semibold text-gray-700 mb-2">
                <Smile className="w-4 h-4 mr-1 text-blue-600" />
                <span className="truncate">Humeur</span>
                <InfoIcon description="Le ton émotionnel de votre message" />
              </label>
              <select
                name="humor"
                value={formData.humor}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="Auto">Auto</option>
                <option value="positif">Positif</option>
                <option value="neutre">Neutre</option>
                <option value="sérieux">Sérieux</option>
              </select>
            </div>

            {/* Emoji */}
            <div>
              <label className="flex items-center text-xs font-semibold text-gray-700 mb-2">
                <Laugh className="w-4 h-4 mr-1 text-blue-600" />
                <span className="truncate">Emoji</span>
                <InfoIcon description="Utilisation d'emojis dans le contenu de l'email" />
              </label>
              <select
                name="emoji"
                value={formData.emoji}
                onChange={handleChange}
                className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition bg-white"
              >
                <option value="Auto">Auto</option>
                <option value="oui">Oui</option>
                <option value="non">Non</option>
                <option value="modéré">Modéré</option>
              </select>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleGenerate}
              disabled={isGenerating}
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isGenerating ? 'Génération en cours...' : 'Générer l\'email'}
            </button>
            <button
              onClick={handleReset}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 shadow-lg hover:shadow-xl"
            >
              Réinitialiser
            </button>
          </div>

          {/* Content Display */}
          {showContent && (
            <div className="mt-8 p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border-2 border-green-300">
              <label className="flex items-center text-sm font-semibold text-gray-700 mb-3">
                <Mail className="w-5 h-5 mr-2 text-green-600" />
                Email Généré
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleChange}
                rows={12}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition resize-none bg-white"
              />
              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => navigator.clipboard.writeText(formData.content)}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-200"
                >
                  Copier l&apos;email
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
