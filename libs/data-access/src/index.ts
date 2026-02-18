import { AuthService } from './lib/data-access/auth/auth.service';
import { ChatsService } from './lib/data-access/chats/services/chats.service';
import { PostService } from './lib/data-access/posts/services/post.service';
import ProfileService from './lib/data-access/profile/services/profile.service';

export { AuthService, ChatsService,  PostService, ProfileService}

export * from './lib/data-access/chats/interfaces/chats.interface'
export * from './lib/data-access/posts/interfaces/post.interface'
export * from './lib/data-access/posts/store'
export * from './lib/data-access/profile/interfaces/profile.interface'
export * from './lib/data-access/profile/store'
export * from './lib/data-access/global-store/global-store.service'

