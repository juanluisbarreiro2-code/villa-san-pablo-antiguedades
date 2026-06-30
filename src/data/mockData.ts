export type AcquisitionType = 'compra' | 'consignacion'
export type AcquisitionFinancialStatus =
  | 'rentable'
  | 'en_recuperacion'
  | 'inventario_libre'
  | 'amortizada'

export type Acquisition = {
  id: string
  code: string
  name: string
  type: AcquisitionType
  acquisitionDate: string
  totalCost: number
  supplier: string
  responsible: string
  financialStatus: AcquisitionFinancialStatus
}

export type ArticleStatus =
  | 'disponible'
  | 'reservado'
  | 'vendido'
  | 'publicado'
  | 'en_subasta'

export type Article = {
  id: string
  code: string
  acquisitionId: string
  name: string
  category: string
  description: string
  estimatedValue: number
  imputedCost: number
  location: string
  status: ArticleStatus
  imageUrl: string
}

export type DeliveryStatus = 'pendiente' | 'entregado' | 'coordinado'
export type ArticlePaymentStatus = 'pagado' | 'impago' | 'saldo_pendiente'

export type ArticleFulfillment = {
  articleId: string
  deliveryStatus: DeliveryStatus
  paymentStatus: ArticlePaymentStatus
  deliveryConditions: string
}

export type SaleLotMode = 'venta_directa' | 'subasta'
export type SaleLotStatus = 'borrador' | 'publicado' | 'en_subasta' | 'vendido' | 'retirado'

export type SaleLot = {
  id: string
  code: string
  title: string
  articleIds: string[]
  mode: SaleLotMode
  basePrice: number
  publishedPrice: number
  status: SaleLotStatus
  auctionId?: string
}

export type AuctionStatus = 'programada' | 'en_curso' | 'finalizada' | 'cancelada'

export type Auction = {
  id: string
  code: string
  title: string
  date: string
  closingDate: string
  status: AuctionStatus
  saleLotIds: string[]
  bidsCount: number
  registeredBidders: number
  bestBid: number
  auctioneer: string
}

export type PaymentStatus = 'pendiente' | 'parcial' | 'pagado'

export type Sale = {
  id: string
  saleLotId: string
  articleIds: string[]
  acquisitionId: string
  buyerName: string
  saleDate: string
  amount: number
  paymentStatus: PaymentStatus
}

export type RecommendationPriority = 'alta' | 'media' | 'baja'
export type RecommendationType = 'liquidacion' | 'recuperacion' | 'precios' | 'publicacion'

export type SmartRecommendation = {
  id: string
  type: RecommendationType
  title: string
  description: string
  priority: RecommendationPriority
  acquisitionId?: string
}

export type AcquisitionRecovery = {
  acquisitionId: string
  code: string
  name: string
  invested: number
  recovered: number
  balance: number
  recoveryPercentage: number
  roi: number
  isRecovered: boolean
}

export const acquisitions: Acquisition[] = [
  {
    id: 'acq-banfield',
    code: 'ADQ-2026-001',
    name: 'Casa completa Banfield',
    type: 'compra',
    acquisitionDate: '2026-01-12',
    totalCost: 12000,
    supplier: 'Familia Gómez',
    responsible: 'Martina Ríos',
    financialStatus: 'rentable',
  },
  {
    id: 'acq-rossi',
    code: 'ADQ-2026-002',
    name: 'Colección Rossi',
    type: 'compra',
    acquisitionDate: '2026-02-05',
    totalCost: 8500,
    supplier: 'Herederos Rossi',
    responsible: 'Julián Ferrer',
    financialStatus: 'en_recuperacion',
  },
  {
    id: 'acq-temperley',
    code: 'ADQ-2026-003',
    name: 'Casa Temperley',
    type: 'compra',
    acquisitionDate: '2026-02-22',
    totalCost: 20000,
    supplier: 'Sucesión Álvarez',
    responsible: 'Martina Ríos',
    financialStatus: 'inventario_libre',
  },
  {
    id: 'acq-lopez',
    code: 'ADQ-2026-004',
    name: 'Sucesión López',
    type: 'consignacion',
    acquisitionDate: '2026-03-10',
    totalCost: 15000,
    supplier: 'Sucesión López',
    responsible: 'Tomás Vidal',
    financialStatus: 'amortizada',
  },
]

