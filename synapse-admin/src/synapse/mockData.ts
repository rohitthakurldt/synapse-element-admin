export const mockData = {
  users: {
    users: [
      {
        name: "@alice:example.com",
        displayname: "Alice Johnson",
        threepids: [
          { medium: "email", address: "alice@example.com", added_at: 1640995200, validated_at: 1640995200 }
        ],
        avatar_url: "mxc://example.com/avatar1",
        is_guest: 0,
        admin: 1,
        deactivated: 0,
        erased: false,
        shadow_banned: 0,
        creation_ts: 1640995200,
        external_ids: [],
        locked: false
      },
      {
        name: "@bob:example.com",
        displayname: "Bob Smith",
        threepids: [
          { medium: "email", address: "bob@example.com", added_at: 1641081600, validated_at: 1641081600 }
        ],
        avatar_url: null,
        is_guest: 0,
        admin: 0,
        deactivated: 0,
        erased: false,
        shadow_banned: 0,
        creation_ts: 1641081600,
        external_ids: [],
        locked: false
      },
      {
        name: "@charlie:example.com",
        displayname: "Charlie Brown",
        threepids: [],
        avatar_url: "mxc://example.com/avatar3",
        is_guest: 1,
        admin: 0,
        deactivated: 1,
        erased: false,
        shadow_banned: 0,
        creation_ts: 1641168000,
        external_ids: [],
        locked: true
      },
      {
        name: "@david:example.com",
        displayname: "David Wilson",
        threepids: [
          { medium: "email", address: "david@example.com", added_at: 1641254400, validated_at: 1641254400 },
          { medium: "msisdn", address: "+1234567890", added_at: 1641254400, validated_at: 1641254400 }
        ],
        avatar_url: null,
        is_guest: 0,
        admin: 0,
        deactivated: 0,
        erased: false,
        shadow_banned: 1,
        creation_ts: 1641254400,
        external_ids: [{ auth_provider: "google", external_id: "google123" }],
        locked: false
      }
    ],
    total: 4
  },

  rooms: {
    rooms: [
      {
        room_id: "!general:example.com",
        name: "General Discussion",
        canonical_alias: "#general:example.com",
        avatar_url: "mxc://example.com/room1",
        joined_members: 25,
        joined_local_members: 15,
        version: 9,
        creator: "@alice:example.com",
        encryption: "m.megolm.v1.aes-sha2",
        federatable: true,
        public: true,
        join_rules: "public",
        guest_access: "can_join",
        history_visibility: "shared",
        state_events: 150,
        room_type: null
      },
      {
        room_id: "!private:example.com",
        name: "Private Room",
        canonical_alias: null,
        avatar_url: null,
        joined_members: 3,
        joined_local_members: 3,
        version: 9,
        creator: "@bob:example.com",
        encryption: "m.megolm.v1.aes-sha2",
        federatable: false,
        public: false,
        join_rules: "invite",
        guest_access: "forbidden",
        history_visibility: "invited",
        state_events: 45,
        room_type: null
      }
    ],
    total_rooms: 2
  },

  event_reports: {
    event_reports: [
      {
        id: 1,
        received_ts: 1641254400,
        room_id: "!general:example.com",
        name: "General Discussion",
        event_id: "$event1:example.com",
        user_id: "@alice:example.com",
        reason: "Spam content",
        score: -100,
        sender: "@spammer:example.com",
        canonical_alias: "#general:example.com"
      },
      {
        id: 2,
        received_ts: 1641340800,
        room_id: "!private:example.com",
        name: "Private Room",
        event_id: "$event2:example.com",
        user_id: "@bob:example.com",
        reason: "Inappropriate content",
        score: -50,
        sender: "@baduser:example.com",
        canonical_alias: null
      }
    ],
    total: 2
  },

  devices: {
    devices: [
      {
        device_id: "DEVICE1",
        display_name: "Alice's Phone",
        last_seen_ip: "192.168.1.100",
        last_seen_user_agent: "Element/1.11.8 (iPhone; iOS 15.0)",
        last_seen_ts: 1641427200,
        user_id: "@alice:example.com"
      },
      {
        device_id: "DEVICE2",
        display_name: "Alice's Laptop",
        last_seen_ip: "192.168.1.101",
        last_seen_user_agent: "Element/1.11.8 (Web)",
        last_seen_ts: 1641513600,
        user_id: "@alice:example.com"
      }
    ],
    total: 2
  },

  connections: {
    user_id: "@alice:example.com",
    devices: {
      "DEVICE1": {
        sessions: [
          {
            connections: [
              {
                ip: "192.168.1.100",
                last_seen: 1641427200,
                user_agent: "Element/1.11.8 (iPhone; iOS 15.0)"
              }
            ]
          }
        ]
      }
    }
  },

  members: {
    members: [
      "@alice:example.com",
      "@bob:example.com",
      "@charlie:example.com"
    ],
    total: 3
  },

  state: {
    state: [
      {
        age: 3600000,
        content: { alias: "#general:example.com" },
        event_id: "$state1:example.com",
        origin_server_ts: 1641427200,
        room_id: "!general:example.com",
        sender: "@alice:example.com",
        state_key: "",
        type: "m.room.canonical_alias",
        user_id: "@alice:example.com",
        unsigned: { age: 3600000 }
      }
    ]
  },

  pushers: {
    pushers: [
      {
        app_display_name: "Element",
        app_id: "im.vector.app",
        data: { url: "https://push.example.com", format: "event_id_only" },
        url: "https://push.example.com",
        format: "event_id_only",
        device_display_name: "Alice's Phone",
        profile_tag: "",
        kind: "http",
        lang: "en",
        pushkey: "push_key_123"
      }
    ],
    total: 1
  },

  joined_rooms: {
    joined_rooms: [
      "!general:example.com",
      "!private:example.com"
    ],
    total: 2
  },

  media: {
    media: [
      {
        created_ts: 1641427200,
        last_access_ts: 1641513600,
        media_id: "media123",
        media_length: 1024000,
        media_type: "image/jpeg",
        quarantined_by: null,
        safe_from_quarantine: false,
        upload_name: "avatar.jpg"
      },
      {
        created_ts: 1641340800,
        last_access_ts: 1641427200,
        media_id: "media456",
        media_length: 2048000,
        media_type: "image/png",
        quarantined_by: "@admin:example.com",
        safe_from_quarantine: true,
        upload_name: "screenshot.png"
      }
    ],
    total: 2
  },

  users_media_stats: {
    users: [
      {
        displayname: "Alice Johnson",
        media_count: 15,
        media_length: 50000000,
        user_id: "@alice:example.com"
      },
      {
        displayname: "Bob Smith",
        media_count: 8,
        media_length: 25000000,
        user_id: "@bob:example.com"
      }
    ],
    total: 2
  },

  forward_extremities: {
    results: [
      {
        event_id: "$extremity1:example.com",
        state_group: 1,
        depth: 100,
        received_ts: 1641427200
      }
    ],
    count: 1
  },

  room_directory: {
    chunk: [
      {
        room_id: "!general:example.com",
        name: "General Discussion",
        canonical_alias: "#general:example.com",
        avatar_url: "mxc://example.com/room1",
        joined_members: 25,
        joined_local_members: 15,
        version: 9,
        creator: "@alice:example.com",
        federatable: true,
        public: true,
        join_rules: "public",
        guest_access: "can_join",
        history_visibility: "shared",
        state_events: 150
      }
    ],
    total_room_count_estimate: 1
  },

  destinations: {
    destinations: [
      {
        destination: "matrix.org",
        retry_last_ts: 1641427200,
        retry_interval: 60000,
        failure_ts: 0,
        last_successful_stream_ordering: 12345
      },
      {
        destination: "example.org",
        retry_last_ts: 1641340800,
        retry_interval: 300000,
        failure_ts: 1641427200,
        last_successful_stream_ordering: 11000
      }
    ],
    total: 2
  },

  destination_rooms: {
    rooms: [
      {
        room_id: "!general:example.com",
        stream_ordering: 12345
      },
      {
        room_id: "!private:example.com",
        stream_ordering: 12300
      }
    ],
    total: 2
  },

  registration_tokens: {
    registration_tokens: [
      {
        token: "token123",
        uses_allowed: 10,
        pending: 2,
        completed: 3,
        expiry_time: 1672531200
      },
      {
        token: "token456",
        uses_allowed: 5,
        pending: 0,
        completed: 5,
        expiry_time: null
      }
    ]
  }
};

export const getMockResponse = (resource: string, params?: any) => {
  const data = mockData[resource as keyof typeof mockData];
  
  if (!data) {
    throw new Error(`Mock data not found for resource: ${resource}`);
  }

  // Handle pagination
  if (params?.pagination) {
    const { page, perPage } = params.pagination;
    const start = (page - 1) * perPage;
    const end = start + perPage;
    
    if (Array.isArray(data)) {
      return {
        data: data.slice(start, end),
        total: data.length
      };
    }
    
    // For objects with array properties
    const dataKey = Object.keys(data).find(key => Array.isArray(data[key]));
    if (dataKey) {
      const items = data[dataKey];
      return {
        ...data,
        [dataKey]: items.slice(start, end),
        total: items.length
      };
    }
  }

  return data;
};