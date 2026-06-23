import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';

const AdminLogin = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin'); 
    } else {
      alert('Mot de passe incorrect ! Essayez "admin123"');
    }
  };
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 px-4">
      <div className="max-w-md w-full bg-black/50 backdrop-blur-md p-8 rounded-2xl border border-orange-500/20 shadow-2xl">
        <div className="text-center mb-8">
          <Shield className="h-16 w-16 text-orange-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-white">Espace Admin</h2>
          <p className="text-gray-400 mt-2">Accès réservé au personnel POWERFIT</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all"
              placeholder="Entrez le mot de passe"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 px-4 rounded-lg transition-all shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-0.5"
          >
            Se connecter
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Mot de passe de test : <span className="text-orange-400 font-mono">admin123</span>
          </p>
        </div>
        
        <div className="mt-4 text-center">
          <a href="/" className="text-sm text-gray-400 hover:text-white transition-colors">
            ← Retour au site
          </a>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;