export const articles: Article[] = [
  {
    id: 'art-001',
    code: 'ART-2026-001',
    acquisitionId: 'acq-banfield',
    name: 'Aparador francés de roble',
    category: 'Muebles',
    description: 'Aparador de dos cuerpos con talla floral y herrajes originales.',
    estimatedValue: 5200,
    imputedCost: 3000,
    location: 'Depósito A · Sector 1',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-002',
    code: 'ART-2026-002',
    acquisitionId: 'acq-banfield',
    name: 'Juego de sillones Luis XV',
    category: 'Muebles',
    description: 'Par de sillones tallados con tapizado capitoné color marfil.',
    estimatedValue: 4800,
    imputedCost: 2800,
    location: 'Depósito A · Sector 2',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-003',
    code: 'ART-2026-003',
    acquisitionId: 'acq-banfield',
    name: 'Reloj de péndulo alemán',
    category: 'Relojería',
    description: 'Reloj de pared de caja de nogal, mecanismo mecánico funcional.',
    estimatedValue: 3900,
    imputedCost: 2200,
    location: 'Vitrina 1',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-004',
    code: 'ART-2026-004',
    acquisitionId: 'acq-banfield',
    name: 'Espejo biselado con marco dorado',
    category: 'Decoración',
    description: 'Espejo oval con marco de madera dorada a la hoja.',
    estimatedValue: 2700,
    imputedCost: 1800,
    location: 'Salón de exhibición',
    status: 'en_subasta',
    imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-005',
    code: 'ART-2026-005',
    acquisitionId: 'acq-banfield',
    name: 'Lámpara de mesa Art Déco',
    category: 'Iluminación',
    description: 'Lámpara cromada con tulipa opalina, circa 1930.',
    estimatedValue: 2200,
    imputedCost: 2200,
    location: 'Vitrina 2',
    status: 'publicado',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-006',
    code: 'ART-2026-006',
    acquisitionId: 'acq-rossi',
    name: 'Vajilla inglesa de 48 piezas',
    category: 'Porcelana',
    description: 'Servicio de mesa en loza inglesa con guarda azul cobalto.',
    estimatedValue: 3300,
    imputedCost: 2100,
    location: 'Depósito B · Estante 3',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-007',
    code: 'ART-2026-007',
    acquisitionId: 'acq-rossi',
    name: 'Centro de mesa de cristal',
    category: 'Cristalería',
    description: 'Centro tallado a mano con base de plata punzonada.',
    estimatedValue: 1800,
    imputedCost: 1200,
    location: 'Vitrina 3',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1615800002234-05c4d488696c?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-008',
    code: 'ART-2026-008',
    acquisitionId: 'acq-rossi',
    name: 'Juego de té de plata',
    category: 'Platería',
    description: 'Tetera, cafetera, lechera y azucarera de plata 800.',
    estimatedValue: 3100,
    imputedCost: 1900,
    location: 'Caja de seguridad',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-009',
    code: 'ART-2026-009',
    acquisitionId: 'acq-rossi',
    name: 'Figura de porcelana italiana',
    category: 'Porcelana',
    description: 'Figura femenina esmaltada con sello de manufactura.',
    estimatedValue: 1450,
    imputedCost: 1100,
    location: 'Vitrina 3',
    status: 'en_subasta',
    imageUrl: 'https://images.unsplash.com/photo-1577702312706-e23ff063064f?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-010',
    code: 'ART-2026-010',
    acquisitionId: 'acq-rossi',
    name: 'Bandeja oval cincelada',
    category: 'Platería',
    description: 'Bandeja de alpaca plateada con borde vegetal.',
    estimatedValue: 1900,
    imputedCost: 2200,
    location: 'Depósito B · Estante 4',
    status: 'publicado',
    imageUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-011',
    code: 'ART-2026-011',
    acquisitionId: 'acq-temperley',
    name: 'Biblioteca inglesa de caoba',
    category: 'Muebles',
    description: 'Biblioteca de cuatro puertas con vidrios repartidos.',
    estimatedValue: 12500,
    imputedCost: 6200,
    location: 'Depósito A · Sector 4',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-012',
    code: 'ART-2026-012',
    acquisitionId: 'acq-temperley',
    name: 'Mesa de comedor extensible',
    category: 'Muebles',
    description: 'Mesa de nogal con dos extensiones y patas torneadas.',
    estimatedValue: 9800,
    imputedCost: 5000,
    location: 'Depósito A · Sector 5',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1615066390971-03e4e1c36ddf?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-013',
    code: 'ART-2026-013',
    acquisitionId: 'acq-temperley',
    name: 'Óleo paisaje pampeano',
    category: 'Arte',
    description: 'Óleo sobre tela firmado, escuela argentina de mediados del siglo XX.',
    estimatedValue: 16000,
    imputedCost: 4800,
    location: 'Sala de arte',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-014',
    code: 'ART-2026-014',
    acquisitionId: 'acq-temperley',
    name: 'Cómoda provenzal',
    category: 'Muebles',
    description: 'Cómoda de tres cajones con tapa de mármol gris.',
    estimatedValue: 6500,
    imputedCost: 2400,
    location: 'Salón de exhibición',
    status: 'en_subasta',
    imageUrl: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-015',
    code: 'ART-2026-015',
    acquisitionId: 'acq-temperley',
    name: 'Araña de bronce de ocho luces',
    category: 'Iluminación',
    description: 'Araña francesa de bronce con caireles de cristal.',
    estimatedValue: 8200,
    imputedCost: 1600,
    location: 'Depósito C · Sector 1',
    status: 'publicado',
    imageUrl: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-016',
    code: 'ART-2026-016',
    acquisitionId: 'acq-lopez',
    name: 'Escritorio estilo imperio',
    category: 'Muebles',
    description: 'Escritorio de caoba con aplicaciones de bronce.',
    estimatedValue: 6800,
    imputedCost: 4000,
    location: 'Depósito A · Sector 6',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-017',
    code: 'ART-2026-017',
    acquisitionId: 'acq-lopez',
    name: 'Par de candelabros franceses',
    category: 'Bronces',
    description: 'Candelabros de cinco brazos con decoración neoclásica.',
    estimatedValue: 4300,
    imputedCost: 2800,
    location: 'Vitrina 4',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1602874801006-e26c8ec2b3e7?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-018',
    code: 'ART-2026-018',
    acquisitionId: 'acq-lopez',
    name: 'Alfombra persa Heriz',
    category: 'Textiles',
    description: 'Alfombra de lana anudada a mano con medallón central.',
    estimatedValue: 5800,
    imputedCost: 3600,
    location: 'Depósito C · Sector 2',
    status: 'vendido',
    imageUrl: 'https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-019',
    code: 'ART-2026-019',
    acquisitionId: 'acq-lopez',
    name: 'Reloj de sobremesa de mármol',
    category: 'Relojería',
    description: 'Reloj francés con guarnición de mármol negro.',
    estimatedValue: 3600,
    imputedCost: 2400,
    location: 'Vitrina 1',
    status: 'publicado',
    imageUrl: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'art-020',
    code: 'ART-2026-020',
    acquisitionId: 'acq-lopez',
    name: 'Baúl de viaje antiguo',
    category: 'Objetos',
    description: 'Baúl de madera revestido en lona con herrajes de latón.',
    estimatedValue: 3200,
    imputedCost: 2200,
    location: 'Depósito B · Sector 2',
    status: 'publicado',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80',
  },
]

