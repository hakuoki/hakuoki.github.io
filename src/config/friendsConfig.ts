import type { FriendLink, FriendsPageConfig } from '../types/friendsConfig';
export const friendsPageConfig: FriendsPageConfig = { title: '', description: '', showCustomContent: true, showComment: false, randomizeSort: false };
export const friendsProjects: FriendLink[] = [];
export const friendsConfig: FriendLink[] = [];
export const getEnabledFriends = (): FriendLink[] => friendsConfig.filter(friend => friend.enabled).sort((a, b) => b.weight - a.weight);
