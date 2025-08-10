import axios from "axios";

const api = axios.create({
    baseURL: 'https://developer3.elros.info/api/v1',
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getOrganizations = (page = 1, page_size = 10, ordering) => {
    return api.get('/organizations/', {
        params: {
            page, page_size, ordering
        }
    })
}

export const deleteOrganization = (orgId) => {
    return api.delete(`/organizations/${orgId}/`)
}

export const addOrganization = (data) => {
    return api.post('/organizations/', {
        name: data.name,
        short_name: data.short_name,
        description: data.description,
        is_active: true
    })
}

export default api;