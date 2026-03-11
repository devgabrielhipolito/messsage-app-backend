import { hash } from 'bcrypt';

export const hashPassword = async (password: string) => {
    const newHash = await hash(password, 10);
    return newHash;
};
