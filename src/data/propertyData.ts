import { KeyFeature, GalleryImage, PropertyVideo } from '../types';

import facadeImg from '../assets/images/villa_facade_1786437596870.jpg';
import poolImg from '../assets/images/villa_pool_1786437608963.jpg';
import livingImg from '../assets/images/villa_living_1786437620715.jpg';
import courtyardImg from '../assets/images/villa_courtyard_1786437632446.jpg';

export const PROPERTY_DETAILS = {
  title: "Villa Villares Altos",
  subtitle: "Residencia Señorial de Alta Alcurnia",
  price: "Precio a consultar",
  location: "Villares Altos, Tomares (Sevilla, España)",
  agencyName: "Comprarcasa Suhogar Sevilla",
  agentName: "Asesora Magdalena",
  agencyPhone: "635 475 213",
  agencyPhoneRaw: "34635475213",
  whatsappUrl: "https://wa.me/34635475213",
  agencyEmail: "suhogar@comprarcasasevilla.es",
  agencyAddress: "Calle Chile 104, Bormujos, Sevilla",
  heroTagline: "Una obra maestra de la arquitectura clásica andaluza en la cornisa más codiciada de Aljarafe.",
  descriptionParagraph1: "Enclavada en la prestigiosa y tranquila urbanización de Villares Altos en Tomares, esta monumental villa señorial representa la quintaesencia del lujo discreto y la atemporalidad andaluza. Sus elevados techos con vigas artesanales, patios de mármol con arquerías de inspiración hispalense y serenos jardines maduros ofrecen una experiencia residencial privada de categoría excepcional a escasos minutos del centro histórico de Sevilla.",
  descriptionParagraph2: "La propiedad destaca por su orientación privileged con vistas panorámicas sobre el skyline sevillano, estancias bañado por luz natural mediterránea y un esquema distributivo idóneo tanto para la vida familiar íntima como para las recepciones diplomáticas y eventos de alto standing.",
};

export const KEY_FEATURES: KeyFeature[] = [
  {
    number: "4",
    label: "Dormitorios",
    subtext: "Estancias amplias, con el principal en suite y vestidor"
  },
  {
    number: "5",
    label: "Baños",
    subtext: "Baños completos con acabados nobles"
  },
  {
    number: "Garaje",
    label: "Amplio y Privado",
    subtext: "Espacio para varios vehículos"
  },
  {
    number: "Piscina",
    label: "Privada",
    subtext: "Con solárium y zona de jardín"
  }
];

export const EXTERIOR_IMAGES: GalleryImage[] = [
  {
    id: "ext-1",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/PUERTA_DE_FUERA_avcans.jpg",
    title: "Fachada Principal",
    subtitle: "Acceso Exterior",
    description: "Fachada señorial, patios y acceso privado a la villa.",
    aspect: "portrait-tall",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-2",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PISCINA_wrol1t.jpg",
    title: "Piscina Privada",
    subtitle: "Solárium & Jardines",
    description: "Lámina de agua rodeada de vegetación madura y solárium.",
    aspect: "portrait-standard",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-3",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/COCHERA_hitaip.jpg",
    title: "Cochera & Garaje",
    subtitle: "Zona de Aparcamiento",
    description: "Cochera cubierta con espacio amplio para varios vehículos.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-4",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/PISCINA_2_id6mvt.jpg",
    title: "Piscina & Jardines",
    subtitle: "Zona de Solárium",
    description: "Entorno ajardinado con área de descanso y hamacas.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-5",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PATIO_tq03ou.jpg",
    title: "Patio Andaluz",
    subtitle: "Arquerías Hispanas",
    description: "Patio central con arquerías de inspiración sevillana.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-6",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PATIO_ARRIBA_swc365.jpg",
    title: "Patio Superior",
    subtitle: "Galería Exterior",
    description: "Espacio ajardinado superior con luz natural constante.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-7",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PATIO_3_xdoix1.jpg",
    title: "Patio de Mármol",
    subtitle: "Detalles Nobles",
    description: "Suelos de mármol y galerías de comunicación externa.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-8",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PATIO_2_cdrcon.jpg",
    title: "Patio Arquería",
    subtitle: "Luz de Tarde",
    description: "Perspectiva del patio con matices dorados al atardecer.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-9",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/TERRAZA_PATIO_2_tegjkf.jpg",
    title: "Terraza del Patio",
    subtitle: "Zona Exterior",
    description: "Conexión directa entre el patio y las terrazas ajardinadas.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-10",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/TERRAZA_PATIO_3_n2uw1z.jpg",
    title: "Terraza Superior",
    subtitle: "Perspectiva Elevada",
    description: "Vistas despejadas hacia los jardines privados de la villa.",
    tag: "Fachada y Exteriores"
  },
  {
    id: "ext-11",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436624/TERRAZA_PATIO_a0btov.jpg",
    title: "Terraza Vistas",
    subtitle: "Entorno Ajardinado",
    description: "Espacio exterior para veladas y desconexión.",
    tag: "Fachada y Exteriores"
  }
];

