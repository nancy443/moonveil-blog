import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Heart, Moon, Sparkles, Star, ArrowRight } from 'lucide-react'
import womanRitualSeeker from './assets/woman_ritual_seeker.png'
import womanEmotionalHealing from './assets/woman_emotional_healing.png'
import empoweredWoman from './assets/empowered_woman.png'
import './App.css'

function App() {
  const [selectedService, setSelectedService] = useState(null)

  const services = [
    {
      id: 1,
      title: "Love & Relationship Healing",
      description: "Reconnect with your heart's desires and attract meaningful love into your life",
      price: "$199",
      image: womanRitualSeeker,
      features: ["Rose quartz crystal healing", "Love attraction ritual", "Heart chakra alignment", "Personal guidance session"]
    },
    {
      id: 2,
      title: "Emotional Release & Inner Peace",
      description: "Release past trauma and find deep emotional healing through sacred rituals",
      price: "$299",
      image: womanEmotionalHealing,
      features: ["Trauma release ceremony", "Chakra cleansing ritual", "Meditation guidance", "Ongoing support"]
    },
    {
      id: 3,
      title: "Self-Empowerment & Confidence",
      description: "Awaken your inner goddess and step into your full power and potential",
      price: "$249",
      image: empoweredWoman,
      features: ["Goddess awakening ritual", "Confidence building ceremony", "Personal power activation", "Life transformation guidance"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative z-10 container mx-auto px-6 py-20 text-center">
          <div className="flex justify-center mb-6">
            <Moon className="w-16 h-16 text-pink-300 animate-pulse" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 font-serif">
            Moonveil Sanctuary
          </h1>
          <p className="text-xl md:text-2xl text-pink-200 mb-8 max-w-3xl mx-auto leading-relaxed">
            Sacred healing rituals and spiritual guidance for the modern woman. 
            Transform your pain into power, your wounds into wisdom.
          </p>
          <div className="flex justify-center space-x-2 mb-8">
            <Sparkles className="w-6 h-6 text-yellow-300 animate-bounce" />
            <Star className="w-6 h-6 text-pink-300 animate-pulse" />
            <Sparkles className="w-6 h-6 text-purple-300 animate-bounce" />
          </div>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-8 py-4 text-lg rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Begin Your Journey <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Services Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-serif">
              Sacred Services
            </h2>
            <p className="text-xl text-pink-200 max-w-2xl mx-auto">
              Choose your path to healing and transformation. Each service is carefully crafted 
              to honor your unique journey and spiritual needs.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service) => (
              <div 
                key={service.id}
                className="bg-white/10 backdrop-blur-lg rounded-3xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300 border border-pink-300/20"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  <div className="absolute top-4 right-4 bg-pink-500 text-white px-4 py-2 rounded-full font-bold">
                    {service.price}
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-white mb-4 font-serif">
                    {service.title}
                  </h3>
                  <p className="text-pink-200 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="space-y-2 mb-8">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-pink-100">
                        <Heart className="w-4 h-4 text-pink-400 mr-3 flex-shrink-0" />
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button 
                    className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white py-3 rounded-full shadow-lg transform hover:scale-105 transition-all duration-300"
                    onClick={() => setSelectedService(service.id)}
                  >
                    Choose This Path
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 px-6 bg-black/20">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 font-serif">
              Your Sacred Space
            </h2>
            <p className="text-xl text-pink-200 mb-12 leading-relaxed">
              In a world that often dismisses the feminine divine, we create a sanctuary where your 
              spiritual journey is honored, your emotions are validated, and your transformation is sacred. 
              Every ritual is performed with the utmost care, confidentiality, and respect for your unique path.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-pink-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Moon className="w-8 h-8 text-pink-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Lunar Aligned</h3>
                <p className="text-pink-200">All rituals performed during optimal moon phases for maximum healing energy</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-purple-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Heart-Centered</h3>
                <p className="text-pink-200">Every service designed with deep compassion and understanding of women's experiences</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-yellow-300" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Transformative</h3>
                <p className="text-pink-200">Witness profound shifts in your energy, mindset, and life circumstances</p>
              </div>
            </div>
            
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white px-12 py-4 text-lg rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              Start Your Healing Journey
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-black/40">
        <div className="container mx-auto text-center">
          <div className="flex justify-center mb-6">
            <Moon className="w-12 h-12 text-pink-300" />
          </div>
          <p className="text-pink-200 mb-4">
            © 2024 Moonveil Sanctuary. All sacred services performed with love and intention.
          </p>
          <p className="text-pink-300 text-sm">
            Confidential • Secure • Transformative
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

