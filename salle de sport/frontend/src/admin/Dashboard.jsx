import { 
  Users, 
  Dumbbell, 
  DollarSign, 
  TrendingUp, 
  Activity, 
  Calendar 
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Membres Actifs", value: "2,340", change: "+12%", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Revenus Mensuels", value: "12,500 €", change: "+8.2%", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
    { title: "Nouveaux Inscriptions", value: "+45", change: "+24%", icon: TrendingUp, color: "text-orange-600", bg: "bg-orange-100" },
    { title: "Programmes Vendus", value: "128", change: "+5%", icon: Dumbbell, color: "text-purple-600", bg: "bg-purple-100" },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* En-tête */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Tableau de Bord</h1>
          <p className="text-gray-500 mt-1">Bienvenue sur votre espace administrateur PowerFit.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-medium text-gray-600">
            {new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>

      {/* Cartes de statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <h3 className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</h3>
              </div>
              <div className={`p-3 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm">
              <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              <span className="text-green-600 font-medium">{stat.change}</span>
              <span className="text-gray-400 ml-2">vs mois dernier</span>
            </div>
          </div>
        ))}
      </div>

      {/* Section Activité Récente & Statut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Activité Récente */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Activité Récente</h3>
          <div className="space-y-4">
            {[
              { user: "Jean Dupont", action: "a acheté le programme 'Perte de Poids'", time: "Il y a 2h" },
              { user: "Marie Curie", action: "s'est inscrite en tant que coach", time: "Il y a 4h" },
              { user: "Paul Martin", action: "a complété le défi '30 jours'", time: "Hier" },
              { user: "Sophie Martin", action: "a mis à jour son profil", time: "Hier" },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-4 border-b border-gray-50 last:border-0 pb-4 last:pb-0">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold">
                  {activity.user.charAt(0)}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">
                    <span className="font-semibold">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Statut du Système */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">État du Système</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Serveur</span>
                <span className="text-green-600 font-medium">En ligne</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Base de données</span>
                <span className="text-green-600 font-medium">Saine</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '98%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Utilisation CPU</span>
                <span className="text-orange-600 font-medium">45%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            
            <div className="pt-4 border-t border-gray-100">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Activity className="w-4 h-4" />
                <span>Dernière mise à jour: 5 min</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}