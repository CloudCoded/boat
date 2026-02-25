import api from "../BaseUrl";

const postVolunteer = (payload: { name: string; email: string; phone: string; type: string;}) => {
    return api.post("/new/volunteer", payload)
}

const getVolunteerService = {
    postVolunteer
}
export default getVolunteerService