export const SALON_IMAGES: GalleryImage[] = [
  {
    id: "sal-1",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_3_aajprb.jpg",
    title: "El Gran Salón",
    subtitle: "Espacio Noble",
    description: "Espacio noble con tarima y grandes ventanales.",
    aspect: "portrait-compact",
    tag: "El Gran Salón"
  },
  {
    id: "sal-2",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_2_axth7a.jpg",
    title: "Zona de Estar",
    subtitle: "Tarima & Ventanales",
    description: "Luz natural constante e integración con las zonas de recepción.",
    aspect: "portrait-tall",
    tag: "El Gran Salón"
  },
  {
    id: "sal-3",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_ouim99.jpg",
    title: "Salón Principal",
    subtitle: "Perspectiva General",
    description: "Gran amplitud, techos elevados e iluminación cálida.",
    tag: "El Gran Salón"
  }
];

export const COCINA_IMAGES: GalleryImage[] = [
  {
    id: "coc-1",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/COCINA_bb9iow.jpg",
    title: "Cocina Gourmet",
    subtitle: "Isla Central",
    description: "Isla central y office independiente.",
    aspect: "portrait-standard",
    tag: "Cocina Gourmet"
  },
  {
    id: "coc-2",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/COCINA_2_a0imcj.jpg",
    title: "Office Independiente",
    subtitle: "Espacio de Servicio",
    description: "Amplitud y máxima funcionalidad para el día a día.",
    aspect: "portrait-tall",
    tag: "Cocina Gourmet"
  },
  {
    id: "coc-3",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/COCINA_3_para4v.jpg",
    title: "Zona de Elaboración",
    subtitle: "Equipamiento Completo",
    description: "Mobiliario a medida y acabados de primera calidad.",
    tag: "Cocina Gourmet"
  }
];

export const BANO_IMAGES: GalleryImage[] = [
  {
    id: "ban-1",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436617/BA%C3%91O_4_gpbsyw.jpg",
    title: "Baños de Autor",
    subtitle: "Acabados Nobles",
    description: "Baños completos con acabados nobles.",
    aspect: "portrait-compact",
    tag: "Baños de Autor"
  },
  {
    id: "ban-2",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/BA%C3%91O_2_vxickj.jpg",
    title: "Suite & Materiales Nobles",
    subtitle: "Diseño Atemporal",
    description: "Revestimientos en piedra y sanitarios de primera firma.",
    aspect: "portrait-standard",
    tag: "Baños de Autor"
  },
  {
    id: "ban-3",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436617/BA%C3%91O_4.1_dlih3m.jpg",
    title: "Detalle Baño Suite",
    subtitle: "Grifería & Mármol",
    description: "Acabados cuidados en cada detalle de la estancia.",
    tag: "Baños de Autor"
  },
  {
    id: "ban-4",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786460441/BA%C3%91O_4_tkzc3h.jpg",
    title: "Baño Completo",
    subtitle: "Zona de Ducha & Bañera",
    description: "Espacios de aseo diseñados para el máximo confort.",
    tag: "Baños de Autor"
  },
  {
    id: "ban-5",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/BA%C3%91O_5_wcubgs.jpg",
    title: "Baño de Cortesía",
    subtitle: "Planta Principal",
    description: "Elegante aseo para invitados con acabados nobles.",
    tag: "Baños de Autor"
  },
  {
    id: "ban-6",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/BA%C3%91O_5.1_tc7lhn.jpg",
    title: "Baño Secundario",
    subtitle: "Zona de Descanso",
    description: "Servicio completo para las habitaciones de planta superior.",
    tag: "Baños de Autor"
  },
  {
    id: "ban-7",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436618/BA%C3%91O_1_qpzv92.jpg",
    title: "Baño Adicional",
    subtitle: "Amplitud & Luz",
    description: "Baño completo con ventilación e iluminación natural.",
    tag: "Baños de Autor"
  },
  {
    id: "ban-8",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786460515/BA%C3%91O_1_marb88.jpg",
    title: "Baño de Invitados",
    subtitle: "Acabados Exclusivos",
    description: "Diseño señorial integrado en la arquitectura de la villa.",
    tag: "Baños de Autor"
  }
];

