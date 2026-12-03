import { createClient } from '@supabase/supabase-js';
import { mockStore } from './mockStore';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Force mock mode - the Supabase project schema is not set up for this app
// All data is stored in localStorage via the mockStore
const FORCE_MOCK_MODE = true;
const isUnresolvableUrl = FORCE_MOCK_MODE || !supabaseUrl || supabaseUrl.includes("your-supabase-project");

console.log(`[MelodyBlend] Mode: ${isUnresolvableUrl ? '🎧 Local Mock Store (All songs work offline!)' : '☁️ Cloud Supabase Mode'}`);

const realSupabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

// Auth subscriptions set
const authListeners = new Set<(event: string, session: any) => void>();

function notifyAuthChange(event: string, session: any) {
  authListeners.forEach(listener => listener(event, session));
}

// Fluent Mock Database Builder
class MockQueryBuilder {
  private tableName: string;
  private filters: Array<{ field: string; op: 'eq' | 'in'; val: any }> = [];
  private orderConfig: { field: string; ascending: boolean } | null = null;
  private limitVal: number | null = null;
  private isMaybeSingle = false;
  private isSingle = false;

  constructor(tableName: string) {
    this.tableName = tableName;
  }

  select(_columns?: string) {
    return this;
  }

  eq(field: string, val: any) {
    this.filters.push({ field, op: 'eq', val });
    return this;
  }

  in(field: string, vals: any[]) {
    this.filters.push({ field, op: 'in', val: vals });
    return this;
  }

  order(field: string, opts?: { ascending?: boolean }) {
    this.orderConfig = { field, ascending: opts?.ascending ?? true };
    return this;
  }

  limit(count: number) {
    this.limitVal = count;
    return this;
  }

  maybeSingle() {
    this.isMaybeSingle = true;
    return this.executeSelect();
  }

  single() {
    this.isSingle = true;
    return this.executeSelect();
  }

  // Handle standard promise resolve for `.select()` without .single()/.maybeSingle()
  then(onfulfilled?: (value: any) => any, onrejected?: (reason: any) => any) {
    return this.executeSelect().then(onfulfilled, onrejected);
  }

  private async executeSelect() {
    try {
      let items: any[] = [];

      switch (this.tableName) {
        case 'profiles': items = [...mockStore.profiles]; break;
        case 'artists': items = [...mockStore.artists]; break;
        case 'songs': items = [...mockStore.songs]; break;
        case 'user_preferences': items = [...mockStore.preferences]; break;
        case 'listening_streaks': items = [...mockStore.streaks]; break;
        case 'playlists': items = [...mockStore.playlists]; break;
        case 'playlist_songs': items = [...mockStore.playlistSongs]; break;
        case 'blends': items = [...mockStore.blends]; break;
        case 'blend_members': items = [...mockStore.blendMembers]; break;
        case 'blend_songs': items = [...mockStore.blendSongs]; break;
        case 'listening_history': items = [...mockStore.history]; break;
        case 'user_favourite_songs': items = [...mockStore.favourites]; break;
        case 'user_favourite_artists': items = [...mockStore.favouriteArtists]; break;
        default: items = [];
      }

      // Apply filtering
      for (const filter of this.filters) {
        if (filter.op === 'eq') {
          items = items.filter(item => item[filter.field] === filter.val);
        } else if (filter.op === 'in') {
          items = items.filter(item => (filter.val as any[]).includes(item[filter.field]));
        }
      }

      // Populate Joined Relations
      items = items.map(item => this.attachRelations(this.tableName, item));

      // Sorting
      if (this.orderConfig) {
        const { field, ascending } = this.orderConfig;
        items.sort((a, b) => {
          const valA = a[field] ?? '';
          const valB = b[field] ?? '';
          if (valA < valB) return ascending ? -1 : 1;
          if (valA > valB) return ascending ? 1 : -1;
          return 0;
        });
      }

      // Limit
      if (this.limitVal !== null) {
        items = items.slice(0, this.limitVal);
      }

      if (this.isMaybeSingle || this.isSingle) {
        const singleResult = items.length > 0 ? items[0] : null;
        return { data: singleResult, error: null };
      }

      return { data: items, error: null };
    } catch (err: any) {
      return { data: null, error: { message: err.message } };
    }
  }

