import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const registrationAtom = atom({
    key: "registrationAtom",
    default: {
        personal: {},
        address: {},
        document: {},
    },
});

export const usersAtom = atom({
    key: "usersAtom",
    default: [],
    effects_UNSTABLE: [persistAtom],
});