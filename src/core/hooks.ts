import {
  IRCKitGroupMemberProfile,
  IRCKitGroupProfile,
  IRCKitServiceHooks, IRCKitSystemProfile, IRCKitUserProfile,
} from '@rongcloud/global-im-uikit';

import { groupById, groupIdMembers } from '../utils/services/group';
import { userById } from '../utils/services/user';
import { friendshipIdProfile } from '../utils/services/friendship';

export const hooks: IRCKitServiceHooks = {
  async reqGroupProfiles(groupIds: string[]): Promise<IRCKitGroupProfile[]> {
    const arr = await Promise.all(groupIds.map((id) => groupById({ id })));
    const groupList = arr.filter((item) => item.result);
    return groupList.map((item) => {
      const { id, name, memberCount } = item.result!
      const profile: IRCKitGroupProfile = {
        groupId: id,
        name: name,
        memberCount: memberCount,
      };
      return profile;
    });
  },
  async reqGroupMembers(groupId: string): Promise<IRCKitGroupMemberProfile[]> {
    const { code, result } = await groupIdMembers({ id: groupId });
    const users: IRCKitGroupMemberProfile[] = result!.map((item) => ({ userId: item.user.id, nickname: item.user.nickname }))
    return users;
  },
  async reqUserProfiles(userIds): Promise<IRCKitUserProfile[]> {
    // const arr = await Promise.all(userIds.map((id) => friendshipIdProfile(id)));

    // return arr.filter((item) => item.result).map((item) => {
    //   const { id, nickname } = item.result!.user
    //   const profile: IRCKitUserProfile = {
    //     userId: id,
    //     name: nickname,
    //   };
    //   return profile;
    // });
    const arr = await Promise.all(userIds.map((id) => userById({ id })));

    return arr.filter((item) => item.result).map((item) => {
      const { id, nickname } = item.result!
      const profile: IRCKitUserProfile = {
        userId: id,
        name: nickname,
      };
      return profile;
    });
  },
  async reqSystemProfiles(systemIds): Promise<IRCKitSystemProfile[]> {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve(systemIds.map((systemId) => ({
          systemId,
          name: `S<${systemId}>`,
        })));
      }, 3000 + Math.floor(Math.random() * 7000));
    });
  },
};