  private attachRelations(table: string, item: any) {
    const copy = { ...item };
    if (table === 'songs') {
      if (!copy.artists && copy.artist_id) {
        copy.artists = mockStore.artists.find(a => a.id === copy.artist_id) || null;
      }
    } else if (table === 'listening_history' || table === 'playlist_songs' || table === 'blend_songs') {
      if (copy.song_id) {
        const songObj = mockStore.songs.find(s => s.id === copy.song_id);
        if (songObj) {
          copy.songs = {
            ...songObj,
            artists: mockStore.artists.find(a => a.id === songObj.artist_id) || null
          };
        }
      }
    } else if (table === 'user_favourite_artists') {
      if (copy.artist_id) {
        copy.artists = mockStore.artists.find(a => a.id === copy.artist_id) || null;
      }
    } else if (table === 'blend_members') {
      if (copy.blend_id) {
        copy.blends = mockStore.blends.find(b => b.id === copy.blend_id) || null;
      }
      if (copy.user_id) {
        copy.profiles = mockStore.profiles.find(p => p.id === copy.user_id) || null;
      }
    } else if (table === 'blends') {
      if (copy.creator_id) {
        copy.profiles = mockStore.profiles.find(p => p.id === copy.creator_id) || null;
      }
    }
    return copy;
  }

  async insert(recordOrRecords: any) {
    const isArray = Array.isArray(recordOrRecords);
    const records = isArray ? recordOrRecords : [recordOrRecords];

    const inserted: any[] = [];

    for (const rec of records) {
      const newRecord = {
        id: rec.id || `${this.tableName.slice(0, 3)}-${Math.random().toString(36).substring(2, 9)}`,
        created_at: rec.created_at || new Date().toISOString(),
        updated_at: new Date().toISOString(),
        ...rec
      };

      switch (this.tableName) {
        case 'profiles': mockStore.profiles.push(newRecord); mockStore.save('profiles'); break;
        case 'artists': mockStore.artists.push(newRecord); mockStore.save('artists'); break;
        case 'songs': mockStore.songs.push(newRecord); mockStore.save('songs'); break;
        case 'user_preferences': mockStore.preferences.push(newRecord); mockStore.save('preferences'); break;
        case 'listening_streaks': mockStore.streaks.push(newRecord); mockStore.save('streaks'); break;
        case 'playlists': mockStore.playlists.push(newRecord); mockStore.save('playlists'); break;
        case 'playlist_songs': mockStore.playlistSongs.push(newRecord); mockStore.save('playlist_songs'); break;
        case 'blends': mockStore.blends.push(newRecord); mockStore.save('blends'); break;
        case 'blend_members': mockStore.blendMembers.push(newRecord); mockStore.save('blend_members'); break;
        case 'blend_songs': mockStore.blendSongs.push(newRecord); mockStore.save('blend_songs'); break;
        case 'listening_history': mockStore.history.push(newRecord); mockStore.save('history'); break;
        case 'user_favourite_songs': mockStore.favourites.push(newRecord); mockStore.save('favourites'); break;
        case 'user_favourite_artists': mockStore.favouriteArtists.push(newRecord); mockStore.save('fav_artists'); break;
      }

      inserted.push(this.attachRelations(this.tableName, newRecord));
    }

    return {
      select: () => ({
        single: () => ({ data: inserted[0], error: null }),
        maybeSingle: () => ({ data: inserted[0], error: null }),
        then: (resolve?: any) => resolve ? resolve({ data: isArray ? inserted : inserted[0], error: null }) : null
      }),
      data: isArray ? inserted : inserted[0],
      error: null
    };
  }