export const articleFulfillments: ArticleFulfillment[] = [
  { articleId: 'art-001', deliveryStatus: 'entregado', paymentStatus: 'pagado', deliveryConditions: 'Retirado por el comprador en depósito.' },
  { articleId: 'art-002', deliveryStatus: 'entregado', paymentStatus: 'pagado', deliveryConditions: 'Entrega realizada por transporte especializado.' },
  { articleId: 'art-003', deliveryStatus: 'pendiente', paymentStatus: 'saldo_pendiente', deliveryConditions: 'Entrega contra cancelación del saldo.' },
  { articleId: 'art-006', deliveryStatus: 'entregado', paymentStatus: 'pagado', deliveryConditions: 'Retiro coordinado y completado.' },
  { articleId: 'art-007', deliveryStatus: 'coordinado', paymentStatus: 'pagado', deliveryConditions: 'Entrega coordinada para el 04/07/2026.' },
  { articleId: 'art-008', deliveryStatus: 'coordinado', paymentStatus: 'saldo_pendiente', deliveryConditions: 'Embalaje reforzado; saldo previo al despacho.' },
  { articleId: 'art-011', deliveryStatus: 'entregado', paymentStatus: 'pagado', deliveryConditions: 'Entrega completada en destino.' },
  { articleId: 'art-012', deliveryStatus: 'pendiente', paymentStatus: 'impago', deliveryConditions: 'Pendiente de pago y coordinación logística.' },
  { articleId: 'art-013', deliveryStatus: 'coordinado', paymentStatus: 'pagado', deliveryConditions: 'Traslado especializado coordinado.' },
  { articleId: 'art-016', deliveryStatus: 'entregado', paymentStatus: 'pagado', deliveryConditions: 'Retirado con constancia de entrega.' },
  { articleId: 'art-017', deliveryStatus: 'pendiente', paymentStatus: 'saldo_pendiente', deliveryConditions: 'Entrega conjunta pendiente de saldo.' },
  { articleId: 'art-018', deliveryStatus: 'pendiente', paymentStatus: 'pagado', deliveryConditions: 'Pago completo; pendiente coordinar transporte.' },
]

