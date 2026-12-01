import { reddit } from '@devvit/web/server';
export const createPost = async () => reddit.submitCustomPost({ title: 'Oddment • The daily museum drawer' });
