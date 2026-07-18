export const WHATSAPP_NUMBER = '5492284555555'
export const PHONE_NUMBER = '+54 2284 555555'
export const PHONE_LINK = 'tel:+542284555555'
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hola! Quiero hacer un pedido con La Moto Olavarría.')}`

export const NAV_LINKS = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#nosotros', label: 'Quiénes somos' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#locales', label: 'Locales' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#contacto', label: 'Contacto' },
]

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: 'instagram',
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: 'facebook',
  },
]

export const SERVICES = [
  {
    title: 'Mandados express',
    description: 'Retiramos y entregamos en toda Olavarría con tiempos récord. Documentos, paquetes y compras urgentes.',
    icon: '⚡',
    price: 'Desde $3.500',
  },
  {
    title: 'Entregas para locales',
    description: 'Solución logística para comercios aliados. Integración simple y seguimiento en tiempo real.',
    icon: '🏪',
    price: 'Tarifa por zona',
  },
  {
    title: 'Servicio corporativo',
    description: 'Planes a medida para empresas con entregas recurrentes, facturación y prioridad en despacho.',
    icon: '🏢',
    price: 'Consultar plan',
  },
  {
    title: 'Tarifas claras',
    description: 'Sin sorpresas. Cotizamos antes de salir y respetamos el precio acordado en cada viaje.',
    icon: '💎',
    price: 'Transparentes',
  },
]

export const PARTNERS = [
  { name: 'Café Central', initials: 'CC' },
  { name: 'Farmacia Olavarría', initials: 'FO' },
  { name: 'Panadería El Horno', initials: 'EH' },
  { name: 'Tech Store', initials: 'TS' },
  { name: 'Verdulería Fresh', initials: 'VF' },
  { name: 'Pizza Express', initials: 'PE' },
]

export const STEPS = [
  {
    step: 1,
    title: 'Pedí por WhatsApp',
    description: 'Escribinos con origen, destino y detalle del envío. Respondemos al instante.',
  },
  {
    step: 2,
    title: 'Moto asignada en segundos',
    description: 'Asignamos al repartidor más cercano y te confirmamos el tiempo estimado.',
  },
  {
    step: 3,
    title: 'Entrega rápida y segura',
    description: 'Seguimiento en vivo hasta que tu pedido llegue en perfectas condiciones.',
  },
]
