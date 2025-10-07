
export interface Dock {
  id: string;
  name: string;
}

export interface Importer {
  id: string;
  name: string;
}

export interface Ship {
  id: string;
  name: string;
  dockId: string;
  importerId: string;
  tonnage: number;
}

export interface Goods {
  id: string;
  name: string;
}

export interface Client {
  id: string;
  name: string;
}

export interface Station {
  id: string;
  name: string;
}

export interface Order {
  id: string;
  orderDate: string;
  clientId: string;
  shipId: string;
  goodsId: string;
  stationId: string;
  quantity: number;
}

export interface TransportExecution {
  id: string;
  loadingDate: string;
  orderId: string;
  dockId: string;
  shipId: string;
  goodsId: string;
  importerId: string;
  clientId: string;
  stationId: string;
  wagonCount: number;
  tonnage: number;
}

export type ReferentialListItem = Dock | Importer | Ship | Goods | Client | Station;

export enum ReferentialType {
    Docks = 'docks',
    Importers = 'importers',
    Ships = 'ships',
    Goods = 'goods',
    Clients = 'clients',
    Stations = 'stations',
}