export const DORMITORIO_IMAGES: GalleryImage[] = [
  {
    id: "dor-1",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/DORMITORIO_2.2_lrinhy.jpg",
    title: "Estancias de Descanso",
    subtitle: "Suite & Vestidor",
    description: "Dormitorios amplios, principal en suite con vestidor.",
    aspect: "portrait-standard",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-2",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/DORMITORIO_1_ouvlxk.jpg",
    title: "Dormitorio Principal",
    subtitle: "Luz Natural & Vistas",
    description: "Confort exclusivo con armarios empotrados vestidos.",
    aspect: "portrait-tall",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-3",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/DORMITORIO_3_dehd4r.jpg",
    title: "Dormitorio Secundario",
    subtitle: "Amplitud & Luz",
    description: "Espaciosas habitaciones con gran luminosidad.",
    aspect: "portrait-compact",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-4",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/DORMITORIO_4_tqwmdb.jpg",
    title: "Dormitorio Adicional",
    subtitle: "Confort & Tranquilidad",
    description: "Orientado al jardín privado y áreas de descanso.",
    aspect: "portrait-standard",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-5",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786460649/CUARTO_LIMPIADORA_1_fp1gw7.jpg",
    title: "Cuarto de Servicio",
    subtitle: "Zona Auxiliar",
    description: "Estancia adicional versátil para servicio o plancha.",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-6",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/DORMITORIO_2_jlsek5.jpg",
    title: "Dormitorio Suite 2",
    subtitle: "Tranquilidad & Vistas",
    description: "Habitación privada con baño propio y vistas al patio.",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-7",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/DORMITORIO_1.2_rq0r4t.jpg",
    title: "Dormitorio Luminoso",
    subtitle: "Planta Superior",
    description: "Grandes ventanales con acceso a terrazas privadas.",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-8",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436617/ARMARIO_CAMBIARSE_dlj8qv.jpg",
    title: "Zona de Armarios",
    subtitle: "Vestidor & Almacenaje",
    description: "Armarios vestidos en maderas nobles a medida.",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-9",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786460767/VESTIDOR_2_ddxmi6.jpg",
    title: "Vestidor Principal",
    subtitle: "Maderas Nobles",
    description: "Gran vestidor independiente anexo a la suite principal.",
    tag: "Estancias de Descanso"
  },
  {
    id: "dor-10",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786460785/HABITACION_1_grwu4d.jpg",
    title: "Habitación Confort",
    subtitle: "Espacio Cálido",
    description: "Ambiente acogedor pensado para el descanso reparador.",
    tag: "Estancias de Descanso"
  }
];

