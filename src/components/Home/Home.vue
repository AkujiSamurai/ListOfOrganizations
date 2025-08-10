<script setup>
import styles from './Home.module.css'
import { useOrganizationsStore } from '@/stores/organizations'
import { onMounted } from 'vue'
const store = useOrganizationsStore()

onMounted(() => {
  store.fetchOrganizations()
})

const changeSort = (order) => {
  if (store.ordering === order) {
    store.setOrdering('-' + order)
  } else {
    store.setOrdering(order)
  }
  store.fetchOrganizations()
}

const prevPage = () => {
  if (store.page > 1) {
    store.setPage(store.page - 1)
    store.fetchOrganizations()
  }
}

const nextPage = () => {
  store.setPage(store.page + 1)
  store.fetchOrganizations()
}

const changePageSize = () => {
  store.setPage(1)
  store.fetchOrganizations()
}
</script>

<template>
  <div :class="styles.home">
    <div :class="styles.header">
      <p>Место проведения</p>
      <router-link to="/add" :class="styles.addButton">
        Добавить
      </router-link>
    </div>
    <table :class="styles.table">
      <thead :class="styles.row">
          <th @click="changeSort('id')">ID</th>
          <th @click="changeSort('name')">Наименование</th>
          <th @click="changeSort('is_active')">Активен</th>
      </thead>
      <tbody>
        <tr v-for="org in store.list" :key="org.id">
          <td :class="styles.tableId">{{ org.id }}</td>
          <td :class="styles.tableName">{{ org.name }}</td>
          <td :class="styles.tableActive"><label :class="styles.active">{{ org.is_active ? 'Да' : 'Нет' }}</label></td>
          <td :class="styles.tableAction">
            <button @click="store.removeOrganization(org.id)" :class="styles.delete">Удалить</button>
          </td>
        </tr>
      </tbody>
    </table>
    <label :class="styles.navigation">
      Количество организаций на странице
      <select v-model.number="store.pageSize" @change="changePageSize" :class="styles.select">
        <option :value="1">1</option>
        <option :value="5">5</option>
        <option :value="10">10</option>
        <option :value="15">15</option>
      </select>
       
      <button @click="prevPage()" :class="styles.arrowButton"><</button>
      <button @click="nextPage()" :class="styles.arrowButton">></button>
    </label>
  </div>
</template>
