import api from "../BaseUrl";

const postOthers = (payload: { name: string; email: string; phone: string; items: string}) => {
    return api.post("/new/donations", payload)
}

export const getOthersService = {
    postOthers
}

export default getOthersService