export const MAS_ESTANCIAS_IMAGES: GalleryImage[] = [
  {
    id: "mas-1",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/DESPACHO_kna4ss.jpg",
    title: "Despacho-Biblioteca",
    subtitle: "Espacio Trabajo",
    description: "Despacho-biblioteca, sótano y terrazas privadas.",
    aspect: "portrait-compact",
    tag: "Más estancias"
  },
  {
    id: "mas-2",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/TERRAZA_DORMITORIO_j2rowx.jpg",
    title: "Terraza Dormitorio",
    subtitle: "Zona Privada Exterior",
    description: "Espacios polivalentes y terrazas con vistas panorámicas.",
    aspect: "portrait-standard",
    tag: "Más estancias"
  },
  {
    id: "mas-3",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/TERRAZA_DORMITORIO_1_kcwbhu.jpg",
    title: "Terraza Privada",
    subtitle: "Vistas al Arbolado",
    description: "Agradable espacio exterior anexo a la planta superior.",
    tag: "Más estancias"
  },
  {
    id: "mas-4",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/TERRAZA_DORMITORIO_1.3_ctq4ux.jpg",
    title: "Terraza Panorámica",
    subtitle: "Orientación Sur-Oeste",
    description: "Perspectiva privileged sobre la cornisa de Villares Altos.",
    tag: "Más estancias"
  },
  {
    id: "mas-5",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SOTANO_1_vc3nzp.jpg",
    title: "Sótano Multifunción",
    subtitle: "Planta Inferior",
    description: "Espacio amplio ideal para salón de juegos, cine o bodega.",
    tag: "Más estancias"
  },
  {
    id: "mas-6",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436623/SOTANO_2_jwkgkr.jpg",
    title: "Espacio Sótano",
    subtitle: "Zona Polivalente",
    description: "Gran versatilidad de uso residencial e independiente.",
    tag: "Más estancias"
  },
  {
    id: "mas-7",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_SOTANO_2_n78jmp.jpg",
    title: "Salón de Sótano",
    subtitle: "Zona de Ocio",
    description: "Área social privada acondicionada en planta sótano.",
    tag: "Más estancias"
  },
  {
    id: "mas-8",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_SOTANO_qpdkwj.jpg",
    title: "Salón Auxiliar Sótano",
    subtitle: "Reuniones & Ocio",
    description: "Ambiente cálido e independiente para eventos privados.",
    tag: "Más estancias"
  },
  {
    id: "mas-9",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/RECIBIDOR_ufljyx.jpg",
    title: "Recibidor Principal",
    subtitle: "Hall de Entrada",
    description: "Entrada señorial con distribución hacia las zonas nobles.",
    tag: "Más estancias"
  },
  {
    id: "mas-10",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436624/VISTA_CENITAL_p3ergk.jpg",
    title: "Vista Cenital",
    subtitle: "Perspectiva Elevada",
    description: "Vista de conjunto de la villa y sus terrazas interiores.",
    tag: "Más estancias"
  },
  {
    id: "mas-11",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/PUERTA_ENTRADA_zekran.jpg",
    title: "Puerta de Entrada",
    subtitle: "Acceso Señorial",
    description: "Portón de madera noble con herrajes artesanales.",
    tag: "Más estancias"
  },
  {
    id: "mas-12",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/PUERTA_ENTRADA_2_nk1v9r.jpg",
    title: "Detalle Entrada",
    subtitle: "Arquitectura Clásica",
    description: "Detalle del acceso y arquería de entrada.",
    tag: "Más estancias"
  },
  {
    id: "mas-13",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PASILLO_y3eftc.jpg",
    title: "Pasillo Principal",
    subtitle: "Galería de Distribución",
    description: "Patios e iluminación natural a lo largo de los distribuidores.",
    tag: "Más estancias"
  },
  {
    id: "mas-14",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436621/PASILLO_ARRIBA_nkql8a.jpg",
    title: "Pasillo Planta Superior",
    subtitle: "Distribuidor Habitaciones",
    description: "Acceso a dormitorios y baños de la planta alta.",
    tag: "Más estancias"
  },
  {
    id: "mas-15",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/PASILLO_ARRIBA_4_ll5zui.jpg",
    title: "Distribuidor Superior",
    subtitle: "Piso Noble",
    description: "Galería con arcos de comunicación interior.",
    tag: "Más estancias"
  },
  {
    id: "mas-16",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/PASILLO_ARRIBA_3_p732xr.jpg",
    title: "Pasillo Galería",
    subtitle: "Detalle Arquitectónico",
    description: "Espacios de paso amplios con suelos nobles.",
    tag: "Más estancias"
  },
  {
    id: "mas-17",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436620/PASILLO_ARRIBA_2_kcjflk.jpg",
    title: "Galería de Distribución",
    subtitle: "Luz Cenital",
    description: "Comunicación fluida entre todas las estancias de descanso.",
    tag: "Más estancias"
  },
  {
    id: "mas-18",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436619/DESPACHO_1_qf8b1p.jpg",
    title: "Despacho Principal",
    subtitle: "Zona de Trabajo",
    description: "Entorno silencioso e idóneo para oficina en casa.",
    tag: "Más estancias"
  },
  {
    id: "mas-19",
    src: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436617/ARMARIO_PASILLO_yhr4j8.jpg",
    title: "Armario de Pasillo",
    subtitle: "Almacenaje Integrado",
    description: "Armarios empotrados integrados en la zona de paso.",
    tag: "Más estancias"
  }
];

export const GALLERY_IMAGES: GalleryImage[] = [
  EXTERIOR_IMAGES[0],
  EXTERIOR_IMAGES[1],
  SALON_IMAGES[0],
  SALON_IMAGES[1],
  COCINA_IMAGES[0],
  COCINA_IMAGES[1],
  BANO_IMAGES[0],
  BANO_IMAGES[1],
  DORMITORIO_IMAGES[0],
  DORMITORIO_IMAGES[1],
  DORMITORIO_IMAGES[2],
  DORMITORIO_IMAGES[3],
  MAS_ESTANCIAS_IMAGES[0],
  MAS_ESTANCIAS_IMAGES[1]
];

export const PROPERTY_VIDEOS: PropertyVideo[] = [
  {
    id: "video-presentation",
    title: "01. Tour Cinematográfico de la Propiedad",
    category: "Presentación Arquitectónica",
    duration: "3:15",
    description: "Recorrido visual completo en formato vertical (3:4) por los espacios exteriores e interiores de la Villa en Villares Altos.",
    poster: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/PUERTA_DE_FUERA_avcans.jpg",
    videoUrl: "https://res.cloudinary.com/dbaan8ofb/video/upload/v1786464079/_UMBRIA_1_1_v9jpxz.mp4"
  },
  {
    id: "video-staging",
    title: "02. Home Staging & Atmósfera Nocturna",
    category: "Interiorismo & Estilo de Vida",
    duration: "2:30",
    description: "Muestra detallada del diseño interior, iluminación cálida de atardecer y armonía compositiva de las estancias principales.",
    poster: "https://res.cloudinary.com/dbaan8ofb/image/upload/v1786436622/SALON_3_aajprb.jpg",
    videoUrl: "https://res.cloudinary.com/dbaan8ofb/video/upload/v1786464102/video_homestaging_umbria_1_urzcqy.mp4"
  }
];