  update(patch: any) {
    const tableName = this.tableName;
    return {
      eq: (field: string, val: any) => {
        let storeArray: any[] = [];
        switch (tableName) {
          case 'profiles': storeArray = mockStore.profiles; break;
          case 'listening_streaks': storeArray = mockStore.streaks; break;
          case 'user_preferences': storeArray = mockStore.preferences; break;
          case 'playlists': storeArray = mockStore.playlists; break;
          case 'blends': storeArray = mockStore.blends; break;
        }

        let updatedItem: any = null;
        for (let i = 0; i < storeArray.length; i++) {
          if (storeArray[i][field] === val) {
            storeArray[i] = { ...storeArray[i], ...patch, updated_at: new Date().toISOString() };
            updatedItem = storeArray[i];
          }
        }
        mockStore.save(tableName);

        const result = { data: updatedItem, error: null };
        return {
          select: () => ({
            single: () => Promise.resolve(result),
            maybeSingle: () => Promise.resolve(result),
            then: (resolve?: any) => resolve ? resolve(result) : Promise.resolve(result)
          }),
          then: (resolve?: any) => resolve ? resolve(result) : Promise.resolve(result),
          data: updatedItem,
          error: null
        };
      }
    };
  }


  async delete() {
    return {
      eq: (field1: string, val1: any) => {
        const filterNext = (item: any) => item[field1] === val1;

        return {
          eq: (field2: string, val2: any) => {
            this.removeFromTable(item => filterNext(item) && item[field2] === val2);
            return { data: null, error: null };
          },
          then: (resolve?: any) => {
            this.removeFromTable(filterNext);
            return resolve ? resolve({ data: null, error: null }) : { data: null, error: null };
          }
        };
      }
    };
  }

  private removeFromTable(predicate: (item: any) => boolean) {
    switch (this.tableName) {
      case 'user_favourite_songs':
        mockStore.favourites = mockStore.favourites.filter(x => !predicate(x));
        mockStore.save('favourites');
        break;
      case 'user_favourite_artists':
        mockStore.favouriteArtists = mockStore.favouriteArtists.filter(x => !predicate(x));
        mockStore.save('fav_artists');
        break;
      case 'playlist_songs':
        mockStore.playlistSongs = mockStore.playlistSongs.filter(x => !predicate(x));
        mockStore.save('playlist_songs');
        break;
      case 'playlists':
        mockStore.playlists = mockStore.playlists.filter(x => !predicate(x));
        mockStore.save('playlists');
        break;
      case 'blends':
        mockStore.blends = mockStore.blends.filter(x => !predicate(x));
        mockStore.save('blends');
        break;
    }
  }
}

