import React, { useState } from 'react';

import LoginScreen from './screens/PantallaIniciarSesion';
import RegisterScreen from './screens/PantallaRegistro';
import ForgotPasswordScreen from './screens/PantallaRecuperarContrasena';
import HomeScreen from './screens/PantallaInicio';
import SearchServicesScreen from './screens/PantallaBuscarServicios';
import MyCreditsScreen from './screens/PantallaMisCreditos';
import UserProfileScreen from './screens/PantallaPerfilUsuario';
import InsufficientCreditsScreen from './screens/PantallaCreditosInsuficientes';
import AdminPanelScreen from './screens/PantallaAdminPanel';

const serviciosIniciales = [
  {
    id: 's1',
    titulo: 'Clases de inglés conversacional',
    autor: 'María López',
    categoria: 'Idiomas',
    creditos: 2,
    rating: 4.8,
    resenas: 32,
    modalidad: 'Online',
    duracion: '1 hora',
    ubicacion: 'Remoto',
    imagen: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 's2',
    titulo: 'Asesoría en React Native',
    autor: 'Carlos Ruiz',
    categoria: 'Programación',
    creditos: 3,
    rating: 4.9,
    resenas: 18,
    modalidad: 'Online',
    duracion: '1 hora',
    ubicacion: 'Remoto',
    imagen: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&auto=format&fit=crop&q=80',
  }
];

export default function App() {
  const [pantalla, setPantalla] = useState('login');
  const [usuario, setUsuario] = useState(null);
  const [creditos, setCreditos] = useState(3);
  const [totalObtenidos, setTotalObtenidos] = useState(3);
  const [totalUsados, setTotalUsados] = useState(0);
  const [movimientos, setMovimientos] = useState([]);
  const [favoritos, setFavoritos] = useState([]);
  const [habilidades, setHabilidades] = useState([]);
  const [misServicios, setMisServicios] = useState([]);
  const [servicioPendiente, setServicioPendiente] = useState(null);
  const [servicios] = useState(serviciosIniciales);

  const ir = (destino) => setPantalla(destino);

  const registrarUsuario = (datos) => {
    setUsuario({ nombre: datos.nombre, correo: datos.correo, intereses: datos.intereses });
    setCreditos(3);
    setTotalObtenidos(3);
    setMovimientos([{ id: 'm0', title: 'Bono de bienvenida', date: 'Hoy', credits: '+3', isPositive: true, icon: '🎁', iconBg: '#DCFCE7' }]);
    ir('home');
  };

  const iniciarSesion = (correo) => {
    // Simulamos que si el correo es admin@tempos.com, entra al panel de admin
    if (correo === 'admin@tempos.com') {
      setUsuario({ nombre: 'Administrador', correo });
      ir('adminPanel');
    } else {
      setUsuario((prev) => prev || { nombre: 'Usuario', correo });
      ir('home');
    }
  };

  const solicitarServicio = (servicio) => {
    const costo = Number(servicio.creditos || servicio.credits || 0);

    if (creditos < costo) {
      setServicioPendiente(servicio);
      ir('creditosInsuficientes');
      return;
    }

    setCreditos(creditos - costo);
    setTotalUsados(totalUsados + costo);
    setMovimientos([{ id: `m-${Date.now()}`, title: `Solicitud: ${servicio.titulo || servicio.title}`, date: 'Hoy', credits: `-${costo}`, isPositive: false, icon: '📘', iconBg: '#FEE2E2' }, ...movimientos]);
    setServicioPendiente(null);
    ir('home');
  };

  const alternarFavorito = (id) => {
    if (favoritos.includes(id)) {
      setFavoritos(favoritos.filter((x) => x !== id));
    } else {
      setFavoritos([...favoritos, id]);
    }
  };

  const agregarHabilidad = (habilidad) => {
    setHabilidades([...habilidades, habilidad]);
  };

  const agregarServicio = (servicio) => {
    setMisServicios([...misServicios, servicio]);
  };

  const renderizar = () => {
    switch (pantalla) {
      case 'login':
        return <LoginScreen onNavigateRegister={() => ir('register')} onNavigateForgot={() => ir('forgot')} onLoginSuccess={(correo) => iniciarSesion(correo)} />;

      case 'register':
        return <RegisterScreen onNavigateLogin={() => ir('login')} onRegisterSuccess={registrarUsuario} />;

      case 'forgot':
        return <ForgotPasswordScreen onNavigateBack={() => ir('login')} onNavigateLogin={() => ir('login')} onSubmitEmail={() => ir('login')} />;

      case 'home':
        return (
          <HomeScreen
            user={usuario || {}} credits={creditos} recommendedServices={servicios}
            onNavigateSearch={() => ir('search')} onNavigateCredits={() => ir('credits')} onNavigateProfile={() => ir('profile')}
            onNavigateMyServices={() => ir('profile')} onNavigateHistory={() => ir('credits')} onNavigateFavorites={() => ir('search')}
            onOpenService={(s) => { setServicioPendiente(s); ir('search'); }}
          />
        );

      case 'search':
        return (
          <SearchServicesScreen
            services={servicios} favoriteIds={favoritos} onToggleFavorite={alternarFavorito}
            onNavigateBack={() => ir('home')} onNavigateHome={() => ir('home')} onNavigateCredits={() => ir('credits')}
            onNavigateProfile={() => ir('profile')} onNavigateFavorites={() => ir('search')}
            onRequestService={solicitarServicio}
          />
        );

      case 'credits':
        return (
          <MyCreditsScreen
            balance={creditos} totalEarned={totalObtenidos} totalSpent={totalUsados} movements={movimientos}
            onNavigateHome={() => ir('home')} onNavigateSearch={() => ir('search')} onNavigateProfile={() => ir('profile')}
          />
        );

      case 'profile':
        return (
          <UserProfileScreen
            user={usuario || {}} skills={habilidades} services={misServicios}
            onAddSkill={agregarHabilidad} onAddService={agregarServicio}
            onNavigateBack={() => ir('home')} onNavigateHome={() => ir('home')} onNavigateSearch={() => ir('search')}
            onNavigateCredits={() => ir('credits')} onNavigateEditProfile={() => ir('profile')}
          />
        );

      case 'creditosInsuficientes':
        return (
          <InsufficientCreditsScreen
            requiredCredits={Number(servicioPendiente?.creditos || 0)} currentCredits={creditos}
            onNavigateBack={() => ir('search')} onNavigateCredits={() => ir('credits')}
          />
        );

      case 'adminPanel':
        return (
          <AdminPanelScreen
            onNavigateBack={() => ir('home')}
            onNavigateUsuarios={() => ir('adminUsuarios')}
            onNavigateAdmins={() => ir('adminAdmins')}
            onNavigateCategorias={() => ir('adminCategorias')}
            onNavigateServicios={() => ir('adminServicios')}
          />
        );

      default:
        return null;
    }
  };

  return renderizar();
}