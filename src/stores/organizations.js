import { defineStore } from "pinia";
import { getOrganizations, deleteOrganization, addOrganization } from "@/api/api";

export const useOrganizationsStore = defineStore('organizations', {
    state: () => ({
        list: [],
        page: 1,
        pageSize: 10,
        ordering: '',
        hasNextPage: false
    }),

    actions: {
        setPage(newPage) {
            this.page = newPage;
        },

        setPageSize(size) {
            this.pageSize = size;
        },

        setOrdering(order) {
            this.ordering = order
        },

        async fetchOrganizations() {
            try {
                const res = await getOrganizations(this.page, this.pageSize, this.ordering);
                this.list = res.data.results;
                this.hasNextPage = Boolean(res.data.next);
            } catch (err) {
                console.error('Ошибка при загрузке организаий:', err);
            }
        },

        async addOrganization(data) {
            try {
                await addOrganization(data)
            } catch (err) {
                console.error('Ошибка при добавлении', err);
            }
        },

        async removeOrganization(id) {
            try {
                await deleteOrganization(id);
                await this.fetchOrganizations();
            } catch (err) {
                console.error('Ошибка при удалении', err);
            }
        }
    }
})