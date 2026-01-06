import { DataProvider, DeleteParams, Identifier, RaRecord } from "react-admin";
import { mockData, getMockResponse } from "./mockData";
import { DeleteMediaParams, DeleteMediaResult, SynapseDataProvider } from "./dataProvider";

// Mock data provider for testing without a real Synapse server
const mockDataProvider: SynapseDataProvider = {
  getList: async (resource, params) => {
    console.log(`Mock getList ${resource}`, params);
    
    const response = getMockResponse(resource, params);
    const resourceMap = {
      users: { data: "users", map: (u: any) => ({ ...u, id: u.name, avatar_src: u.avatar_url, is_guest: !!u.is_guest, admin: !!u.admin, deactivated: !!u.deactivated, creation_ts_ms: u.creation_ts * 1000 }) },
      rooms: { data: "rooms", map: (r: any) => ({ ...r, id: r.room_id, alias: r.canonical_alias, members: r.joined_members, is_encrypted: !!r.encryption, federatable: !!r.federatable, public: !!r.public }) },
      reports: { data: "event_reports", map: (er: any) => ({ ...er }) },
      devices: { data: "devices", map: (d: any) => ({ ...d, id: d.device_id }) },
      room_members: { data: "members", map: (m: string) => ({ id: m }) },
      room_state: { data: "state", map: (rs: any) => ({ ...rs, id: rs.event_id }) },
      pushers: { data: "pushers", map: (p: any) => ({ ...p, id: p.pushkey }) },
      joined_rooms: { data: "joined_rooms", map: (jr: string) => ({ id: jr }) },
      users_media: { data: "media", map: (um: any) => ({ ...um, id: um.media_id }) },
      user_media_statistics: { data: "users", map: (usms: any) => ({ ...usms, id: usms.user_id }) },
      forward_extremities: { data: "results", map: (fe: any) => ({ ...fe, id: fe.event_id }) },
      room_directory: { data: "chunk", map: (rd: any) => ({ ...rd, id: rd.room_id, public: !!rd.public, guest_access: !!rd.guest_access, avatar_src: rd.avatar_url }) },
      destinations: { data: "destinations", map: (dst: any) => ({ ...dst, id: dst.destination }) },
      destination_rooms: { data: "rooms", map: (dstroom: any) => ({ ...dstroom, id: dstroom.room_id }) },
      registration_tokens: { data: "registration_tokens", map: (rt: any) => ({ ...rt, id: rt.token }) }
    };

    const config = resourceMap[resource as keyof typeof resourceMap];
    if (!config) {
      throw new Error(`Resource ${resource} not supported in mock provider`);
    }

    const data = response[config.data] || [];
    const total = response.total || data.length;

    return {
      data: data.map(config.map),
      total
    };
  },

  getOne: async (resource, params) => {
    console.log(`Mock getOne ${resource}`, params);
    
    const response = getMockResponse(resource);
    const resourceMap = {
      users: { data: "users", map: (u: any) => ({ ...u, id: u.name, avatar_src: u.avatar_url, is_guest: !!u.is_guest, admin: !!u.admin, deactivated: !!u.deactivated, creation_ts_ms: u.creation_ts * 1000 }) },
      rooms: { data: "rooms", map: (r: any) => ({ ...r, id: r.room_id, alias: r.canonical_alias, members: r.joined_members, is_encrypted: !!r.encryption, federatable: !!r.federatable, public: !!r.public }) },
      reports: { data: "event_reports", map: (er: any) => ({ ...er }) },
      devices: { data: "devices", map: (d: any) => ({ ...d, id: d.device_id }) }
    };

    const config = resourceMap[resource as keyof typeof resourceMap];
    if (!config) {
      throw new Error(`Resource ${resource} not supported in mock provider`);
    }

    const data = response[config.data] || [];
    const item = data.find((item: any) => {
      const mappedItem = config.map(item);
      return mappedItem.id === params.id;
    });

    if (!item) {
      throw new Error(`Item with id ${params.id} not found`);
    }

    return { data: config.map(item) };
  },

  getMany: async (resource, params) => {
    console.log(`Mock getMany ${resource}`, params);
    
    const response = getMockResponse(resource);
    const resourceMap = {
      users: { data: "users", map: (u: any) => ({ ...u, id: u.name, avatar_src: u.avatar_url, is_guest: !!u.is_guest, admin: !!u.admin, deactivated: !!u.deactivated, creation_ts_ms: u.creation_ts * 1000 }) },
      rooms: { data: "rooms", map: (r: any) => ({ ...r, id: r.room_id, alias: r.canonical_alias, members: r.joined_members, is_encrypted: !!r.encryption, federatable: !!r.federatable, public: !!r.public }) }
    };

    const config = resourceMap[resource as keyof typeof resourceMap];
    if (!config) {
      throw new Error(`Resource ${resource} not supported in mock provider`);
    }

    const data = response[config.data] || [];
    const items = data.filter((item: any) => {
      const mappedItem = config.map(item);
      return params.ids.includes(mappedItem.id);
    });

    return {
      data: items.map(config.map),
      total: items.length
    };
  },

  getManyReference: async (resource, params) => {
    console.log(`Mock getManyReference ${resource}`, params);
    
    // For reference resources, return mock data based on the target resource
    const referenceData = {
      devices: mockData.devices,
      room_members: mockData.members,
      room_state: mockData.state,
      pushers: mockData.pushers,
      joined_rooms: mockData.joined_rooms,
      users_media: mockData.media,
      forward_extremities: mockData.forward_extremities,
      destination_rooms: mockData.destination_rooms
    };

    const data = referenceData[resource as keyof typeof referenceData];
    if (!data) {
      return { data: [], total: 0 };
    }

    const resourceMap = {
      devices: { data: "devices", map: (d: any) => ({ ...d, id: d.device_id }) },
      room_members: { data: "members", map: (m: string) => ({ id: m }) },
      room_state: { data: "state", map: (rs: any) => ({ ...rs, id: rs.event_id }) },
      pushers: { data: "pushers", map: (p: any) => ({ ...p, id: p.pushkey }) },
      joined_rooms: { data: "joined_rooms", map: (jr: string) => ({ id: jr }) },
      users_media: { data: "media", map: (um: any) => ({ ...um, id: um.media_id }) },
      forward_extremities: { data: "results", map: (fe: any) => ({ ...fe, id: fe.event_id }) },
      destination_rooms: { data: "rooms", map: (dstroom: any) => ({ ...dstroom, id: dstroom.room_id }) }
    };

    const config = resourceMap[resource as keyof typeof resourceMap];
    const items = data[config.data] || [];

    return {
      data: items.map(config.map),
      total: items.length
    };
  },

  update: async (resource, params) => {
    console.log(`Mock update ${resource}`, params);
    return { data: { ...params.data, id: params.id } };
  },

  updateMany: async (resource, params) => {
    console.log(`Mock updateMany ${resource}`, params);
    return { data: params.ids.map(id => ({ ...params.data, id })) };
  },

  create: async (resource, params) => {
    console.log(`Mock create ${resource}`, params);
    return { data: { ...params.data, id: params.data.id || `new_${Date.now()}` } };
  },

  createMany: async (resource, params) => {
    console.log(`Mock createMany ${resource}`, params);
    return { data: params.ids.map(id => ({ ...params.data, id })) };
  },

  delete: async (resource, params) => {
    console.log(`Mock delete ${resource}`, params);
    return { data: { id: params.id } };
  },

  deleteMany: async (resource, params) => {
    console.log(`Mock deleteMany ${resource}`, params);
    return { data: params.ids.map(id => ({ id })) };
  },

  deleteMedia: async (params: DeleteMediaParams): Promise<DeleteMediaResult> => {
    console.log("Mock deleteMedia", params);
    return {
      deleted_media: ["media123", "media456"],
      total: 2
    };
  }
};

export default mockDataProvider;