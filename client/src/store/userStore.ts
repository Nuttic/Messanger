import { create } from 'zustand'
import bcrypt from 'bcryptjs'
// import { v4 as uuidv4 } from 'uuid';

export type UserType = {
  id: number | string;
  nickname: string;
  email: string;
  password: string;
  avatar: string;
}



type UserStore = {
  currentUser: UserType | null;
  users: UserType[];
  changeUserName(userId: number, newName: string): void;
  signIn(email: string, password: string): boolean;
  signUp(newUser: UserType): void;
  logOut(): void;
}



const useUserStore = create<UserStore>((set, get) => ({
  currentUser: null,
  users:[ {
    id: 1,
    nickname: 'Netta',
    email: 'net@gmail.com',
    password: bcrypt.hashSync('123', 10),
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQq89rWKaTGLDA5UETfBwVLiauA7hdf33loQ&s',
  },
 {
   id: 2,
    nickname: 'Lisya',
    email: 'fox@gmail.com',
    password: bcrypt.hashSync('666', 10),
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNejdXHYtjG-sOj0BO_5b2gtf0Pto-yIzo3g&s',
  },
  {
   id: 3,
    nickname: 'Mashii',
    email: 'mashhh@gmail.com',
    password: bcrypt.hashSync('333', 10),
    avatar: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSntu_dCwGYWx2EnAv9JqxMG5Zwetodh9LmYg&s',
  },
 ],

 changeUserName: (userId: number, newName: string) => {
  set((state) => ({
    users: state.users.map((user) =>
      user.id === userId ? { ...user, nickname: newName } : user
    )
  }))
},

signIn: (email: string, password: string): boolean => {
  const state = get();
  const user = state.users.find(user => user.email === email);
  
  if (user && bcrypt.compareSync(password, user.password)) {
    set((state) => ({ ...state, currentUser: { ...user } }));
    return true;
  }
  
  set((state) => ({ ...state, currentUser: null }));
  return false;
},
signUp: (newUser) => set((state) => ({users: [...state.users, newUser]})),
 
logOut: () => set(() => ({currentUser: null}))
}))

export default useUserStore