// Resilient Hybrid Client Handler
export const supabase: any = new Proxy({}, {
  get(_target, prop: string) {
    if (prop === 'auth') {
      return {
        async getSession() {
          const localUser = mockStore.currentUser;
          if (localUser) {
            const session = { user: localUser, access_token: 'mock-token' };
            return { data: { session }, error: null };
          }
          if (!isUnresolvableUrl) {
            try {
              const res = await realSupabase.auth.getSession();
              if (res.data?.session) {
                mockStore.setCurrentUser(res.data.session.user);
                return res;
              }
            } catch (e) {
              console.warn('[MelodyBlend] Supabase session check error:', e);
            }
          }
          return { data: { session: null }, error: null };
        },

        onAuthStateChange(callback: (event: string, session: any) => void) {
          authListeners.add(callback);
          let realSub: any = null;
          if (!isUnresolvableUrl) {
            try {
              const { data } = realSupabase.auth.onAuthStateChange((event: string, session: any) => {
                if (session?.user) {
                  mockStore.setCurrentUser(session.user);
                }
                callback(event, session);
              });
              realSub = data?.subscription;
            } catch (e) {}
          }
          return {
            data: {
              subscription: {
                unsubscribe: () => {
                  authListeners.delete(callback);
                  realSub?.unsubscribe();
                }
              }
            }
          };
        },

        async signInWithPassword({ email, password }: { email: string; password?: string }) {
          const cleanEmail = (email || '').trim().toLowerCase();
          const cleanPassword = password || '';

          // 1. Check if real Supabase Cloud Auth succeeds
          if (!isUnresolvableUrl) {
            try {
              const res = await realSupabase.auth.signInWithPassword({ email: cleanEmail, password: cleanPassword });
              if (!res.error && res.data?.session) {
                mockStore.setCurrentUser(res.data.user);
                notifyAuthChange('SIGNED_IN', res.data.session);
                return res;
              }
            } catch (e) {}
          }

          // 2. Dedicated Account Authentication for prashantkcv1020@gmail.com
          if (cleanEmail === 'prashantkcv1020@gmail.com') {
            if (cleanPassword === 'Test@123') {
              const profile = mockStore.profiles[0];
              const user = { id: profile.id, email: 'prashantkcv1020@gmail.com' };
              mockStore.setCurrentUser(user);
              const session = { user, access_token: 'auth-session-team-token' };
              notifyAuthChange('SIGNED_IN', session);
              return { data: { user, session }, error: null };
            } else {
              return { data: { user: null, session: null }, error: { message: 'Invalid email or password. Please check your credentials.' } };
            }
          }

          // 3. Dedicated Account Authentication for pranavthapar@gmail.com
          if (cleanEmail === 'pranavthapar@gmail.com') {
            if (cleanPassword === 'Test@123') {
              const pranavProfile = mockStore.profiles.find(p => p.id === 'user-pranav') || {
                id: 'user-pranav',
                username: 'pranav_thapar',
                display_name: 'Pranav Thapar',
                avatar_url: 'https://api.dicebear.com/7.x/adventurer/svg?seed=Pranav',
                bio: 'Desi Hip-Hop, Punjabi vibes & synthwave beats • Team P³H',
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString()
              };
              const user = { id: pranavProfile.id, email: 'pranavthapar@gmail.com' };
              mockStore.setCurrentUser(user);
              const session = { user, access_token: 'auth-session-pranav-token' };
              notifyAuthChange('SIGNED_IN', session);
              return { data: { user, session }, error: null };
            } else {
              return { data: { user: null, session: null }, error: { message: 'Invalid email or password. Please check your credentials.' } };
            }
          }

          // 4. Demo User Login
          if (cleanEmail === 'demo@melodyblend.com' || cleanEmail === 'demo') {
            const profile = mockStore.profiles[0];
            const user = { id: profile.id, email: 'demo@melodyblend.com' };
            mockStore.setCurrentUser(user);
            const session = { user, access_token: 'auth-session-demo-token' };
            notifyAuthChange('SIGNED_IN', session);
            return { data: { user, session }, error: null };
          }

          // 4. Other Registered Users with Valid Password
          const username = cleanEmail.split('@')[0];
          const existingProfile = mockStore.profiles.find(p => p.username.toLowerCase() === username);
          if (existingProfile && cleanPassword.length >= 4) {
            const user = { id: existingProfile.id, email: cleanEmail };
            mockStore.setCurrentUser(user);
            const session = { user, access_token: 'local-session-token' };
            notifyAuthChange('SIGNED_IN', session);
            return { data: { user, session }, error: null };
          }

          // Failed Authentication
          return { data: { user: null, session: null }, error: { message: 'Invalid email or password. Please try again.' } };
        },

        async signUp({ email, password, options }: { email: string; password?: string; options?: any }) {
          if (!isUnresolvableUrl) {
            try {
              const res = await realSupabase.auth.signUp({ email, password: password || '', options });
              if (!res.error && res.data?.session) {
                mockStore.setCurrentUser(res.data.user);
                notifyAuthChange('SIGNED_IN', res.data.session);
                return res;
              }
            } catch (e) {
              console.warn('[MelodyBlend] Cloud sign-up fallback:', e);
            }
          }
          const userId = `user_${Math.random().toString(36).substring(2, 9)}`;
          const user = { id: userId, email };
          mockStore.setCurrentUser(user);
          const session = { user, access_token: 'local-session-token' };
          notifyAuthChange('SIGNED_IN', session);
          return { data: { user, session }, error: null };
        },

        async signOut() {
          if (!isUnresolvableUrl) {
            try {
              await realSupabase.auth.signOut();
            } catch (e) {}
          }
          mockStore.setCurrentUser(null);
          notifyAuthChange('SIGNED_OUT', null);
          return { error: null };
        }
      };
    }

    if (prop === 'from') {
      return (tableName: string) => {
        if (!isUnresolvableUrl) {
          return realSupabase.from(tableName);
        }
        return new MockQueryBuilder(tableName);
      };
    }

    return (realSupabase as any)[prop];
  }
});
