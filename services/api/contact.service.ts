import api from "../BaseUrl";

const postContact = (payload: { name: string; email: string; message: string;}) => {
    return api.post("/new/contact", payload)
}

const getContactService = {
    postContact
}

export default getContactService