export const saleLots: SaleLot[] = [
  {
    id: 'lot-001',
    code: 'LOT-2026-001',
    title: 'Selección mobiliaria Banfield',
    articleIds: ['art-001', 'art-002', 'art-003'],
    mode: 'venta_directa',
    basePrice: 12000,
    publishedPrice: 14800,
    status: 'vendido',
  },
  {
    id: 'lot-002',
    code: 'LOT-2026-002',
    title: 'Platería y porcelana Rossi',
    articleIds: ['art-006', 'art-007', 'art-008'],
    mode: 'venta_directa',
    basePrice: 4200,
    publishedPrice: 4600,
    status: 'vendido',
  },
  {
    id: 'lot-003',
    code: 'LOT-2026-003',
    title: 'Grandes piezas Casa Temperley',
    articleIds: ['art-011', 'art-012', 'art-013'],
    mode: 'venta_directa',
    basePrice: 36000,
    publishedPrice: 42000,
    status: 'vendido',
  },
  {
    id: 'lot-004',
    code: 'LOT-2026-004',
    title: 'Colección patrimonial López',
    articleIds: ['art-016', 'art-017', 'art-018'],
    mode: 'venta_directa',
    basePrice: 14000,
    publishedPrice: 15300,
    status: 'vendido',
  },
  {
    id: 'lot-005',
    code: 'LOT-2026-005',
    title: 'Decoración clásica seleccionada',
    articleIds: ['art-004', 'art-009', 'art-014'],
    mode: 'subasta',
    basePrice: 7800,
    publishedPrice: 7800,
    status: 'en_subasta',
    auctionId: 'auc-001',
  },
  {
    id: 'lot-006',
    code: 'LOT-2026-006',
    title: 'Objetos con historia',
    articleIds: ['art-005', 'art-010', 'art-015', 'art-019', 'art-020'],
    mode: 'subasta',
    basePrice: 13200,
    publishedPrice: 13200,
    status: 'publicado',
    auctionId: 'auc-002',
  },
]

export const auctions: Auction[] = [
  {
    id: 'auc-001',
    code: 'SUB-2026-001',
    title: 'Subasta Patrimonial de Invierno',
    date: '2026-07-18T18:00:00-03:00',
    closingDate: '2026-07-18T22:00:00-03:00',
    status: 'en_curso',
    saleLotIds: ['lot-005'],
    bidsCount: 14,
    registeredBidders: 9,
    bestBid: 9200,
    auctioneer: 'Federico Mansilla',
  },
  {
    id: 'auc-002',
    code: 'SUB-2026-002',
    title: 'Subasta Especial Objetos con Historia',
    date: '2026-08-15T18:00:00-03:00',
    closingDate: '2026-08-15T22:30:00-03:00',
    status: 'programada',
    saleLotIds: ['lot-006'],
    bidsCount: 0,
    registeredBidders: 17,
    bestBid: 0,
    auctioneer: 'Elena Vázquez',
  },
]

