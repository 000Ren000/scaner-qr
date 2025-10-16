/**
 * Interface for the main API response object.
 */
export interface ProductApiResponse {
  id: number;
  codeFounded: boolean;
  checkResult: boolean;
  code: string;
  checkDate: number;
  category: string;
  salePointData?: SalePointData;
  productName: string;
  status: string;
  warning: string;
  isPerishable?: boolean;
  expiration?: number;
  codeResolveData: CodeResolveData;
  catalogData: CatalogData[];
  softdrinksData?: SoftdrinksData;
  milkData?: MilkData;
  waterData?: WaterData;
  wrongDocs: boolean;
  statusV2: string;
  expirations?: ExpirationStatus[];
  vsdStatus?: string;
  emergency?: boolean;
}

/**
 * Interface for the sale point data.
 */
export interface SalePointData {
  inn: string;
  legalEntity: string;
  address: string;
  storeName: string;
  placeLat: number;
  placeLng: number;
  storeType: string;
  fiscalDriveNumber: string;
  idSp: string;
}

/**
 * Interface for the code resolution data.
 */
export interface CodeResolveData {
  gtin: string;
  cis: string;
  gsOne: boolean;
  verified: boolean;
  valid: boolean;
  codeCategory: string;
  rawCode: string;
  ais: {
    gtin: string;
    serial: string;
    imitoEnd93: string;
  };
  groups: number[];
  found: boolean;
  country: number;
  known: boolean;
  externalCodeType: string;
  isBlocked: boolean;
}

/**
 * Interface for the catalog data.
 */
export interface CatalogData {
  good_id: number;
  identified_by: IdentifiedBy[];
  good_name: string;
  is_kit: boolean;
  is_set: boolean;
  set_gtins: any[];
  good_url: string;
  good_status: string;
  create_date: string;
  update_date: string;
  producer_inn: string;
  producer_name: string;
  categories: Category[];
  brand_id: number;
  brand_name: string;
  good_images: any[];
  good_attrs: GoodAttribute[];
  good_reviews: any[];
  good_reviews_count: number;
  good_prices: any[];
  is_tech_gtin: boolean;
  first_sign_date: string;
}

/**
 * Interface for product identification.
 */
export interface IdentifiedBy {
  value: string;
  type: string;
  multiplier: number;
  level: string;
}

/**
 * Interface for product categories.
 */
export interface Category {
  cat_id: number;
  cat_name: string;
}

/**
 * Interface for product attributes.
 */
export interface GoodAttribute {
  attr_id: number;
  attr_name: string;
  attr_value: string;
  attr_value_type: string;
  attr_group_id: number;
  attr_group_name: string;
  value_id: number;
  published_date: string;
  gtin?: string;
  multiplier?: string;
  level?: string;
  attr_value_id?: number;
}

/**
 * Interface for the soft drinks data.
 */
export interface SoftdrinksData {
  codeData: {
    cis: string;
    gtin: string;
    sgtin: string;
  };
  tnvd: string;
  productName: string;
  producerName: string;
  emissionDate: number;
  producedDate: number;
  applicationDate: number;
  brand: string;
  certDoc: CertDoc;
  certDocList: CertDoc[];
  status: string;
  lastDocId: string;
  country: string;
  productProperty: SoftdrinksProductProperty;
  cisInfo: {
    withdrawReason: string;
    receiptDate: number;
  };
  innerItems: {
    countChildren: number;
  };
  introducedDate: number;
  expirationDate: string;
  manufacturerName: string;
  markWithdraw: boolean;
}

/**
 * Interface for the milk product data.
 */
export interface MilkData {
  codeData: {
    cis: string;
    gtin: string;
    sgtin: string;
  };
  tnvd: string;
  productName: string;
  producerName: string;
  producedDate: number;
  introducedDate: number;
  applicationDate: number;
  brand: string;
  certDoc: CertDoc;
  certDocList: CertDoc[];
  status: string;
  country: string;
  productProperty: MilkProductProperty;
  prVetDocumentLink?: string;
  prVetDocument?: string;
  innerItems: {
    countChildren: number;
  };
  cisInfo: {
    withdrawReason?: string;
    receiptDate?: number;
  };
  isRb: boolean;
  expireDate: number;
  expirationDate: string;
  isPerishable: boolean;
  expiration: number;
  lastDocId?: string;
  vsdStatus: string;
  markWithdraw: boolean;
  manufacturerName: string;
}

/**
 * Interface for water product data.
 */
export interface WaterData {
  codeData: {
    cis: string;
    gtin: string;
    sgtin: string;
  };
  tnvd: string;
  productName: string;
  producerInn: string;
  producerName: string;
  producedDate: number;
  applicationDate: number;
  name: string;
  brand: string;
  certDoc: CertDoc;
  certDocList: CertDoc[];
  status: string;
  lastDocId: string;
  country: string;
  productProperty: WaterProductProperty;
  cisInfo: {
    withdrawReason: string;
    receiptDate: number;
  };
  innerItems: {
    countChildren: number;
  };
  introducedDate: number;
  expireDate: number;
  expirationDate: string;
  isPerishable: boolean;
  expiration: number;
  emergency: boolean;
  manufacturerName: string;
  markWithdraw: boolean;
  licences: boolean;
}

/**
 * Interface for water product properties.
 */
export interface WaterProductProperty {
  volumeTradeUnit: string;
  productType: string;
  structure: string;
  mineralization: string;
  carbonationMethod: string;
  babyFoodProduct: string;
  expireDuration: string;
  packType: string;
  emissionType: string;
  producerInn: string;
  producedDate: number;
  paymentGroup: number;
}

/**
 * Interface for certification documents.
 */
export interface CertDoc {
  certDocType: string;
  number: string;
  date: number;
  indx: number;
}

/**
 * Interface for soft drinks product properties.
 */
export interface SoftdrinksProductProperty {
  emissionType: string;
  packType: string;
  producerInn: string;
  productType: string;
  structure: string;
  babyFoodProduct: string;
  isTonicDrink: string;
  volumeProduct: string;
  paymentGroup: number;
}

/**
 * Interface for milk product properties.
 */
export interface MilkProductProperty {
  emissionType: string;
  packType: string;
  fat: string;
  structure: string;
  volumeWeight: string;
  producerInn: string;
  paymentGroup: number;
}

/**
 * Interface for expiration status details.
 */
export interface ExpirationStatus {
  gtin: string;
  showDetails: boolean;
  showIcons: boolean;
  showTimer: boolean;
  statusText?: string;
  expirationDescription?: ExpirationDescription[];
}

/**
 * Interface for expiration description.
 */
export interface ExpirationDescription {
  order: number;
  icon: string;
  expiration: string;
  conditions: string;
  timer: {
    percent: number;
    color: string;
    text: string;
  };
}

export type ProductData =
| MilkData
| WaterData
| SoftdrinksData
| null;