export const sales: Sale[] = [
  {
    id: 'sale-001',
    saleLotId: 'lot-001',
    articleIds: ['art-001', 'art-002'],
    acquisitionId: 'acq-banfield',
    buyerName: 'Estudio Las Heras',
    saleDate: '2026-03-02',
    amount: 7000,
    paymentStatus: 'pagado',
  },
  {
    id: 'sale-002',
    saleLotId: 'lot-001',
    articleIds: ['art-003'],
    acquisitionId: 'acq-banfield',
    buyerName: 'Mariana Costa',
    saleDate: '2026-03-19',
    amount: 7800,
    paymentStatus: 'parcial',
  },
  {
    id: 'sale-003',
    saleLotId: 'lot-002',
    articleIds: ['art-006'],
    acquisitionId: 'acq-rossi',
    buyerName: 'Casa Duhau',
    saleDate: '2026-04-04',
    amount: 2100,
    paymentStatus: 'pagado',
  },
  {
    id: 'sale-004',
    saleLotId: 'lot-002',
    articleIds: ['art-007', 'art-008'],
    acquisitionId: 'acq-rossi',
    buyerName: 'Antigüedades del Plata',
    saleDate: '2026-04-21',
    amount: 2500,
    paymentStatus: 'pagado',
  },
  {
    id: 'sale-005',
    saleLotId: 'lot-003',
    articleIds: ['art-011'],
    acquisitionId: 'acq-temperley',
    buyerName: 'Hotel Santa Clara',
    saleDate: '2026-03-28',
    amount: 19000,
    paymentStatus: 'pagado',
  },
  {
    id: 'sale-006',
    saleLotId: 'lot-003',
    articleIds: ['art-012', 'art-013'],
    acquisitionId: 'acq-temperley',
    buyerName: 'Colección Privada Fernández',
    saleDate: '2026-05-09',
    amount: 23000,
    paymentStatus: 'pendiente',
  },
  {
    id: 'sale-007',
    saleLotId: 'lot-004',
    articleIds: ['art-016'],
    acquisitionId: 'acq-lopez',
    buyerName: 'Estudio Basavilbaso',
    saleDate: '2026-05-15',
    amount: 7200,
    paymentStatus: 'pagado',
  },
  {
    id: 'sale-008',
    saleLotId: 'lot-004',
    articleIds: ['art-017', 'art-018'],
    acquisitionId: 'acq-lopez',
    buyerName: 'Ignacio Pereda',
    saleDate: '2026-06-03',
    amount: 8100,
    paymentStatus: 'pagado',
  },
]

export const smartRecommendations: SmartRecommendation[] = [
  {
    id: 'rec-001',
    type: 'liquidacion',
    title: 'Liquidar artículos de Casa Temperley',
    description: 'La inversión ya fue recuperada; las próximas ventas representan margen libre.',
    priority: 'alta',
    acquisitionId: 'acq-temperley',
  },
  {
    id: 'rec-002',
    type: 'recuperacion',
    title: 'Priorizar venta de Colección Rossi',
    description: 'Faltan USD 3.900 para recuperar la inversión.',
    priority: 'alta',
    acquisitionId: 'acq-rossi',
  },
  {
    id: 'rec-003',
    type: 'precios',
    title: 'Revisar precios de Sucesión López',
    description: 'La adquisición está amortizada y presenta una oportunidad de mejorar el margen.',
    priority: 'media',
    acquisitionId: 'acq-lopez',
  },
  {
    id: 'rec-004',
    type: 'publicacion',
    title: 'Publicar artículos pendientes',
    description: 'Hay 18 artículos catalogados sin publicación web.',
    priority: 'media',
  },
]

export function getTotalInvested(): number {
  return acquisitions.reduce((total, acquisition) => total + acquisition.totalCost, 0)
}

export function getTotalRecovered(): number {
  return sales.reduce((total, sale) => total + sale.amount, 0)
}

export function getGeneralROI(): number {
  const invested = getTotalInvested()
  return invested === 0 ? 0 : ((getTotalRecovered() - invested) / invested) * 100
}

export function getRecoveryByAcquisition(): AcquisitionRecovery[] {
  return acquisitions.map((acquisition) => {
    const recovered = sales
      .filter((sale) => sale.acquisitionId === acquisition.id)
      .reduce((total, sale) => total + sale.amount, 0)
    const balance = recovered - acquisition.totalCost
    const recoveryPercentage = acquisition.totalCost === 0
      ? 0
      : (recovered / acquisition.totalCost) * 100

    return {
      acquisitionId: acquisition.id,
      code: acquisition.code,
      name: acquisition.name,
      invested: acquisition.totalCost,
      recovered,
      balance,
      recoveryPercentage,
      roi: acquisition.totalCost === 0 ? 0 : (balance / acquisition.totalCost) * 100,
      isRecovered: recovered >= acquisition.totalCost,
    }
  })
}

export function getFreeInventoryCount(): number {
  const recoveredAcquisitionIds = new Set(
    getRecoveryByAcquisition()
      .filter((recovery) => recovery.isRecovered)
      .map((recovery) => recovery.acquisitionId),
  )

  return articles.filter(
    (article) =>
      recoveredAcquisitionIds.has(article.acquisitionId) &&
      article.status !== 'vendido',
  ).length
}

export function getAcquisitionStatusLabel(status: AcquisitionFinancialStatus): string {
  const labels: Record<AcquisitionFinancialStatus, string> = {
    rentable: 'Rentable',
    en_recuperacion: 'En recuperación',
    inventario_libre: 'Inventario libre',
    amortizada: 'Amortizada',
  }

  return labels[status]
}
